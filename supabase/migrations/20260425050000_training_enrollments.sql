-- Training Enrollments Table
CREATE TABLE IF NOT EXISTS public.training_enrollments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT DEFAULT '',
  program TEXT NOT NULL,
  background TEXT DEFAULT '',
  status TEXT DEFAULT 'pending' CHECK (status = ANY (ARRAY['pending','reviewing','accepted','rejected'])),
  notes TEXT DEFAULT '',
  submitted_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_training_enrollments_email ON public.training_enrollments(email);
CREATE INDEX IF NOT EXISTS idx_training_enrollments_status ON public.training_enrollments(status);
CREATE INDEX IF NOT EXISTS idx_training_enrollments_submitted_at ON public.training_enrollments(submitted_at DESC);

-- Updated at trigger function (reuse pattern)
CREATE OR REPLACE FUNCTION public.set_training_enrollments_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$;

ALTER TABLE public.training_enrollments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "enrollments_public_insert" ON public.training_enrollments;
CREATE POLICY "enrollments_public_insert"
ON public.training_enrollments
FOR INSERT
TO public
WITH CHECK (true);

DROP POLICY IF EXISTS "enrollments_authenticated_all" ON public.training_enrollments;
CREATE POLICY "enrollments_authenticated_all"
ON public.training_enrollments
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

DROP TRIGGER IF EXISTS set_training_enrollments_updated_at ON public.training_enrollments;
CREATE TRIGGER set_training_enrollments_updated_at
  BEFORE UPDATE ON public.training_enrollments
  FOR EACH ROW EXECUTE FUNCTION public.set_training_enrollments_updated_at();
