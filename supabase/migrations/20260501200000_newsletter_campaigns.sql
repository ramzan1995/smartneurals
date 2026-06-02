-- Newsletter Campaigns & Templates
-- Stores email campaign drafts, templates, and send history

-- Email Templates
CREATE TABLE IF NOT EXISTS public.newsletter_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  subject TEXT NOT NULL,
  body TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Newsletter Campaigns
CREATE TABLE IF NOT EXISTS public.newsletter_campaigns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  subject TEXT NOT NULL,
  body TEXT NOT NULL,
  template_id UUID REFERENCES public.newsletter_templates(id) ON DELETE SET NULL,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'scheduled', 'sent', 'cancelled')),
  scheduled_at TIMESTAMPTZ,
  sent_at TIMESTAMPTZ,
  recipient_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_newsletter_campaigns_status ON public.newsletter_campaigns(status);
CREATE INDEX IF NOT EXISTS idx_newsletter_campaigns_scheduled_at ON public.newsletter_campaigns(scheduled_at);

-- Updated at trigger
CREATE OR REPLACE FUNCTION public.handle_newsletter_campaigns_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.handle_newsletter_templates_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS newsletter_campaigns_updated_at ON public.newsletter_campaigns;
CREATE TRIGGER newsletter_campaigns_updated_at
  BEFORE UPDATE ON public.newsletter_campaigns
  FOR EACH ROW EXECUTE FUNCTION public.handle_newsletter_campaigns_updated_at();

DROP TRIGGER IF EXISTS newsletter_templates_updated_at ON public.newsletter_templates;
CREATE TRIGGER newsletter_templates_updated_at
  BEFORE UPDATE ON public.newsletter_templates
  FOR EACH ROW EXECUTE FUNCTION public.handle_newsletter_templates_updated_at();

-- Enable RLS
ALTER TABLE public.newsletter_campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.newsletter_templates ENABLE ROW LEVEL SECURITY;

-- Authenticated (admin) full access
DROP POLICY IF EXISTS "authenticated_full_access_campaigns" ON public.newsletter_campaigns;
CREATE POLICY "authenticated_full_access_campaigns"
ON public.newsletter_campaigns FOR ALL TO authenticated
USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "authenticated_full_access_templates" ON public.newsletter_templates;
CREATE POLICY "authenticated_full_access_templates"
ON public.newsletter_templates FOR ALL TO authenticated
USING (true) WITH CHECK (true);

-- Seed default templates
INSERT INTO public.newsletter_templates (name, subject, body)
VALUES
  (
    'Monthly Technical Update',
    'SNS Technical Update: {{month}} {{year}}',
    'Dear Subscriber,

We are excited to share our latest technical updates from Smart Neural Solutions LLP.

## Highlights This Month

- [Add highlight 1]
- [Add highlight 2]
- [Add highlight 3]

## Featured Blog Post

[Add featured blog post title and excerpt here]

## Upcoming Training Programs

[Add training program details here]

## Industry News

[Add relevant industry news here]

---
Best regards,
The SNS Team
Smart Neural Solutions LLP
https://sneurals.com

To unsubscribe, reply to this email with "Unsubscribe" in the subject line.'
  ),
  (
    'Product Announcement',
    'Exciting News from SNS: [Announcement Title]',
    'Dear Subscriber,

We have an exciting announcement to share with you!

## What''s New

[Describe the new product, service, or feature here]

## Key Benefits

- [Benefit 1]
- [Benefit 2]
- [Benefit 3]

## Get Started

[Add call to action and link here]

We look forward to hearing your feedback.

---
Best regards,
The SNS Team
Smart Neural Solutions LLP
https://sneurals.com'
  ),
  (
    'Event Invitation',
    'You''re Invited: [Event Name] — [Date]',
    'Dear Subscriber,

We would like to invite you to an upcoming event hosted by Smart Neural Solutions LLP.

## Event Details

**Event:** [Event Name]
**Date:** [Date]
**Time:** [Time] IST
**Location:** [Location / Online Link]

## About This Event

[Describe the event, what attendees will learn, and why they should attend]

## Register Now

[Add registration link here]

Seats are limited — register early to secure your spot.

---
Best regards,
The SNS Team
Smart Neural Solutions LLP
https://sneurals.com'
  )
ON CONFLICT DO NOTHING;
