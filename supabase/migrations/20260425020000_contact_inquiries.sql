-- Contact Inquiries Table
CREATE TABLE IF NOT EXISTS public.contact_inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT DEFAULT '',
  phone TEXT DEFAULT '',
  service TEXT DEFAULT '',
  design_type TEXT DEFAULT '',
  timeline TEXT DEFAULT '',
  message TEXT DEFAULT '',
  newsletter BOOLEAN DEFAULT false,
  status TEXT DEFAULT 'new' CHECK (status = ANY (ARRAY['new'::text, 'in-progress'::text, 'responded'::text, 'closed'::text])),
  submitted_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_contact_inquiries_status ON public.contact_inquiries(status);
CREATE INDEX IF NOT EXISTS idx_contact_inquiries_submitted_at ON public.contact_inquiries(submitted_at DESC);

-- Updated_at trigger function
CREATE OR REPLACE FUNCTION public.update_contact_inquiries_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$;

-- Enable RLS
ALTER TABLE public.contact_inquiries ENABLE ROW LEVEL SECURITY;

-- RLS Policies
DROP POLICY IF EXISTS "public_can_insert_contact_inquiries" ON public.contact_inquiries;
CREATE POLICY "public_can_insert_contact_inquiries"
ON public.contact_inquiries
FOR INSERT
TO public
WITH CHECK (true);

DROP POLICY IF EXISTS "authenticated_full_access_contact_inquiries" ON public.contact_inquiries;
CREATE POLICY "authenticated_full_access_contact_inquiries"
ON public.contact_inquiries
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- Trigger for updated_at
DROP TRIGGER IF EXISTS set_contact_inquiries_updated_at ON public.contact_inquiries;
CREATE TRIGGER set_contact_inquiries_updated_at
BEFORE UPDATE ON public.contact_inquiries
FOR EACH ROW
EXECUTE FUNCTION public.update_contact_inquiries_updated_at();
