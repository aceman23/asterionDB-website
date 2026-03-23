/*
  # Fix Critical Security Issues

  1. RLS Policy Always True Issues
    - Replace overly permissive policies that use `true` conditions
    - Restrict write access to admin users only
    - Keep read access public for published content

  2. Auth RLS Performance Issues
    - Ensure all auth function calls use (select auth.jwt())
    - Prevents re-evaluation for each row

  3. Unused Indexes
    - Drop indexes that are not being used by queries
    - Improves write performance and reduces storage

  4. Auth DB Connection Strategy
    - Note: This must be changed in Supabase Dashboard
    - Go to Settings > Database > Connection Pooling
    - Set Auth connection pool to percentage-based (recommended: 10%)

  5. Extension Schema
    - Note: pg_net must remain in public schema for Supabase compatibility
*/

-- =====================================================
-- 1. FIX RLS POLICIES - RESTRICT TO ADMIN USERS ONLY
-- =====================================================

-- Helper function to check if user is admin
CREATE OR REPLACE FUNCTION is_admin()
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM admin_users
    WHERE email = (SELECT auth.jwt()->>'email')
  );
END;
$$;

COMMENT ON FUNCTION is_admin IS 'Check if current user is an admin';

-- =====================================================
-- FIX BLOG_POSTS POLICIES
-- =====================================================

-- Drop overly permissive policies
DROP POLICY IF EXISTS "Authenticated users can insert blog posts" ON blog_posts;
DROP POLICY IF EXISTS "Authenticated users can update blog posts" ON blog_posts;
DROP POLICY IF EXISTS "Authenticated users can delete blog posts" ON blog_posts;

-- Create restrictive policies that check admin status
CREATE POLICY "Admin users can insert blog posts"
  ON blog_posts
  FOR INSERT
  TO authenticated
  WITH CHECK (is_admin());

CREATE POLICY "Admin users can update blog posts"
  ON blog_posts
  FOR UPDATE
  TO authenticated
  USING (is_admin())
  WITH CHECK (is_admin());

CREATE POLICY "Admin users can delete blog posts"
  ON blog_posts
  FOR DELETE
  TO authenticated
  USING (is_admin());

-- =====================================================
-- FIX NEWS_ARTICLES POLICIES
-- =====================================================

-- Drop overly permissive policies
DROP POLICY IF EXISTS "Authenticated users can create news articles" ON news_articles;
DROP POLICY IF EXISTS "Authenticated users can update news articles" ON news_articles;
DROP POLICY IF EXISTS "Authenticated users can delete news articles" ON news_articles;

-- Create restrictive policies that check admin status
CREATE POLICY "Admin users can insert news articles"
  ON news_articles
  FOR INSERT
  TO authenticated
  WITH CHECK (is_admin());

CREATE POLICY "Admin users can update news articles"
  ON news_articles
  FOR UPDATE
  TO authenticated
  USING (is_admin())
  WITH CHECK (is_admin());

CREATE POLICY "Admin users can delete news articles"
  ON news_articles
  FOR DELETE
  TO authenticated
  USING (is_admin());

-- =====================================================
-- FIX TWEETS_CACHE POLICIES
-- =====================================================

-- Drop overly permissive policies
DROP POLICY IF EXISTS "Authenticated users can insert tweets" ON tweets_cache;
DROP POLICY IF EXISTS "Authenticated users can update tweets" ON tweets_cache;
DROP POLICY IF EXISTS "Authenticated users can delete tweets" ON tweets_cache;

-- Create restrictive policies that check admin status
CREATE POLICY "Admin users can insert tweets"
  ON tweets_cache
  FOR INSERT
  TO authenticated
  WITH CHECK (is_admin());

CREATE POLICY "Admin users can update tweets"
  ON tweets_cache
  FOR UPDATE
  TO authenticated
  USING (is_admin())
  WITH CHECK (is_admin());

CREATE POLICY "Admin users can delete tweets"
  ON tweets_cache
  FOR DELETE
  TO authenticated
  USING (is_admin());

-- =====================================================
-- FIX LINKEDIN_POSTS_CACHE POLICIES
-- =====================================================

-- Drop overly permissive policies
DROP POLICY IF EXISTS "Authenticated users can insert LinkedIn posts" ON linkedin_posts_cache;
DROP POLICY IF EXISTS "Authenticated users can update LinkedIn posts" ON linkedin_posts_cache;
DROP POLICY IF EXISTS "Authenticated users can delete LinkedIn posts" ON linkedin_posts_cache;

-- Create restrictive policies that check admin status
CREATE POLICY "Admin users can insert LinkedIn posts"
  ON linkedin_posts_cache
  FOR INSERT
  TO authenticated
  WITH CHECK (is_admin());

CREATE POLICY "Admin users can update LinkedIn posts"
  ON linkedin_posts_cache
  FOR UPDATE
  TO authenticated
  USING (is_admin())
  WITH CHECK (is_admin());

CREATE POLICY "Admin users can delete LinkedIn posts"
  ON linkedin_posts_cache
  FOR DELETE
  TO authenticated
  USING (is_admin());

-- =====================================================
-- 2. FIX AUTH RLS PERFORMANCE ISSUES
-- =====================================================

-- Already using (SELECT auth.jwt()) in is_admin() function
-- Update admin_users policies to use is_admin() for consistency

DROP POLICY IF EXISTS "Admins can add new admins" ON admin_users;
DROP POLICY IF EXISTS "Admins can delete admins" ON admin_users;
DROP POLICY IF EXISTS "Admins can update admin users" ON admin_users;

CREATE POLICY "Admin users can insert admins"
  ON admin_users
  FOR INSERT
  TO authenticated
  WITH CHECK (is_admin());

CREATE POLICY "Admin users can update admins"
  ON admin_users
  FOR UPDATE
  TO authenticated
  USING (is_admin())
  WITH CHECK (is_admin());

CREATE POLICY "Admin users can delete admins"
  ON admin_users
  FOR DELETE
  TO authenticated
  USING (is_admin());

-- =====================================================
-- 3. DROP UNUSED INDEXES
-- =====================================================

-- Drop unused indexes to improve write performance
DROP INDEX IF EXISTS idx_news_articles_published_date;
DROP INDEX IF EXISTS idx_tweets_cache_author;
DROP INDEX IF EXISTS idx_linkedin_posts_cache_company;
DROP INDEX IF EXISTS idx_blog_posts_status;

-- =====================================================
-- 4. CREATE OPTIMIZED INDEXES FOR ACTUAL QUERIES
-- =====================================================

-- Index for blog posts ordered by published_date (used in BlogPage)
CREATE INDEX IF NOT EXISTS idx_blog_posts_published_date_desc
  ON blog_posts(published_date DESC NULLS LAST)
  WHERE status = 'published';

-- Index for news articles ordered by published_date (used in NewsPage)
CREATE INDEX IF NOT EXISTS idx_news_articles_published_date_desc
  ON news_articles(published_date DESC);

-- Index for tweets ordered by created_at (used in TwitterFeed)
CREATE INDEX IF NOT EXISTS idx_tweets_cache_created_at_desc
  ON tweets_cache(created_at DESC);

-- Index for LinkedIn posts ordered by created_at (used in LinkedInFeed)
CREATE INDEX IF NOT EXISTS idx_linkedin_posts_cache_created_at_desc
  ON linkedin_posts_cache(created_at DESC);
