-- ============================================================
-- Job Listings & Applications Module
-- ============================================================

-- 1. Create job_listings table
CREATE TABLE IF NOT EXISTS public.job_listings (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title         TEXT NOT NULL,
  dept          TEXT NOT NULL DEFAULT '',
  location      TEXT NOT NULL DEFAULT '',
  job_type      TEXT NOT NULL DEFAULT 'Full-time',
  exp           TEXT NOT NULL DEFAULT '',
  description   TEXT NOT NULL DEFAULT '',
  requirements  TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  tags          TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  status        TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'closed')),
  posted_at     DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at    TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 2. Create job_applications table
CREATE TABLE IF NOT EXISTS public.job_applications (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id        UUID NOT NULL REFERENCES public.job_listings(id) ON DELETE CASCADE,
  job_title     TEXT NOT NULL DEFAULT '',
  name          TEXT NOT NULL,
  email         TEXT NOT NULL,
  portfolio_url TEXT NOT NULL DEFAULT '',
  cover_note    TEXT NOT NULL DEFAULT '',
  status        TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'reviewing', 'shortlisted', 'rejected')),
  submitted_at  TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  created_at    TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 3. Indexes
CREATE INDEX IF NOT EXISTS idx_job_listings_status ON public.job_listings(status);
CREATE INDEX IF NOT EXISTS idx_job_applications_job_id ON public.job_applications(job_id);
CREATE INDEX IF NOT EXISTS idx_job_applications_email ON public.job_applications(email);
CREATE INDEX IF NOT EXISTS idx_job_applications_submitted_at ON public.job_applications(submitted_at DESC);

-- 4. Updated_at trigger function (reuse or create)
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_job_listings_updated_at ON public.job_listings;
CREATE TRIGGER trg_job_listings_updated_at
  BEFORE UPDATE ON public.job_listings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 5. Enable RLS
ALTER TABLE public.job_listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.job_applications ENABLE ROW LEVEL SECURITY;

-- 6. RLS Policies — job_listings
-- Public can read active listings
DROP POLICY IF EXISTS "public_read_active_job_listings" ON public.job_listings;
CREATE POLICY "public_read_active_job_listings"
  ON public.job_listings FOR SELECT
  TO public
  USING (status = 'active');

-- Authenticated (admin) can do everything
DROP POLICY IF EXISTS "authenticated_manage_job_listings" ON public.job_listings;
CREATE POLICY "authenticated_manage_job_listings"
  ON public.job_listings FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- 7. RLS Policies — job_applications
-- Anyone can submit an application (INSERT)
DROP POLICY IF EXISTS "public_insert_job_applications" ON public.job_applications;
CREATE POLICY "public_insert_job_applications"
  ON public.job_applications FOR INSERT
  TO public
  WITH CHECK (true);

-- Authenticated (admin) can read and manage all applications
DROP POLICY IF EXISTS "authenticated_manage_job_applications" ON public.job_applications;
CREATE POLICY "authenticated_manage_job_applications"
  ON public.job_applications FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- 8. Seed initial job listings
DO $$
BEGIN
  INSERT INTO public.job_listings (id, title, dept, location, job_type, exp, description, requirements, tags, status, posted_at)
  VALUES
    (
      gen_random_uuid(),
      'Senior Verification Engineer — UVM',
      'Verification Services',
      'Kochi / Remote',
      'Full-time',
      '4–8 years',
      'Lead UVM testbench development for AI accelerator and automotive SoC clients. You''ll own the verification environment from architecture through coverage closure.',
      ARRAY['4+ years UVM/SystemVerilog', 'Experience with constrained-random verification', 'Coverage closure methodology', 'ISO 26262 knowledge a plus'],
      ARRAY['UVM', 'SystemVerilog', 'Coverage'],
      'active',
      '2026-04-01'
    ),
    (
      gen_random_uuid(),
      'RISC-V Verification Specialist',
      'RISC-V Lab',
      'Kochi / Remote',
      'Full-time',
      '3–6 years',
      'Own our RISC-V compliance testing infrastructure. Work with RISC-V startups to validate custom ISA extensions and ensure compliance with the privileged spec.',
      ARRAY['Strong RISC-V ISA knowledge', 'Experience with RISC-V compliance test suites', 'Python/scripting for automation', 'Security testing knowledge a plus'],
      ARRAY['RISC-V', 'ISA Compliance', 'Python'],
      'active',
      '2026-04-05'
    ),
    (
      gen_random_uuid(),
      'Formal Verification Engineer',
      'Verification Services',
      'Remote',
      'Full-time',
      '3–5 years',
      'Apply formal methods (model checking, equivalence checking) to complement simulation-based verification. Work on protocol verification and safety property checking.',
      ARRAY['Experience with JasperGold or Questa Formal', 'SVA assertion writing', 'Model checking fundamentals', 'Protocol verification experience'],
      ARRAY['Formal', 'SVA', 'JasperGold'],
      'active',
      '2026-04-10'
    ),
    (
      gen_random_uuid(),
      'Verification Training Instructor',
      'Training',
      'Kochi / Hybrid',
      'Full-time',
      '5+ years',
      'Teach advanced UVM and ARM verification to our training cohorts. Create curriculum, mentor students, and help place them in industry roles.',
      ARRAY['5+ years verification industry experience', 'Teaching or mentoring experience', 'Strong communication skills', 'Passion for education'],
      ARRAY['UVM', 'Teaching', 'Mentoring'],
      'active',
      '2026-04-12'
    ),
    (
      gen_random_uuid(),
      'Embedded Systems Engineer — AIR2HOME',
      'Rural Tech Initiative',
      'Kochi',
      'Full-time',
      '2–4 years',
      'Work on our AIR2HOME wireless internet initiative. Design and deploy long-distance wireless systems for rural India. Meaningful work with real social impact.',
      ARRAY['RF/wireless systems experience', 'Embedded Linux', 'Network protocols', 'Willingness to travel for deployments'],
      ARRAY['Wireless', 'Embedded', 'Rural Tech'],
      'active',
      '2026-04-15'
    )
  ON CONFLICT (id) DO NOTHING;
EXCEPTION
  WHEN OTHERS THEN
    RAISE NOTICE 'Seed data insertion failed: %', SQLERRM;
END $$;
