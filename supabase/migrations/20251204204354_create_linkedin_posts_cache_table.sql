/*
  # Create LinkedIn Posts Cache Table

  1. New Tables
    - `linkedin_posts_cache`
      - `id` (uuid, primary key) - Unique identifier for each cached post
      - `post_id` (text, unique) - The original post ID from LinkedIn
      - `company_name` (text) - The company name (e.g., "AsterionDB")
      - `company_url` (text) - URL to the company page
      - `author_name` (text) - Display name of the post author
      - `author_title` (text) - Job title of the author
      - `author_profile_image` (text) - URL to the author's profile image
      - `text` (text) - The post content/text
      - `created_at` (timestamptz) - When the post was originally published
      - `like_count` (integer) - Number of likes/reactions
      - `comment_count` (integer) - Number of comments
      - `share_count` (integer) - Number of shares
      - `post_url` (text) - Full URL to the post
      - `media_urls` (jsonb) - Array of media URLs if any
      - `media_type` (text) - Type of media (image, video, document, etc.)
      - `cached_at` (timestamptz) - When this post was cached in our database
      - `is_visible` (boolean) - Flag to control visibility

  2. Security
    - Enable RLS on `linkedin_posts_cache` table
    - Add policy for public read access (posts are public content)
    - Add policy for authenticated users to manage posts

  3. Indexes
    - Index on `company_name` for fast filtering
    - Index on `created_at` for sorting by date
    - Index on `is_visible` for filtering active posts
*/

CREATE TABLE IF NOT EXISTS linkedin_posts_cache (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id text UNIQUE NOT NULL,
  company_name text NOT NULL,
  company_url text DEFAULT '',
  author_name text NOT NULL,
  author_title text DEFAULT '',
  author_profile_image text DEFAULT '',
  text text NOT NULL,
  created_at timestamptz NOT NULL,
  like_count integer DEFAULT 0,
  comment_count integer DEFAULT 0,
  share_count integer DEFAULT 0,
  post_url text NOT NULL,
  media_urls jsonb DEFAULT '[]'::jsonb,
  media_type text DEFAULT '',
  cached_at timestamptz DEFAULT now(),
  is_visible boolean DEFAULT true
);

ALTER TABLE linkedin_posts_cache ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view visible LinkedIn posts"
  ON linkedin_posts_cache
  FOR SELECT
  USING (is_visible = true);

CREATE POLICY "Authenticated users can insert LinkedIn posts"
  ON linkedin_posts_cache
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update LinkedIn posts"
  ON linkedin_posts_cache
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete LinkedIn posts"
  ON linkedin_posts_cache
  FOR DELETE
  TO authenticated
  USING (true);

CREATE INDEX IF NOT EXISTS idx_linkedin_posts_cache_company ON linkedin_posts_cache(company_name);
CREATE INDEX IF NOT EXISTS idx_linkedin_posts_cache_created ON linkedin_posts_cache(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_linkedin_posts_cache_visible ON linkedin_posts_cache(is_visible);