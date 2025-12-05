/*
  # Add source field to news articles

  1. Changes
    - Add `source` column to `news_articles` table to track the origin of each article
    - Source will store values like 'Google News', 'TechCrunch', 'CIO Bulletin', etc.

  2. Notes
    - Uses TEXT type with a default value of 'AsterionDB' for existing articles
    - This allows better organization and filtering of articles by their source
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'news_articles' AND column_name = 'source'
  ) THEN
    ALTER TABLE news_articles ADD COLUMN source TEXT DEFAULT 'AsterionDB';
  END IF;
END $$;