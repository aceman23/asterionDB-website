# Admin User Setup

This guide explains how to set up and manage admin users for your application's admin dashboard.

## Overview

The admin dashboard now includes role-based access control. Only users listed in the `admin_users` table can access the admin panel.

## Adding the First Admin User

Since the RLS policies require an existing admin to add new admins, you need to add the first admin manually using one of these methods:

### Method 1: Using Supabase SQL Editor (Recommended)

1. Open your Supabase project dashboard
2. Navigate to the SQL Editor
3. Run the following SQL command (replace with your email):

```sql
INSERT INTO admin_users (email, created_by)
VALUES ('your-email@example.com', 'system');
```

### Method 2: Using the Supabase CLI

If you have the Supabase CLI installed locally:

```bash
supabase db execute "INSERT INTO admin_users (email, created_by) VALUES ('your-email@example.com', 'system');"
```

### Method 3: Temporarily Disable RLS (Not Recommended)

If needed for initial setup only:

1. Disable RLS on the admin_users table
2. Add your admin user via the application
3. Re-enable RLS immediately

```sql
-- Disable RLS (temporary)
ALTER TABLE admin_users DISABLE ROW LEVEL SECURITY;

-- Add your admin user through the app UI

-- Re-enable RLS (important!)
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
```

## Managing Admin Users

Once you have access to the admin dashboard:

1. Log in to your account
2. Navigate to `/admin`
3. Click on the "Admin Users" tab
4. Use the "Add New Admin User" form to add additional admins
5. Remove admins using the "Remove" button (you cannot remove yourself)

## Features

- **Email Validation**: Only valid email addresses can be added
- **Duplicate Prevention**: Cannot add the same email twice
- **Self-Protection**: Admins cannot remove themselves
- **Audit Trail**: Track who added each admin and when
- **Immediate Access**: Changes take effect immediately

## Security Notes

- Admin users have full access to:
  - Create, edit, and delete blog posts
  - Create, edit, and delete news articles
  - Manage Twitter and LinkedIn feed caches
  - Add and remove other admin users
  - View analytics

- Users must have an existing account (via sign up) before being added as admins
- The RLS policies ensure only authenticated admins can modify the admin list
- Always keep at least one admin in the system

## Database Schema

The `admin_users` table structure:

```sql
CREATE TABLE admin_users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now(),
  created_by text DEFAULT ''
);
```

## Troubleshooting

### "Access Denied" after login
- Ensure your email is in the `admin_users` table
- Check that the email matches exactly (case-sensitive)
- Verify RLS policies are enabled and correct

### Cannot add new admins
- Ensure you're logged in as an existing admin
- Check the RLS policies are properly configured
- Verify your authentication token is valid

### Lost all admin access
- Use the Supabase SQL Editor to manually add an admin user
- Follow the "Adding the First Admin User" instructions above
