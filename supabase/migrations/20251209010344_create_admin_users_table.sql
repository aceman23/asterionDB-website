/*
  # Create admin users table

  1. New Tables
    - `admin_users`
      - `id` (uuid, primary key) - Unique identifier for the admin record
      - `email` (text, unique, not null) - Email address of the admin user
      - `created_at` (timestamptz) - When this admin was added
      - `created_by` (text) - Email of the admin who added this user
  
  2. Security
    - Enable RLS on `admin_users` table
    - Add policy for authenticated users to read admin list (to check if they're admin)
    - Add policy for existing admins to insert new admins
    - Add policy for existing admins to delete admins
  
  3. Initial Data
    - No initial admin users are created
    - The first admin must be manually added via SQL or API
*/

-- Create admin_users table
CREATE TABLE IF NOT EXISTS admin_users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now(),
  created_by text DEFAULT ''
);

-- Enable RLS
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone authenticated can read the admin list (to check if they're an admin)
CREATE POLICY "Authenticated users can read admin list"
  ON admin_users
  FOR SELECT
  TO authenticated
  USING (true);

-- Policy: Only existing admins can add new admins
CREATE POLICY "Admins can add new admins"
  ON admin_users
  FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE email = auth.jwt()->>'email'
    )
  );

-- Policy: Only existing admins can delete admins
CREATE POLICY "Admins can delete admins"
  ON admin_users
  FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE email = auth.jwt()->>'email'
    )
  );

-- Create index on email for faster lookups
CREATE INDEX IF NOT EXISTS idx_admin_users_email ON admin_users(email);