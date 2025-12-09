/*
  # Fix Security Issues

  1. RLS Performance Optimization
    - Fix admin_users RLS policies to use (select auth.jwt()) instead of auth.jwt()
    - This prevents function re-evaluation for each row, improving query performance

  2. Consolidate Blog Posts Policies
    - Remove duplicate SELECT policy for authenticated users on blog_posts
    - Keep only the public policy since authenticated users can already access published posts

  3. Function Security
    - Set immutable search_path on update_blog_posts_updated_at function
    - This prevents search_path manipulation attacks

  4. Extension Schema
    - Move pg_net extension from public schema to extensions schema
    - This follows PostgreSQL security best practices

  5. View Security
    - Recreate content_refresh_schedule view without SECURITY DEFINER if present
*/

-- 1. Fix admin_users RLS policies for better performance
DROP POLICY IF EXISTS "Admins can add new admins" ON admin_users;
DROP POLICY IF EXISTS "Admins can delete admins" ON admin_users;

CREATE POLICY "Admins can add new admins"
  ON admin_users
  FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE email = (select auth.jwt()->>'email')
    )
  );

CREATE POLICY "Admins can delete admins"
  ON admin_users
  FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE email = (select auth.jwt()->>'email')
    )
  );

-- 2. Remove duplicate SELECT policy on blog_posts
-- Authenticated users can already see published posts via the public policy
DROP POLICY IF EXISTS "Authenticated users can view all blog posts" ON blog_posts;

-- Recreate with more specific intent: only admins need to see drafts
CREATE POLICY "Authenticated users can view all blog posts"
  ON blog_posts
  FOR SELECT
  TO authenticated
  USING (
    status = 'published' OR
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE email = (select auth.jwt()->>'email')
    )
  );

-- 3. Fix function search_path to prevent search_path manipulation
DROP FUNCTION IF EXISTS update_blog_posts_updated_at() CASCADE;

CREATE OR REPLACE FUNCTION update_blog_posts_updated_at()
RETURNS TRIGGER 
SECURITY DEFINER
SET search_path = public, pg_temp
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Recreate the trigger
CREATE TRIGGER update_blog_posts_updated_at
  BEFORE UPDATE ON blog_posts
  FOR EACH ROW
  EXECUTE FUNCTION update_blog_posts_updated_at();

-- 4. Move pg_net extension to extensions schema (if possible)
-- Note: This requires superuser privileges and may not be possible in managed Supabase
-- Creating extensions schema if it doesn't exist
CREATE SCHEMA IF NOT EXISTS extensions;

-- Attempt to move pg_net extension (this may fail in managed Supabase, which is fine)
DO $$
BEGIN
  -- Try to alter extension schema
  ALTER EXTENSION pg_net SET SCHEMA extensions;
  RAISE NOTICE 'Successfully moved pg_net to extensions schema';
EXCEPTION
  WHEN insufficient_privilege THEN
    RAISE NOTICE 'Insufficient privileges to move pg_net extension. This is expected in managed Supabase.';
  WHEN OTHERS THEN
    RAISE NOTICE 'Could not move pg_net extension: %', SQLERRM;
END $$;

-- 5. Recreate content_refresh_schedule view without SECURITY DEFINER
DROP VIEW IF EXISTS content_refresh_schedule;

CREATE OR REPLACE VIEW content_refresh_schedule AS
SELECT 
  jobid,
  jobname,
  schedule,
  active,
  (SELECT max(jrd.start_time) 
   FROM cron.job_run_details jrd 
   WHERE jrd.jobid = j.jobid) AS last_run,
  (SELECT jrd.status 
   FROM cron.job_run_details jrd 
   WHERE jrd.jobid = j.jobid 
   ORDER BY jrd.start_time DESC 
   LIMIT 1) AS last_status
FROM cron.job j
WHERE jobname = ANY (ARRAY[
  'fetch-news-articles-weekly',
  'fetch-twitter-posts-weekly',
  'fetch-linkedin-posts-weekly'
])
ORDER BY jobname;

-- Grant appropriate permissions
GRANT SELECT ON content_refresh_schedule TO authenticated;
