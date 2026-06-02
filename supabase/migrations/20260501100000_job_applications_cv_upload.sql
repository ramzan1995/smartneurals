-- ============================================================
-- Add CV upload support to job_applications
-- ============================================================

-- 1. Add cv_url column to job_applications
ALTER TABLE public.job_applications
ADD COLUMN IF NOT EXISTS cv_url TEXT NOT NULL DEFAULT '';

-- 2. Create storage bucket for CVs
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'cv-uploads',
  'cv-uploads',
  false,
  10485760,
  ARRAY['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
)
ON CONFLICT (id) DO NOTHING;

-- 3. Storage RLS policies
-- Allow public (anonymous) to upload CVs
DROP POLICY IF EXISTS "public_upload_cv" ON storage.objects;
CREATE POLICY "public_upload_cv"
  ON storage.objects FOR INSERT
  TO public
  WITH CHECK (bucket_id = 'cv-uploads');

-- Allow authenticated (admin) to read CVs
DROP POLICY IF EXISTS "authenticated_read_cv" ON storage.objects;
CREATE POLICY "authenticated_read_cv"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (bucket_id = 'cv-uploads');

-- Allow authenticated (admin) to delete CVs
DROP POLICY IF EXISTS "authenticated_delete_cv" ON storage.objects;
CREATE POLICY "authenticated_delete_cv"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'cv-uploads');
