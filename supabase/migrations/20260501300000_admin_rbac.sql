-- ============================================================
-- RBAC for Admin Panel
-- admin_roles: defines roles and their module permissions
-- admin_users: maps auth users to admin roles
-- ============================================================

-- 1. Tables
CREATE TABLE IF NOT EXISTS public.admin_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  display_name TEXT NOT NULL,
  description TEXT DEFAULT '',
  permissions JSONB NOT NULL DEFAULT '{}',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS public.admin_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL DEFAULT '',
  role_id UUID REFERENCES public.admin_roles(id) ON DELETE SET NULL,
  is_active BOOLEAN DEFAULT true,
  last_login TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 2. Indexes
CREATE INDEX IF NOT EXISTS idx_admin_users_email ON public.admin_users(email);
CREATE INDEX IF NOT EXISTS idx_admin_users_role_id ON public.admin_users(role_id);

-- 3. Functions
CREATE OR REPLACE FUNCTION public.update_admin_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.is_super_admin()
RETURNS BOOLEAN LANGUAGE sql STABLE SECURITY DEFINER AS $$
SELECT EXISTS (
  SELECT 1 FROM public.admin_users au
  JOIN public.admin_roles ar ON au.role_id = ar.id
  WHERE au.email = (SELECT email FROM auth.users WHERE id = auth.uid() LIMIT 1)
    AND ar.name = 'super_admin'
    AND au.is_active = true
    AND ar.is_active = true
)
$$;

CREATE OR REPLACE FUNCTION public.get_admin_permissions(p_email TEXT)
RETURNS JSONB LANGUAGE sql STABLE SECURITY DEFINER AS $$
SELECT COALESCE(ar.permissions, '{}'::jsonb)
FROM public.admin_users au
JOIN public.admin_roles ar ON au.role_id = ar.id
WHERE au.email = p_email
  AND au.is_active = true
  AND ar.is_active = true
LIMIT 1
$$;

-- 4. Enable RLS
ALTER TABLE public.admin_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

-- 5. RLS Policies
DROP POLICY IF EXISTS "admin_roles_read" ON public.admin_roles;
CREATE POLICY "admin_roles_read" ON public.admin_roles
FOR SELECT TO authenticated USING (true);

DROP POLICY IF EXISTS "admin_roles_write" ON public.admin_roles;
CREATE POLICY "admin_roles_write" ON public.admin_roles
FOR ALL TO authenticated USING (public.is_super_admin()) WITH CHECK (public.is_super_admin());

DROP POLICY IF EXISTS "admin_users_read" ON public.admin_users;
CREATE POLICY "admin_users_read" ON public.admin_users
FOR SELECT TO authenticated USING (true);

DROP POLICY IF EXISTS "admin_users_write" ON public.admin_users;
CREATE POLICY "admin_users_write" ON public.admin_users
FOR ALL TO authenticated USING (public.is_super_admin()) WITH CHECK (public.is_super_admin());

-- 6. Triggers
DROP TRIGGER IF EXISTS trg_admin_roles_updated_at ON public.admin_roles;
CREATE TRIGGER trg_admin_roles_updated_at
BEFORE UPDATE ON public.admin_roles
FOR EACH ROW EXECUTE FUNCTION public.update_admin_updated_at();

DROP TRIGGER IF EXISTS trg_admin_users_updated_at ON public.admin_users;
CREATE TRIGGER trg_admin_users_updated_at
BEFORE UPDATE ON public.admin_users
FOR EACH ROW EXECUTE FUNCTION public.update_admin_updated_at();

-- 7. Seed Roles
DO $$
BEGIN
  -- super_admin: full access to everything
  INSERT INTO public.admin_roles (name, display_name, description, permissions)
  VALUES (
    'super_admin',
    'Super Admin',
    'Full access to all modules and admin user management',
    jsonb_build_object(
      'dashboard', true,
      'blog', true,
      'jobs', true,
      'cases', true,
      'team', true,
      'inquiries', true,
      'newsletter', true,
      'enrollments', true,
      'comments', true,
      'admin_users', true
    )
  ) ON CONFLICT (name) DO UPDATE SET
    display_name = EXCLUDED.display_name,
    description = EXCLUDED.description,
    permissions = EXCLUDED.permissions;

  -- content_manager: blog, case studies, team, comments
  INSERT INTO public.admin_roles (name, display_name, description, permissions)
  VALUES (
    'content_manager',
    'Content Manager',
    'Manages blog posts, case studies, team members, and comments',
    jsonb_build_object(
      'dashboard', true,
      'blog', true,
      'jobs', false,
      'cases', true,
      'team', true,
      'inquiries', false,
      'newsletter', false,
      'enrollments', false,
      'comments', true,
      'admin_users', false
    )
  ) ON CONFLICT (name) DO UPDATE SET
    display_name = EXCLUDED.display_name,
    description = EXCLUDED.description,
    permissions = EXCLUDED.permissions;

  -- hr_manager: jobs, enrollments
  INSERT INTO public.admin_roles (name, display_name, description, permissions)
  VALUES (
    'hr_manager',
    'HR Manager',
    'Manages job listings, applications, and training enrollments',
    jsonb_build_object(
      'dashboard', true,
      'blog', false,
      'jobs', true,
      'cases', false,
      'team', false,
      'inquiries', false,
      'newsletter', false,
      'enrollments', true,
      'comments', false,
      'admin_users', false
    )
  ) ON CONFLICT (name) DO UPDATE SET
    display_name = EXCLUDED.display_name,
    description = EXCLUDED.description,
    permissions = EXCLUDED.permissions;

  -- marketing_manager: newsletter, inquiries, dashboard
  INSERT INTO public.admin_roles (name, display_name, description, permissions)
  VALUES (
    'marketing_manager',
    'Marketing Manager',
    'Manages newsletter campaigns, subscribers, and contact inquiries',
    jsonb_build_object(
      'dashboard', true,
      'blog', false,
      'jobs', false,
      'cases', false,
      'team', false,
      'inquiries', true,
      'newsletter', true,
      'enrollments', false,
      'comments', false,
      'admin_users', false
    )
  ) ON CONFLICT (name) DO UPDATE SET
    display_name = EXCLUDED.display_name,
    description = EXCLUDED.description,
    permissions = EXCLUDED.permissions;

  -- Seed the primary super admin user
  INSERT INTO public.admin_users (email, full_name, role_id)
  SELECT
    'admin@sneurals.com',
    'Super Admin',
    ar.id
  FROM public.admin_roles ar
  WHERE ar.name = 'super_admin'
  ON CONFLICT (email) DO UPDATE SET
    role_id = EXCLUDED.role_id,
    full_name = EXCLUDED.full_name;

EXCEPTION
  WHEN OTHERS THEN
    RAISE NOTICE 'Seed data error: %', SQLERRM;
END $$;
