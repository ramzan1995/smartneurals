'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Icon from '@/components/ui/AppIcon';
import { createClient } from '@/lib/supabase/client';
import { useAdminRBAC, AdminRole, AdminUserRecord, AdminModule } from '@/contexts/AdminRBACContext';

const ALL_MODULES: { id: AdminModule; label: string }[] = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'blog', label: 'Blog Posts' },
  { id: 'jobs', label: 'Job Listings' },
  { id: 'cases', label: 'Case Studies' },
  { id: 'team', label: 'Team Members' },
  { id: 'inquiries', label: 'Inquiries' },
  { id: 'newsletter', label: 'Newsletter' },
  { id: 'enrollments', label: 'Enrollments' },
  { id: 'comments', label: 'Comments' },
  { id: 'admin_users', label: 'Admin Users' },
];

type ActiveView = 'users' | 'roles';

export default function AdminUsersManager() {
  const { isSuperAdmin } = useAdminRBAC();
  const [activeView, setActiveView] = useState<ActiveView>('users');

  // Users state
  const [users, setUsers] = useState<AdminUserRecord[]>([]);
  const [roles, setRoles] = useState<AdminRole[]>([]);
  const [usersLoading, setUsersLoading] = useState(false);
  const [usersError, setUsersError] = useState('');

  // User form state
  const [showUserForm, setShowUserForm] = useState(false);
  const [editingUser, setEditingUser] = useState<AdminUserRecord | null>(null);
  const [userForm, setUserForm] = useState({ email: '', full_name: '', role_id: '', is_active: true });
  const [userFormLoading, setUserFormLoading] = useState(false);
  const [userFormError, setUserFormError] = useState('');

  // Role form state
  const [showRoleForm, setShowRoleForm] = useState(false);
  const [editingRole, setEditingRole] = useState<AdminRole | null>(null);
  const [roleForm, setRoleForm] = useState<{ name: string; display_name: string; description: string; permissions: Record<AdminModule, boolean>; is_active: boolean }>({
    name: '',
    display_name: '',
    description: '',
    permissions: Object.fromEntries(ALL_MODULES.map((m) => [m.id, false])) as Record<AdminModule, boolean>,
    is_active: true,
  });
  const [roleFormLoading, setRoleFormLoading] = useState(false);
  const [roleFormError, setRoleFormError] = useState('');

  // Password reset state
  const [resetEmail, setResetEmail] = useState('');
  const [resetStatus, setResetStatus] = useState<'idle' | 'loading' | 'sent' | 'error'>('idle');
  const [resetError, setResetError] = useState('');
  const [showResetModal, setShowResetModal] = useState(false);

  const fetchData = useCallback(async () => {
    setUsersLoading(true);
    setUsersError('');
    try {
      const supabase = createClient();
      const [usersRes, rolesRes] = await Promise.all([
        supabase
          .from('admin_users')
          .select(`id, email, full_name, role_id, is_active, last_login, created_at, role:admin_roles(id, name, display_name, description, permissions, is_active)`)
          .order('created_at', { ascending: false }),
        supabase.from('admin_roles').select('*').order('created_at', { ascending: true }),
      ]);
      if (usersRes.error) throw usersRes.error;
      if (rolesRes.error) throw rolesRes.error;
      const mappedUsers = (usersRes.data ?? []).map((u: any) => ({
        ...u,
        role: Array.isArray(u.role) ? u.role[0] : u.role,
      }));
      setUsers(mappedUsers);
      setRoles(rolesRes.data ?? []);
    } catch (err: any) {
      setUsersError(err?.message || 'Failed to load data');
    } finally {
      setUsersLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // ── User CRUD ──────────────────────────────────────────────
  const openAddUser = () => {
    setEditingUser(null);
    setUserForm({ email: '', full_name: '', role_id: roles[0]?.id ?? '', is_active: true });
    setUserFormError('');
    setShowUserForm(true);
  };

  const openEditUser = (u: AdminUserRecord) => {
    setEditingUser(u);
    setUserForm({ email: u.email, full_name: u.full_name, role_id: u.role_id ?? '', is_active: u.is_active });
    setUserFormError('');
    setShowUserForm(true);
  };

  const saveUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setUserFormLoading(true);
    setUserFormError('');
    try {
      const supabase = createClient();
      if (editingUser) {
        const { error } = await supabase
          .from('admin_users')
          .update({ full_name: userForm.full_name, role_id: userForm.role_id || null, is_active: userForm.is_active })
          .eq('id', editingUser.id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('admin_users')
          .insert({ email: userForm.email, full_name: userForm.full_name, role_id: userForm.role_id || null, is_active: userForm.is_active });
        if (error) throw error;
      }
      setShowUserForm(false);
      fetchData();
    } catch (err: any) {
      setUserFormError(err?.message || 'Failed to save user');
    } finally {
      setUserFormLoading(false);
    }
  };

  const toggleUserActive = async (u: AdminUserRecord) => {
    const supabase = createClient();
    await supabase.from('admin_users').update({ is_active: !u.is_active }).eq('id', u.id);
    fetchData();
  };

  const deleteUser = async (u: AdminUserRecord) => {
    if (!confirm(`Remove admin access for ${u.email}?`)) return;
    const supabase = createClient();
    await supabase.from('admin_users').delete().eq('id', u.id);
    fetchData();
  };

  // ── Password Reset ─────────────────────────────────────────
  const openResetModal = (email: string) => {
    setResetEmail(email);
    setResetStatus('idle');
    setResetError('');
    setShowResetModal(true);
  };

  const sendPasswordReset = async () => {
    setResetStatus('loading');
    setResetError('');
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.resetPasswordForEmail(resetEmail, {
        redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || window.location.origin}/admin`,
      });
      if (error) throw error;
      setResetStatus('sent');
    } catch (err: any) {
      setResetError(err?.message || 'Failed to send reset email');
      setResetStatus('error');
    }
  };

  // ── Role CRUD ──────────────────────────────────────────────
  const openAddRole = () => {
    setEditingRole(null);
    setRoleForm({
      name: '',
      display_name: '',
      description: '',
      permissions: Object.fromEntries(ALL_MODULES.map((m) => [m.id, false])) as Record<AdminModule, boolean>,
      is_active: true,
    });
    setRoleFormError('');
    setShowRoleForm(true);
  };

  const openEditRole = (r: AdminRole) => {
    setEditingRole(r);
    const perms = Object.fromEntries(ALL_MODULES.map((m) => [m.id, r.permissions[m.id] === true])) as Record<AdminModule, boolean>;
    setRoleForm({ name: r.name, display_name: r.display_name, description: r.description, permissions: perms, is_active: r.is_active });
    setRoleFormError('');
    setShowRoleForm(true);
  };

  const saveRole = async (e: React.FormEvent) => {
    e.preventDefault();
    setRoleFormLoading(true);
    setRoleFormError('');
    try {
      const supabase = createClient();
      const payload = {
        display_name: roleForm.display_name,
        description: roleForm.description,
        permissions: roleForm.permissions,
        is_active: roleForm.is_active,
        ...(editingRole ? {} : { name: roleForm.name }),
      };
      if (editingRole) {
        const { error } = await supabase.from('admin_roles').update(payload).eq('id', editingRole.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('admin_roles').insert({ ...payload, name: roleForm.name });
        if (error) throw error;
      }
      setShowRoleForm(false);
      fetchData();
    } catch (err: any) {
      setRoleFormError(err?.message || 'Failed to save role');
    } finally {
      setRoleFormLoading(false);
    }
  };

  const deleteRole = async (r: AdminRole) => {
    if (!confirm(`Delete role "${r.display_name}"? Users with this role will lose access.`)) return;
    const supabase = createClient();
    await supabase.from('admin_roles').delete().eq('id', r.id);
    fetchData();
  };

  if (!isSuperAdmin) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <Icon name="LockClosedIcon" size={40} className="text-muted-foreground mb-4" />
        <h3 className="text-lg font-bold text-foreground mb-2">Access Restricted</h3>
        <p className="text-sm text-muted-foreground font-mono">Only Super Admins can manage admin users and roles.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-foreground">Admin Users & Roles</h2>
          <p className="text-xs text-muted-foreground font-mono mt-1">Manage administrator access and role-based permissions</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-lg border border-border overflow-hidden">
            <button
              onClick={() => setActiveView('users')}
              className={`px-4 py-2 text-xs font-mono transition-colors ${activeView === 'users' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}
            >
              Users ({users.length})
            </button>
            <button
              onClick={() => setActiveView('roles')}
              className={`px-4 py-2 text-xs font-mono transition-colors ${activeView === 'roles' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}
            >
              Roles ({roles.length})
            </button>
          </div>
          {activeView === 'users' ? (
            <button onClick={openAddUser} className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-xs font-bold rounded-lg hover:bg-accent transition-colors">
              <Icon name="PlusIcon" size={14} />
              Add Admin
            </button>
          ) : (
            <button onClick={openAddRole} className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-xs font-bold rounded-lg hover:bg-accent transition-colors">
              <Icon name="PlusIcon" size={14} />
              Add Role
            </button>
          )}
        </div>
      </div>

      {usersError && (
        <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm font-mono">{usersError}</div>
      )}

      {/* ── USERS VIEW ── */}
      {activeView === 'users' && (
        <div className="glass-dark rounded-xl border border-border overflow-hidden">
          {usersLoading ? (
            <div className="p-8 text-center">
              <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
            </div>
          ) : users.length === 0 ? (
            <div className="p-12 text-center">
              <Icon name="UserGroupIcon" size={36} className="text-muted-foreground mx-auto mb-3" />
              <p className="text-sm text-muted-foreground font-mono">No admin users yet.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="text-left px-5 py-3 text-xs font-mono text-muted-foreground uppercase tracking-wider">User</th>
                    <th className="text-left px-5 py-3 text-xs font-mono text-muted-foreground uppercase tracking-wider">Role</th>
                    <th className="text-left px-5 py-3 text-xs font-mono text-muted-foreground uppercase tracking-wider hidden md:table-cell">Last Login</th>
                    <th className="text-left px-5 py-3 text-xs font-mono text-muted-foreground uppercase tracking-wider">Status</th>
                    <th className="text-right px-5 py-3 text-xs font-mono text-muted-foreground uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {users.map((u) => (
                    <tr key={u.id} className="hover:bg-muted/20 transition-colors">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                            <span className="text-xs font-bold text-primary">{(u.full_name || u.email).charAt(0).toUpperCase()}</span>
                          </div>
                          <div>
                            <p className="font-medium text-foreground">{u.full_name || '—'}</p>
                            <p className="text-xs text-muted-foreground font-mono">{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        {u.role ? (
                          <span className="px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-mono border border-primary/20">
                            {u.role.display_name}
                          </span>
                        ) : (
                          <span className="text-xs text-muted-foreground font-mono">No role</span>
                        )}
                      </td>
                      <td className="px-5 py-4 hidden md:table-cell">
                        <span className="text-xs text-muted-foreground font-mono">
                          {u.last_login ? new Date(u.last_login).toLocaleDateString() : 'Never'}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-mono ${u.is_active ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                          {u.is_active ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openResetModal(u.email)}
                            title="Send password reset"
                            className="p-1.5 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                          >
                            <Icon name="KeyIcon" size={14} />
                          </button>
                          <button
                            onClick={() => openEditUser(u)}
                            title="Edit user"
                            className="p-1.5 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                          >
                            <Icon name="PencilIcon" size={14} />
                          </button>
                          <button
                            onClick={() => toggleUserActive(u)}
                            title={u.is_active ? 'Deactivate' : 'Activate'}
                            className="p-1.5 rounded-lg text-muted-foreground hover:text-amber-400 hover:bg-amber-500/10 transition-colors"
                          >
                            <Icon name={u.is_active ? 'EyeSlashIcon' : 'EyeIcon'} size={14} />
                          </button>
                          <button
                            onClick={() => deleteUser(u)}
                            title="Remove admin"
                            className="p-1.5 rounded-lg text-muted-foreground hover:text-red-400 hover:bg-red-500/10 transition-colors"
                          >
                            <Icon name="TrashIcon" size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* ── ROLES VIEW ── */}
      {activeView === 'roles' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {usersLoading ? (
            [1, 2, 3, 4].map((i) => (
              <div key={i} className="glass-dark rounded-xl border border-border p-5 animate-pulse">
                <div className="h-4 bg-muted rounded w-1/3 mb-3" />
                <div className="h-3 bg-muted rounded w-2/3 mb-4" />
                <div className="grid grid-cols-2 gap-2">
                  {[1, 2, 3, 4].map((j) => <div key={j} className="h-6 bg-muted rounded" />)}
                </div>
              </div>
            ))
          ) : roles.length === 0 ? (
            <div className="col-span-2 p-12 text-center glass-dark rounded-xl border border-border">
              <Icon name="ShieldCheckIcon" size={36} className="text-muted-foreground mx-auto mb-3" />
              <p className="text-sm text-muted-foreground font-mono">No roles defined yet.</p>
            </div>
          ) : (
            roles.map((r) => (
              <div key={r.id} className="glass-dark rounded-xl border border-border p-5 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-foreground">{r.display_name}</h3>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${r.is_active ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
                        {r.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground font-mono mt-0.5">{r.description}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button onClick={() => openEditRole(r)} className="p-1.5 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors">
                      <Icon name="PencilIcon" size={14} />
                    </button>
                    {r.name !== 'super_admin' && (
                      <button onClick={() => deleteRole(r)} className="p-1.5 rounded-lg text-muted-foreground hover:text-red-400 hover:bg-red-500/10 transition-colors">
                        <Icon name="TrashIcon" size={14} />
                      </button>
                    )}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {ALL_MODULES.map((m) => (
                    <div key={m.id} className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-mono ${r.permissions[m.id] ? 'bg-primary/10 text-primary' : 'bg-muted/30 text-muted-foreground'}`}>
                      <Icon name={r.permissions[m.id] ? 'CheckCircleIcon' : 'XCircleIcon'} size={12} />
                      {m.label}
                    </div>
                  ))}
                </div>
                <p className="text-[10px] text-muted-foreground font-mono">
                  {users.filter((u) => u.role_id === r.id).length} user(s) assigned
                </p>
              </div>
            ))
          )}
        </div>
      )}

      {/* ── USER FORM MODAL ── */}
      {showUserForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
          <div className="glass-dark rounded-2xl border border-border w-full max-w-md p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-foreground">{editingUser ? 'Edit Admin User' : 'Add Admin User'}</h3>
              <button onClick={() => setShowUserForm(false)} className="text-muted-foreground hover:text-foreground">
                <Icon name="XMarkIcon" size={18} />
              </button>
            </div>
            <form onSubmit={saveUser} className="space-y-4">
              {!editingUser && (
                <div>
                  <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Email</label>
                  <input
                    type="email"
                    required
                    value={userForm.email}
                    onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono"
                    placeholder="admin@example.com"
                  />
                </div>
              )}
              <div>
                <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Full Name</label>
                <input
                  type="text"
                  value={userForm.full_name}
                  onChange={(e) => setUserForm({ ...userForm, full_name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Role</label>
                <select
                  value={userForm.role_id}
                  onChange={(e) => setUserForm({ ...userForm, role_id: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono"
                >
                  <option value="">— No Role —</option>
                  {roles.map((r) => (
                    <option key={r.id} value={r.id}>{r.display_name}</option>
                  ))}
                </select>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="user-active"
                  checked={userForm.is_active}
                  onChange={(e) => setUserForm({ ...userForm, is_active: e.target.checked })}
                  className="w-4 h-4 accent-primary"
                />
                <label htmlFor="user-active" className="text-sm text-foreground font-mono">Active</label>
              </div>
              {userFormError && <p className="text-xs text-red-400 font-mono">{userFormError}</p>}
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowUserForm(false)} className="flex-1 py-2.5 border border-border text-sm font-mono text-muted-foreground rounded-lg hover:text-foreground transition-colors">
                  Cancel
                </button>
                <button type="submit" disabled={userFormLoading} className="flex-1 py-2.5 bg-primary text-primary-foreground text-sm font-bold rounded-lg hover:bg-accent transition-colors disabled:opacity-60">
                  {userFormLoading ? 'Saving…' : 'Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── ROLE FORM MODAL ── */}
      {showRoleForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
          <div className="glass-dark rounded-2xl border border-border w-full max-w-lg p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-foreground">{editingRole ? 'Edit Role' : 'Create Role'}</h3>
              <button onClick={() => setShowRoleForm(false)} className="text-muted-foreground hover:text-foreground">
                <Icon name="XMarkIcon" size={18} />
              </button>
            </div>
            <form onSubmit={saveRole} className="space-y-4">
              {!editingRole && (
                <div>
                  <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Role Key (slug)</label>
                  <input
                    type="text"
                    required
                    value={roleForm.name}
                    onChange={(e) => setRoleForm({ ...roleForm, name: e.target.value.toLowerCase().replace(/\s+/g, '_') })}
                    className="w-full px-4 py-2.5 rounded-lg border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono"
                    placeholder="e.g. content_editor"
                  />
                </div>
              )}
              <div>
                <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Display Name</label>
                <input
                  type="text"
                  required
                  value={roleForm.display_name}
                  onChange={(e) => setRoleForm({ ...roleForm, display_name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono"
                  placeholder="Content Editor"
                />
              </div>
              <div>
                <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-1.5">Description</label>
                <input
                  type="text"
                  value={roleForm.description}
                  onChange={(e) => setRoleForm({ ...roleForm, description: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono"
                  placeholder="Brief description of this role"
                />
              </div>
              <div>
                <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-2">Module Permissions</label>
                <div className="grid grid-cols-2 gap-2">
                  {ALL_MODULES.map((m) => (
                    <label key={m.id} className={`flex items-center gap-2 px-3 py-2 rounded-lg border cursor-pointer transition-colors ${roleForm.permissions[m.id] ? 'border-primary/40 bg-primary/10' : 'border-border bg-muted/20 hover:border-border/60'}`}>
                      <input
                        type="checkbox"
                        checked={roleForm.permissions[m.id]}
                        onChange={(e) => setRoleForm({ ...roleForm, permissions: { ...roleForm.permissions, [m.id]: e.target.checked } })}
                        className="w-3.5 h-3.5 accent-primary"
                      />
                      <span className="text-xs font-mono text-foreground">{m.label}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="role-active"
                  checked={roleForm.is_active}
                  onChange={(e) => setRoleForm({ ...roleForm, is_active: e.target.checked })}
                  className="w-4 h-4 accent-primary"
                />
                <label htmlFor="role-active" className="text-sm text-foreground font-mono">Active</label>
              </div>
              {roleFormError && <p className="text-xs text-red-400 font-mono">{roleFormError}</p>}
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowRoleForm(false)} className="flex-1 py-2.5 border border-border text-sm font-mono text-muted-foreground rounded-lg hover:text-foreground transition-colors">
                  Cancel
                </button>
                <button type="submit" disabled={roleFormLoading} className="flex-1 py-2.5 bg-primary text-primary-foreground text-sm font-bold rounded-lg hover:bg-accent transition-colors disabled:opacity-60">
                  {roleFormLoading ? 'Saving…' : 'Save Role'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── PASSWORD RESET MODAL ── */}
      {showResetModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
          <div className="glass-dark rounded-2xl border border-border w-full max-w-sm p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-foreground">Reset Password</h3>
              <button onClick={() => setShowResetModal(false)} className="text-muted-foreground hover:text-foreground">
                <Icon name="XMarkIcon" size={18} />
              </button>
            </div>
            {resetStatus === 'sent' ? (
              <div className="text-center space-y-3 py-4">
                <div className="w-12 h-12 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mx-auto">
                  <Icon name="CheckCircleIcon" size={24} className="text-green-400" />
                </div>
                <p className="text-sm text-foreground font-mono">Reset email sent!</p>
                <p className="text-xs text-muted-foreground font-mono">A password reset link has been sent to <span className="text-primary">{resetEmail}</span>.</p>
                <button onClick={() => setShowResetModal(false)} className="w-full py-2.5 bg-primary text-primary-foreground text-sm font-bold rounded-lg hover:bg-accent transition-colors">
                  Done
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground font-mono">Send a password reset link to:</p>
                <div className="px-4 py-3 rounded-lg bg-muted/30 border border-border">
                  <p className="text-sm font-mono text-foreground">{resetEmail}</p>
                </div>
                {resetStatus === 'error' && <p className="text-xs text-red-400 font-mono">{resetError}</p>}
                <div className="flex gap-3">
                  <button onClick={() => setShowResetModal(false)} className="flex-1 py-2.5 border border-border text-sm font-mono text-muted-foreground rounded-lg hover:text-foreground transition-colors">
                    Cancel
                  </button>
                  <button
                    onClick={sendPasswordReset}
                    disabled={resetStatus === 'loading'}
                    className="flex-1 py-2.5 bg-primary text-primary-foreground text-sm font-bold rounded-lg hover:bg-accent transition-colors disabled:opacity-60"
                  >
                    {resetStatus === 'loading' ? 'Sending…' : 'Send Reset Link'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
