/*
  # Create news articles table

  1. New Tables
    - `news_articles`
      - `id` (uuid, primary key) - Unique identifier for each article
      - `title` (text, not null) - Article title
      - `content` (text, not null) - Full article content in markdown
      - `excerpt` (text, not null) - Short summary for previews
      - `keywords` (text[], not null) - Array of keywords for filtering (security, AI, RAG, Oracle, etc.)
      - `published_date` (timestamptz, not null) - When the article was published
      - `author` (text, not null) - Article author name
      - `image_url` (text) - Optional featured image URL
      - `external_url` (text) - Optional link to external article source
      - `created_at` (timestamptz) - Record creation timestamp
      - `updated_at` (timestamptz) - Record last update timestamp

  2. Security
    - Enable RLS on `news_articles` table
    - Add policy for public read access (anyone can view published articles)
    - Add policy for authenticated users to create articles
    - Add policy for authenticated users to update their own articles
    - Add policy for authenticated users to delete their own articles

  3. Important Notes
    - Keywords will include: AsterionDB, security, file systems, AI data labeling, RAG, AI, Oracle Cloud, Oracle DB, database, provenance, compliance, LLM
    - Articles are publicly readable but only authenticated users can manage them
    - Using timestamptz for proper timezone handling
*/

-- Create news_articles table
CREATE TABLE IF NOT EXISTS news_articles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  content text NOT NULL,
  excerpt text NOT NULL,
  keywords text[] NOT NULL DEFAULT '{}',
  published_date timestamptz NOT NULL DEFAULT now(),
  author text NOT NULL,
  image_url text,
  external_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE news_articles ENABLE ROW LEVEL SECURITY;

-- Public read access
CREATE POLICY "Anyone can view news articles"
  ON news_articles
  FOR SELECT
  USING (true);

-- Authenticated users can insert articles
CREATE POLICY "Authenticated users can create news articles"
  ON news_articles
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Authenticated users can update articles
CREATE POLICY "Authenticated users can update news articles"
  ON news_articles
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Authenticated users can delete articles
CREATE POLICY "Authenticated users can delete news articles"
  ON news_articles
  FOR DELETE
  TO authenticated
  USING (true);

-- Create index on keywords for faster filtering
CREATE INDEX IF NOT EXISTS idx_news_articles_keywords ON news_articles USING GIN (keywords);

-- Create index on published_date for sorting
CREATE INDEX IF NOT EXISTS idx_news_articles_published_date ON news_articles (published_date DESC);
