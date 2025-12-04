# LinkedIn Feed Setup Guide

This guide explains how to set up and populate the cached LinkedIn feed on your website.

## Overview

The LinkedIn feed is cached locally in your Supabase database to ensure reliable display and faster loading times. Posts are fetched from the LinkedIn API and stored in the `linkedin_posts_cache` table.

## Architecture

1. **Database Table**: `linkedin_posts_cache` stores post data
2. **Edge Function**: `fetch-linkedin-posts` retrieves posts from LinkedIn API and caches them
3. **Frontend Component**: `LinkedInFeed` displays cached posts

## Setup Instructions

### Step 1: Create a LinkedIn App

1. Go to the [LinkedIn Developers Portal](https://www.linkedin.com/developers/)
2. Click "Create App"
3. Fill in the required information:
   - App name: Your app name
   - LinkedIn Page: Select your company page (AsterionDB)
   - App logo and other details
4. After creating the app, go to the "Auth" tab

### Step 2: Configure App Permissions

1. In the "Auth" tab, add the following OAuth scopes:
   - `r_organization_social` - Read organization posts
   - `w_organization_social` - Write organization posts (if needed)
2. Add authorized redirect URLs for your application

### Step 3: Get Access Token

LinkedIn uses OAuth 2.0 authentication. You have two options:

#### Option A: Use 3-Legged OAuth (Recommended)
1. Implement the OAuth flow in your application
2. Get user authorization
3. Exchange authorization code for access token

#### Option B: Use Access Token from LinkedIn Developer Tools
1. Go to your app's "Auth" tab
2. Use the "Token Generator" section
3. Generate an access token (note: these tokens expire)

### Step 4: Configure Environment Variable

Add your LinkedIn Access Token as a secret in your Supabase project:

1. Go to your Supabase project dashboard
2. Navigate to **Settings** > **Edge Functions** > **Secrets**
3. Add a new secret:
   - Name: `LINKEDIN_ACCESS_TOKEN`
   - Value: Your LinkedIn Access Token

### Step 5: Get Your Company ID

You need your LinkedIn company/organization ID:

1. Go to your company page: https://www.linkedin.com/company/asterion-db
2. View the page source or inspect the URL
3. Look for the organization ID (numeric value)
4. Update the edge function call in AdminDashboard.tsx if needed (currently set to 95262774)

### Step 6: Fetch and Cache Posts

To populate the cache with posts, you need to call the edge function:

#### Using Admin Dashboard

1. Go to Admin Dashboard > LinkedIn Feed tab
2. Click "Fetch Latest Posts" button
3. Posts will be cached in your database

#### Using API Call

You can call the edge function directly:

```bash
curl -X GET "https://your-project-id.supabase.co/functions/v1/fetch-linkedin-posts?company_id=95262774&max_results=10" \
  -H "Authorization: Bearer YOUR_SUPABASE_ANON_KEY"
```

Replace:
- `your-project-id` with your actual Supabase project ID
- `YOUR_SUPABASE_ANON_KEY` with your Supabase anon key
- `company_id` with your LinkedIn organization ID
- `max_results` controls how many posts to fetch

## Display Configuration

### Homepage
- Shows the 4 most recent LinkedIn posts
- Located in the right sidebar of the news section
- Displays engagement metrics (likes, comments, shares)

### News Page
- Shows the 5 most recent X/Twitter posts in a dedicated section
- Twitter feed was moved from homepage to news page

## How It Works

1. The edge function connects to LinkedIn API v2
2. Fetches the latest posts from the specified organization
3. Stores or updates posts in the `linkedin_posts_cache` table
4. The frontend component reads from the cache and displays the posts
5. Posts are displayed with engagement metrics and media

## Troubleshooting

### No posts showing up?

1. Check that you've added the `LINKEDIN_ACCESS_TOKEN` environment variable
2. Verify the edge function has been called at least once
3. Check the browser console for any errors
4. Verify posts exist in the database:

```sql
SELECT * FROM linkedin_posts_cache WHERE company_name = 'AsterionDB';
```

### API Errors?

- Verify your LinkedIn Access Token is valid and not expired
- Check you have the correct OAuth scopes enabled
- Ensure the organization ID is correct
- Check LinkedIn API rate limits

### Posts not updating?

- Call the edge function again to refresh the cache
- The function uses upsert, so it will update existing posts with new data
- LinkedIn access tokens expire regularly - you may need to refresh them

## Database Structure

The `linkedin_posts_cache` table contains:

- `post_id`: Unique identifier from LinkedIn
- `company_name`: Company name (e.g., "AsterionDB")
- `company_url`: LinkedIn company page URL
- `author_name`: Display name of the post author
- `author_title`: Job title of the author
- `author_profile_image`: Profile picture URL
- `text`: Post content
- `created_at`: When the post was published
- `like_count`, `comment_count`, `share_count`: Engagement metrics
- `post_url`: Direct link to the post
- `media_urls`: Array of image/video URLs
- `media_type`: Type of media
- `is_visible`: Control post visibility

## Important Notes

- LinkedIn API has stricter requirements than Twitter API
- Access tokens typically expire after 60 days
- You need proper app permissions for organization posts
- Rate limits apply - be mindful of how often you fetch posts
- Consider implementing token refresh logic for production use

## Manual Data Entry (Alternative)

If you prefer not to use the LinkedIn API, you can manually insert posts:

```sql
INSERT INTO linkedin_posts_cache (
  post_id,
  company_name,
  company_url,
  author_name,
  text,
  created_at,
  post_url
) VALUES (
  'manual_001',
  'AsterionDB',
  'https://www.linkedin.com/company/asterion-db',
  'AsterionDB Team',
  'Your post text here',
  now(),
  'https://www.linkedin.com/feed/update/urn:li:share:123456'
);
```

## Production Considerations

For production use, consider:

1. Implementing automatic token refresh
2. Setting up a scheduled function to fetch posts daily
3. Adding error logging and monitoring
4. Implementing rate limit handling
5. Using a more robust OAuth flow
