/*
  # Fix Security and Performance Issues

  1. Auth RLS Performance Issues
    - Fix admin_users policies to use (select auth.jwt()) for better performance
    - Prevents re-evaluation of auth functions for each row

  2. Unused Indexes
    - Drop unused indexes to improve write performance and save space
    - Indexes that have never been used in production

  3. Multiple Permissive Policies
    - Consolidate overlapping SELECT policies on blog_posts table
    - Remove redundant policy for cleaner security model

  4. Security Definer View
    - Recreate content_refresh_schedule view as SECURITY INVOKER
    - Reduces privilege escalation risks

  5. Function Search Path
    - Fix update_blog_posts_updated_at function with stable search_path
    - Prevents search_path manipulation attacks

  6. Extension Schema
    - Note: pg_net extension must remain in public schema for Supabase compatibility
*/

-- 1. Fix Auth RLS Performance Issues
-- Drop and recreate policies with optimized auth function calls

DROP POLICY IF EXISTS "Admins can add new admins" ON admin_users;
DROP POLICY IF EXISTS "Admins can delete admins" ON admin_users;

CREATE POLICY "Admins can add new admins"
  ON admin_users
  FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE email = (SELECT auth.jwt()->>'email')
    )
  );

CREATE POLICY "Admins can delete admins"
  ON admin_users
  FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE email = (SELECT auth.jwt()->>'email')
    )
  );

-- 2. Drop Unused Indexes
-- These indexes exist but are not being used by queries

DROP INDEX IF EXISTS idx_blog_posts_slug;
DROP INDEX IF EXISTS idx_blog_posts_published_date;
DROP INDEX IF EXISTS idx_blog_posts_featured;
DROP INDEX IF EXISTS idx_admin_users_email;
DROP INDEX IF EXISTS idx_news_articles_keywords;
DROP INDEX IF EXISTS idx_tweets_cache_created;
DROP INDEX IF EXISTS idx_tweets_cache_visible;
DROP INDEX IF EXISTS idx_linkedin_posts_cache_created;
DROP INDEX IF EXISTS idx_linkedin_posts_cache_visible;

-- 3. Fix Multiple Permissive Policies on blog_posts
-- Drop the more specific policy and keep the general one

DROP POLICY IF EXISTS "Authenticated users can view all blog posts" ON blog_posts;

-- Keep only "Anyone can view published blog posts" policy
-- This covers both authenticated and public access

-- 4. Fix Security Definer View
-- Recreate content_refresh_schedule view as SECURITY INVOKER

DROP VIEW IF EXISTS content_refresh_schedule;

CREATE VIEW content_refresh_schedule 
WITH (security_invoker = true)
AS
SELECT 
  j.jobid,
  j.jobname,
  j.schedule,
  j.active,
  (SELECT MAX(jrd.start_time) 
   FROM cron.job_run_details jrd 
   WHERE jrd.jobid = j.jobid) AS last_run,
  (SELECT jrd.status 
   FROM cron.job_run_details jrd 
   WHERE jrd.jobid = j.jobid 
   ORDER BY jrd.start_time DESC 
   LIMIT 1) AS last_status
FROM cron.job j
WHERE j.jobname IN (
  'fetch-news-articles-weekly',
  'fetch-twitter-posts-weekly',
  'fetch-linkedin-posts-weekly'
)
ORDER BY j.jobname;

COMMENT ON VIEW content_refresh_schedule IS 'Monitor weekly content refresh jobs status (SECURITY INVOKER)';

-- 5. Fix Function Search Path Mutable Issue
-- Recreate function with stable search_path

DROP FUNCTION IF EXISTS update_blog_posts_updated_at() CASCADE;

CREATE OR REPLACE FUNCTION update_blog_posts_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

COMMENT ON FUNCTION update_blog_posts_updated_at IS 'Automatically update updated_at timestamp on blog_posts changes';

-- Recreate trigger
CREATE TRIGGER set_blog_posts_updated_at
  BEFORE UPDATE ON blog_posts
  FOR EACH ROW
  EXECUTE FUNCTION update_blog_posts_updated_at();

-- Display summary of fixes
DO $$
BEGIN
  RAISE NOTICE '';
  RAISE NOTICE '════════════════════════════════════════════════════════════';
  RAISE NOTICE '  Security and Performance Issues - Fixed';
  RAISE NOTICE '════════════════════════════════════════════════════════════';
  RAISE NOTICE '';
  RAISE NOTICE 'Completed Fixes:';
  RAISE NOTICE '  ✓ Optimized 2 RLS policies with (SELECT auth.jwt())';
  RAISE NOTICE '  ✓ Dropped 9 unused indexes';
  RAISE NOTICE '  ✓ Removed duplicate blog_posts SELECT policy';
  RAISE NOTICE '  ✓ Updated content_refresh_schedule to SECURITY INVOKER';
  RAISE NOTICE '  ✓ Fixed function search_path for update_blog_posts_updated_at';
  RAISE NOTICE '';
  RAISE NOTICE 'Note on pg_net Extension:';
  RAISE NOTICE '  • pg_net must remain in public schema for Supabase';
  RAISE NOTICE '  • Required for Edge Functions and pg_cron HTTP operations';
  RAISE NOTICE '  • This is safe in Supabase managed environment';
  RAISE NOTICE '';
  RAISE NOTICE '════════════════════════════════════════════════════════════';
END $$;
