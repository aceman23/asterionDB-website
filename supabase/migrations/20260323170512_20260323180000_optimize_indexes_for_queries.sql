/*
  # Optimize Indexes for Query Patterns

  1. Drop Unused Indexes
    - Remove single-column DESC indexes that don't match actual query patterns
    - These were created but never used because queries also filter by other columns

  2. Create Composite Indexes
    - Match actual query patterns with multi-column indexes
    - Include filter columns (company_name, author_username, is_visible) plus sort column (created_at)
    - For small cache tables, indexes may still not be used (sequential scan is faster)
    - That's acceptable for cache tables with limited data

  3. Note on Index Usage
    - Cache tables (tweets_cache, linkedin_posts_cache) typically have < 100 rows
    - PostgreSQL may prefer sequential scans for small tables
    - Indexes become valuable as data grows or for specific query patterns
*/

-- =====================================================
-- DROP UNUSED SINGLE-COLUMN INDEXES
-- =====================================================

-- These were created but don't match the actual query patterns
-- Real queries filter by company_name/author_username AND is_visible, then sort
DROP INDEX IF EXISTS idx_blog_posts_published_date_desc;
DROP INDEX IF EXISTS idx_news_articles_published_date_desc;
DROP INDEX IF EXISTS idx_tweets_cache_created_at_desc;
DROP INDEX IF EXISTS idx_linkedin_posts_cache_created_at_desc;

-- =====================================================
-- CREATE COMPOSITE INDEXES FOR ACTUAL QUERY PATTERNS
-- =====================================================

-- Blog posts: filtered by status='published', ordered by published_date DESC
-- Query: WHERE status = 'published' ORDER BY published_date DESC
CREATE INDEX IF NOT EXISTS idx_blog_posts_status_published_date
  ON blog_posts(status, published_date DESC)
  WHERE status = 'published';

-- News articles: ordered by published_date DESC (no filters in query)
-- Query: ORDER BY published_date DESC
CREATE INDEX IF NOT EXISTS idx_news_articles_published_date_order
  ON news_articles(published_date DESC);

-- Twitter: filtered by author_username and is_visible, ordered by created_at DESC
-- Query: WHERE author_username = 'X' AND is_visible = true ORDER BY created_at DESC
CREATE INDEX IF NOT EXISTS idx_tweets_cache_author_visible_created
  ON tweets_cache(author_username, is_visible, created_at DESC);

-- LinkedIn: filtered by company_name and is_visible, ordered by created_at DESC
-- Query: WHERE company_name = 'X' AND is_visible = true ORDER BY created_at DESC
CREATE INDEX IF NOT EXISTS idx_linkedin_posts_cache_company_visible_created
  ON linkedin_posts_cache(company_name, is_visible, created_at DESC);

-- =====================================================
-- ANALYZE TABLES TO UPDATE STATISTICS
-- =====================================================

-- Update table statistics so query planner can make informed decisions
ANALYZE blog_posts;
ANALYZE news_articles;
ANALYZE tweets_cache;
ANALYZE linkedin_posts_cache;
