-- Team Members Table
-- Stores team profiles, bios, expertise tags, and social links

CREATE TABLE IF NOT EXISTS public.team_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  bio TEXT NOT NULL DEFAULT '',
  img TEXT NOT NULL DEFAULT '',
  tags TEXT[] NOT NULL DEFAULT '{}',
  linkedin_url TEXT NOT NULL DEFAULT '',
  twitter_url TEXT NOT NULL DEFAULT '',
  github_url TEXT NOT NULL DEFAULT '',
  display_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Case Studies Table
-- Stores project portfolios, outcomes, client testimonials linked to services

CREATE TABLE IF NOT EXISTS public.case_studies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  client TEXT NOT NULL,
  category TEXT NOT NULL,
  outcome TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  testimonial TEXT NOT NULL DEFAULT '',
  testimonial_author TEXT NOT NULL DEFAULT '',
  tags TEXT[] NOT NULL DEFAULT '{}',
  service_link TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('published', 'draft')),
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_team_members_is_active ON public.team_members(is_active);
CREATE INDEX IF NOT EXISTS idx_team_members_display_order ON public.team_members(display_order);
CREATE INDEX IF NOT EXISTS idx_case_studies_status ON public.case_studies(status);
CREATE INDEX IF NOT EXISTS idx_case_studies_category ON public.case_studies(category);
CREATE INDEX IF NOT EXISTS idx_case_studies_display_order ON public.case_studies(display_order);

-- Updated at trigger function for team_members
CREATE OR REPLACE FUNCTION public.handle_team_members_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$;

-- Updated at trigger function for case_studies
CREATE OR REPLACE FUNCTION public.handle_case_studies_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$;

-- Enable RLS
ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.case_studies ENABLE ROW LEVEL SECURITY;

-- RLS Policies: team_members
-- Public can read active team members
DROP POLICY IF EXISTS "public_can_read_team_members" ON public.team_members;
CREATE POLICY "public_can_read_team_members"
ON public.team_members
FOR SELECT
TO public
USING (is_active = true);

-- Authenticated (admin) can do everything
DROP POLICY IF EXISTS "authenticated_full_access_team_members" ON public.team_members;
CREATE POLICY "authenticated_full_access_team_members"
ON public.team_members
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- RLS Policies: case_studies
-- Public can read published case studies
DROP POLICY IF EXISTS "public_can_read_case_studies" ON public.case_studies;
CREATE POLICY "public_can_read_case_studies"
ON public.case_studies
FOR SELECT
TO public
USING (status = 'published');

-- Authenticated (admin) can do everything
DROP POLICY IF EXISTS "authenticated_full_access_case_studies" ON public.case_studies;
CREATE POLICY "authenticated_full_access_case_studies"
ON public.case_studies
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- Triggers for updated_at
DROP TRIGGER IF EXISTS team_members_updated_at ON public.team_members;
CREATE TRIGGER team_members_updated_at
  BEFORE UPDATE ON public.team_members
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_team_members_updated_at();

DROP TRIGGER IF EXISTS case_studies_updated_at ON public.case_studies;
CREATE TRIGGER case_studies_updated_at
  BEFORE UPDATE ON public.case_studies
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_case_studies_updated_at();

-- Seed initial team members data
DO $$
BEGIN
  INSERT INTO public.team_members (id, name, role, bio, img, tags, display_order, is_active)
  VALUES
    (gen_random_uuid(), 'Arjun Nair', 'Founder & Chief Verification Architect',
     '12+ years in semiconductor verification.',
     'https://img.rocket.new/generatedImages/rocket_gen_img_1f1ca3710-1771103857056.png',
     ARRAY['UVM Expert', 'RISC-V', 'ISO 26262'], 1, true),
    (gen_random_uuid(), 'Priya Menon', 'Lead Verification Engineer — Automotive',
     'Specialized in ISO 26262 functional safety verification.',
     'https://img.rocket.new/generatedImages/rocket_gen_img_12d4f5f48-1768937481784.png',
     ARRAY['ISO 26262', 'Automotive SoC', 'SystemVerilog'], 2, true),
    (gen_random_uuid(), 'Rahul Krishnan', 'RISC-V Verification Specialist',
     'Core contributor to open-source RISC-V compliance test suites.',
     'https://img.rocket.new/generatedImages/rocket_gen_img_12909d709-1773001262704.png',
     ARRAY['RISC-V ISA', 'Security Testing', 'Compliance'], 3, true),
    (gen_random_uuid(), 'Deepa Suresh', 'Training Program Director',
     'Designed and delivered UVM training to 200+ engineers.',
     'https://img.rocket.new/generatedImages/rocket_gen_img_1092f9d32-1774466815794.png',
     ARRAY['UVM Training', 'ARM Verification', 'Placement'], 4, true)
  ON CONFLICT (id) DO NOTHING;
EXCEPTION
  WHEN OTHERS THEN
    RAISE NOTICE 'Team members seed failed: %', SQLERRM;
END $$;

-- Seed initial case studies data
DO $$
BEGIN
  INSERT INTO public.case_studies (id, title, client, category, outcome, tags, status, display_order)
  VALUES
    (gen_random_uuid(), 'AI Accelerator Verification', 'Stealth AI Startup', 'VaaS',
     '98.7% functional coverage achieved in 12 weeks',
     ARRAY['UVM', 'SystemVerilog', 'Coverage Closure'], 'published', 1),
    (gen_random_uuid(), 'Automotive SoC — ASIL-B', 'Tier-1 Automotive Partner', 'ISO 26262',
     'Full ISO 26262 ASIL-B sign-off, 0 DV escapes',
     ARRAY['ISO 26262', 'Assertion-Based', 'FPGA Proto'], 'published', 2),
    (gen_random_uuid(), 'Custom RISC-V CPU Compliance', 'RISC-V Startup, Bangalore', 'RISC-V Lab',
     'Full ISA compliance + 3 custom extensions validated',
     ARRAY['RISC-V ISA', 'Privileged Spec', 'Custom Extensions'], 'published', 3),
    (gen_random_uuid(), 'Chiplet Interface Verification', 'Fabless Design House', 'VaaS',
     'UCIe protocol verification, 4-chiplet system validated',
     ARRAY['Chiplet', 'UCIe', 'Multi-Die'], 'draft', 4)
  ON CONFLICT (id) DO NOTHING;
EXCEPTION
  WHEN OTHERS THEN
    RAISE NOTICE 'Case studies seed failed: %', SQLERRM;
END $$;
