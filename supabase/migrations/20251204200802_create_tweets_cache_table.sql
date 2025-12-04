/*
  # Create Tweets Cache Table

  1. New Tables
    - `tweets_cache`
      - `id` (uuid, primary key) - Unique identifier for each cached tweet
      - `tweet_id` (text, unique) - The original tweet ID from X/Twitter
      - `author_username` (text) - The username of the tweet author (e.g., "dbAsterion")
      - `author_name` (text) - Display name of the author
      - `author_profile_image` (text) - URL to the author's profile image
      - `text` (text) - The tweet content/text
      - `created_at` (timestamptz) - When the tweet was originally posted
      - `like_count` (integer) - Number of likes
      - `retweet_count` (integer) - Number of retweets
      - `reply_count` (integer) - Number of replies
      - `tweet_url` (text) - Full URL to the tweet
      - `media_urls` (jsonb) - Array of media URLs if any
      - `cached_at` (timestamptz) - When this tweet was cached in our database
      - `is_visible` (boolean) - Flag to control visibility

  2. Security
    - Enable RLS on `tweets_cache` table
    - Add policy for public read access (tweets are public content)
    - Add policy for authenticated users to manage tweets

  3. Indexes
    - Index on `author_username` for fast filtering
    - Index on `created_at` for sorting by date
    - Index on `is_visible` for filtering active tweets
*/

CREATE TABLE IF NOT EXISTS tweets_cache (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tweet_id text UNIQUE NOT NULL,
  author_username text NOT NULL,
  author_name text NOT NULL,
  author_profile_image text DEFAULT '',
  text text NOT NULL,
  created_at timestamptz NOT NULL,
  like_count integer DEFAULT 0,
  retweet_count integer DEFAULT 0,
  reply_count integer DEFAULT 0,
  tweet_url text NOT NULL,
  media_urls jsonb DEFAULT '[]'::jsonb,
  cached_at timestamptz DEFAULT now(),
  is_visible boolean DEFAULT true
);

ALTER TABLE tweets_cache ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view visible tweets"
  ON tweets_cache
  FOR SELECT
  USING (is_visible = true);

CREATE POLICY "Authenticated users can insert tweets"
  ON tweets_cache
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update tweets"
  ON tweets_cache
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete tweets"
  ON tweets_cache
  FOR DELETE
  TO authenticated
  USING (true);

CREATE INDEX IF NOT EXISTS idx_tweets_cache_author ON tweets_cache(author_username);
CREATE INDEX IF NOT EXISTS idx_tweets_cache_created ON tweets_cache(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_tweets_cache_visible ON tweets_cache(is_visible);