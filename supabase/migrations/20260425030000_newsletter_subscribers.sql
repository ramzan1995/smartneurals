-- Newsletter Subscribers Table
-- Stores email subscribers from the newsletter signup form

CREATE TABLE IF NOT EXISTS public.newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  source TEXT NOT NULL DEFAULT 'Homepage',
  is_active BOOLEAN NOT NULL DEFAULT true,
  subscribed_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_newsletter_subscribers_email ON public.newsletter_subscribers(email);
CREATE INDEX IF NOT EXISTS idx_newsletter_subscribers_is_active ON public.newsletter_subscribers(is_active);

-- Updated at trigger function
CREATE OR REPLACE FUNCTION public.handle_newsletter_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$;

-- Enable RLS
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;

-- RLS Policies
-- Public can insert (subscribe)
DROP POLICY IF EXISTS "public_can_subscribe" ON public.newsletter_subscribers;
CREATE POLICY "public_can_subscribe"
ON public.newsletter_subscribers
FOR INSERT
TO public
WITH CHECK (true);

-- Authenticated (admin) can do everything
DROP POLICY IF EXISTS "authenticated_full_access_newsletter" ON public.newsletter_subscribers;
CREATE POLICY "authenticated_full_access_newsletter"
ON public.newsletter_subscribers
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- Trigger for updated_at
DROP TRIGGER IF EXISTS newsletter_subscribers_updated_at ON public.newsletter_subscribers;
CREATE TRIGGER newsletter_subscribers_updated_at
  BEFORE UPDATE ON public.newsletter_subscribers
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_newsletter_updated_at();
