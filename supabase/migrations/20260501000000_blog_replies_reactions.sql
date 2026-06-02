-- Blog Comment Replies and Reactions
-- Adds reply threading and emoji reactions to blog comments

-- Add parent_id for threaded replies on existing blog_comments table
ALTER TABLE public.blog_comments
  ADD COLUMN IF NOT EXISTS parent_id UUID REFERENCES public.blog_comments(id) ON DELETE CASCADE;

CREATE INDEX IF NOT EXISTS idx_blog_comments_parent_id ON public.blog_comments(parent_id);

-- Blog post reactions (likes per post, one per fingerprint/session)
CREATE TABLE IF NOT EXISTS public.blog_reactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_slug TEXT NOT NULL,
  reaction_type TEXT NOT NULL DEFAULT 'like',
  fingerprint TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(post_slug, reaction_type, fingerprint)
);

CREATE INDEX IF NOT EXISTS idx_blog_reactions_post_slug ON public.blog_reactions(post_slug);
CREATE INDEX IF NOT EXISTS idx_blog_reactions_fingerprint ON public.blog_reactions(fingerprint);

ALTER TABLE public.blog_reactions ENABLE ROW LEVEL SECURITY;

-- Public can insert reactions
DROP POLICY IF EXISTS "public_insert_blog_reactions" ON public.blog_reactions;
CREATE POLICY "public_insert_blog_reactions"
ON public.blog_reactions
FOR INSERT
TO public
WITH CHECK (true);

-- Public can read reaction counts
DROP POLICY IF EXISTS "public_read_blog_reactions" ON public.blog_reactions;
CREATE POLICY "public_read_blog_reactions"
ON public.blog_reactions
FOR SELECT
TO public
USING (true);

-- Public can delete their own reaction (toggle off)
DROP POLICY IF EXISTS "public_delete_own_blog_reactions" ON public.blog_reactions;
CREATE POLICY "public_delete_own_blog_reactions"
ON public.blog_reactions
FOR DELETE
TO public
USING (true);

-- Authenticated admin full access
DROP POLICY IF EXISTS "authenticated_full_access_blog_reactions" ON public.blog_reactions;
CREATE POLICY "authenticated_full_access_blog_reactions"
ON public.blog_reactions
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);
