-- Blog Comments Table
-- Supports reader comments on blog posts with moderation flag

CREATE TABLE IF NOT EXISTS public.blog_comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID REFERENCES public.blog_posts(id) ON DELETE CASCADE,
  post_slug TEXT NOT NULL,
  author_name TEXT NOT NULL,
  author_email TEXT,
  body TEXT NOT NULL,
  is_flagged BOOLEAN DEFAULT false,
  is_approved BOOLEAN DEFAULT false,
  admin_note TEXT,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_blog_comments_post_id ON public.blog_comments(post_id);
CREATE INDEX IF NOT EXISTS idx_blog_comments_post_slug ON public.blog_comments(post_slug);
CREATE INDEX IF NOT EXISTS idx_blog_comments_is_approved ON public.blog_comments(is_approved);
CREATE INDEX IF NOT EXISTS idx_blog_comments_is_flagged ON public.blog_comments(is_flagged);
CREATE INDEX IF NOT EXISTS idx_blog_comments_created_at ON public.blog_comments(created_at DESC);

-- Updated at trigger function
CREATE OR REPLACE FUNCTION public.set_blog_comments_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$;

ALTER TABLE public.blog_comments ENABLE ROW LEVEL SECURITY;

-- Public can insert comments (submit)
DROP POLICY IF EXISTS "public_insert_blog_comments" ON public.blog_comments;
CREATE POLICY "public_insert_blog_comments"
ON public.blog_comments
FOR INSERT
TO public
WITH CHECK (true);

-- Public can read approved comments only
DROP POLICY IF EXISTS "public_read_approved_blog_comments" ON public.blog_comments;
CREATE POLICY "public_read_approved_blog_comments"
ON public.blog_comments
FOR SELECT
TO public
USING (is_approved = true);

-- Authenticated users (admin) have full access
DROP POLICY IF EXISTS "authenticated_full_access_blog_comments" ON public.blog_comments;
CREATE POLICY "authenticated_full_access_blog_comments"
ON public.blog_comments
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- Trigger for updated_at
DROP TRIGGER IF EXISTS blog_comments_updated_at ON public.blog_comments;
CREATE TRIGGER blog_comments_updated_at
  BEFORE UPDATE ON public.blog_comments
  FOR EACH ROW
  EXECUTE FUNCTION public.set_blog_comments_updated_at();

-- Seed sample approved comments linked to existing blog posts
DO $$
DECLARE
  first_post_id UUID;
  first_post_slug TEXT;
  second_post_id UUID;
  second_post_slug TEXT;
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.tables
    WHERE table_schema = 'public' AND table_name = 'blog_posts'
  ) THEN
    SELECT id, slug INTO first_post_id, first_post_slug
    FROM public.blog_posts
    WHERE status = 'published'
    ORDER BY created_at ASC
    LIMIT 1;

    SELECT id, slug INTO second_post_id, second_post_slug
    FROM public.blog_posts
    WHERE status = 'published'
    ORDER BY created_at ASC
    OFFSET 1
    LIMIT 1;

    IF first_post_id IS NOT NULL THEN
      INSERT INTO public.blog_comments (post_id, post_slug, author_name, author_email, body, is_approved, is_flagged, created_at)
      VALUES
        (first_post_id, first_post_slug, 'Vikram Desai', 'vikram@example.com',
         'Excellent breakdown. The event handshake pattern is something we have been doing informally — good to see it formalized.',
         true, false, now() - interval '3 days'),
        (first_post_id, first_post_slug, 'Meera Iyer', 'meera@example.com',
         'The pitfall about grab() semantics saved me a debugging session. We had exactly this issue on a multi-agent PCIe testbench.',
         true, false, now() - interval '2 days'),
        (first_post_id, first_post_slug, 'Spam Bot', null,
         'Buy cheap products now!!! Click here for amazing deals!!!',
         false, true, now() - interval '1 day')
      ON CONFLICT (id) DO NOTHING;
    END IF;

    IF second_post_id IS NOT NULL THEN
      INSERT INTO public.blog_comments (post_id, post_slug, author_name, author_email, body, is_approved, is_flagged, created_at)
      VALUES
        (second_post_id, second_post_slug, 'Arjun Nair', 'arjun@example.com',
         'Really insightful article. The practical examples make it much easier to understand the concepts.',
         true, false, now() - interval '1 day'),
        (second_post_id, second_post_slug, 'Priya Sharma', null,
         'Waiting for moderation — great post, looking forward to more content like this.',
         false, false, now() - interval '5 hours')
      ON CONFLICT (id) DO NOTHING;
    END IF;
  END IF;
EXCEPTION
  WHEN OTHERS THEN
    RAISE NOTICE 'Blog comments seed data failed: %', SQLERRM;
END $$;
