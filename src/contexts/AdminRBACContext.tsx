'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';

export type AdminModule =
  | 'dashboard' |'blog' |'jobs' |'cases' |'team' |'inquiries' |'newsletter' |'enrollments' |'comments' |'admin_users';

export interface AdminRole {
  id: string;
  name: string;
  display_name: string;
  description: string;
  permissions: Record<AdminModule, boolean>;
  is_active: boolean;
}

export interface AdminUserRecord {
  id: string;
  email: string;
  full_name: string;
  role_id: string | null;
  is_active: boolean;
  last_login: string | null;
  created_at: string;
  role?: AdminRole;
}

interface AdminRBACContextValue {
  adminUser: AdminUserRecord | null;
  permissions: Record<string, boolean>;
  isSuperAdmin: boolean;
  canAccess: (module: AdminModule) => boolean;
  loadAdminUser: (email: string) => Promise<void>;
  clearAdminUser: () => void;
  loading: boolean;
}

const AdminRBACContext = createContext<AdminRBACContextValue>({
  adminUser: null,
  permissions: {},
  isSuperAdmin: false,
  canAccess: () => false,
  loadAdminUser: async () => {},
  clearAdminUser: () => {},
  loading: false,
});

export const useAdminRBAC = () => useContext(AdminRBACContext);

export const AdminRBACProvider = ({ children }: { children: React.ReactNode }) => {
  const [adminUser, setAdminUser] = useState<AdminUserRecord | null>(null);
  const [permissions, setPermissions] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(false);

  const loadAdminUser = useCallback(async (email: string) => {
    setLoading(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from('admin_users')
        .select(`
          id, email, full_name, role_id, is_active, last_login, created_at,
          role:admin_roles(id, name, display_name, description, permissions, is_active)
        `)
        .eq('email', email)
        .eq('is_active', true)
        .single();

      if (error || !data) {
        setAdminUser(null);
        setPermissions({});
        return;
      }

      const roleData = Array.isArray(data.role) ? data.role[0] : data.role;
      const perms: Record<string, boolean> = roleData?.permissions ?? {};
      setAdminUser({ ...data, role: roleData } as AdminUserRecord);
      setPermissions(perms);

      // Update last_login
      await supabase
        .from('admin_users')
        .update({ last_login: new Date().toISOString() })
        .eq('email', email);
    } catch {
      setAdminUser(null);
      setPermissions({});
    } finally {
      setLoading(false);
    }
  }, []);

  const clearAdminUser = useCallback(() => {
    setAdminUser(null);
    setPermissions({});
  }, []);

  const canAccess = useCallback(
    (module: AdminModule) => {
      if (!adminUser) return false;
      return permissions[module] === true;
    },
    [adminUser, permissions]
  );

  const isSuperAdmin = adminUser?.role?.name === 'super_admin';

  return (
    <AdminRBACContext.Provider
      value={{ adminUser, permissions, isSuperAdmin, canAccess, loadAdminUser, clearAdminUser, loading }}
    >
      {children}
    </AdminRBACContext.Provider>
  );
};
