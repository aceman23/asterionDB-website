# Twitter Feed Setup Guide

This guide explains how to set up and populate the cached Twitter feed on your website.

## Overview

The Twitter feed is cached locally in your Supabase database to ensure reliable display and faster loading times. Tweets are fetched from the X/Twitter API and stored in the `tweets_cache` table.

## Architecture

1. **Database Table**: `tweets_cache` stores tweet data
2. **Edge Function**: `fetch-tweets` retrieves tweets from X API and caches them
3. **Frontend Component**: `TwitterFeed` displays cached tweets

## Setup Instructions

### Step 1: Get Twitter API Credentials

1. Go to the [Twitter Developer Portal](https://developer.twitter.com/en/portal/dashboard)
2. Create a new app or use an existing one
3. Navigate to your app's "Keys and tokens" section
4. Generate a **Bearer Token** (you'll need this)

### Step 2: Configure Environment Variable

You need to add your Twitter API Bearer Token as a secret in your Supabase project:

1. Go to your Supabase project dashboard
2. Navigate to **Settings** > **Edge Functions** > **Secrets**
3. Add a new secret:
   - Name: `TWITTER_BEARER_TOKEN`
   - Value: Your Twitter API Bearer Token

### Step 3: Fetch and Cache Tweets

To populate the cache with tweets, you need to call the edge function:

#### Option A: Using Admin Dashboard

If you have access to the Admin Dashboard, you can trigger the fetch from there.

#### Option B: Using API Call

You can call the edge function directly using a tool like curl or Postman:

```bash
curl -X GET "https://your-project-id.supabase.co/functions/v1/fetch-tweets?username=dbAsterion&max_results=10" \\
  -H "Authorization: Bearer YOUR_SUPABASE_ANON_KEY"
```

Replace:
- `your-project-id` with your actual Supabase project ID
- `YOUR_SUPABASE_ANON_KEY` with your Supabase anon key
- `username` can be changed to fetch from different accounts
- `max_results` controls how many tweets to fetch (max 100)

#### Option C: Create a Simple Admin Tool

You can add a button in your admin dashboard to trigger the fetch:

```typescript
const handleFetchTweets = async () => {
  const response = await fetch(
    `${supabaseUrl}/functions/v1/fetch-tweets?username=dbAsterion&max_results=10`,
    {
      headers: {
        'Authorization': `Bearer ${supabaseAnonKey}`,
      },
    }
  );

  const result = await response.json();
  console.log(result);
};
```

### Step 4: Set Up Automatic Updates (Optional)

To keep your feed fresh, you can:

1. **Use a Cron Job**: Set up a cron job to call the edge function periodically
2. **Use Supabase Scheduled Functions**: Configure a scheduled function to run daily
3. **Manual Updates**: Trigger the fetch manually when needed

## How It Works

1. The edge function connects to Twitter API v2
2. Fetches the latest tweets from the specified username
3. Stores or updates tweets in the `tweets_cache` table
4. The frontend component reads from the cache and displays the tweets
5. Tweets are displayed with engagement metrics (likes, retweets, replies)

## Troubleshooting

### No tweets showing up?

1. Check that you've added the `TWITTER_BEARER_TOKEN` environment variable
2. Verify the edge function has been called at least once
3. Check the browser console for any errors
4. Verify tweets exist in the database:

```sql
SELECT * FROM tweets_cache WHERE author_username = 'dbAsterion';
```

### API Errors?

- Verify your Twitter Bearer Token is valid
- Check you haven't exceeded Twitter API rate limits
- Ensure the username exists and has public tweets

### Tweets not updating?

- Call the edge function again to refresh the cache
- The function uses upsert, so it will update existing tweets with new data

## Database Structure

The `tweets_cache` table contains:

- `tweet_id`: Unique identifier from Twitter
- `author_username`: Twitter handle (e.g., "dbAsterion")
- `author_name`: Display name
- `author_profile_image`: Profile picture URL
- `text`: Tweet content
- `created_at`: When the tweet was posted
- `like_count`, `retweet_count`, `reply_count`: Engagement metrics
- `tweet_url`: Direct link to the tweet
- `media_urls`: Array of image/video URLs
- `is_visible`: Control tweet visibility

## Manual Data Entry (Alternative)

If you prefer not to use the Twitter API, you can manually insert tweets:

```sql
INSERT INTO tweets_cache (
  tweet_id,
  author_username,
  author_name,
  text,
  created_at,
  tweet_url
) VALUES (
  'manual_001',
  'dbAsterion',
  'AsterionDB',
  'Your tweet text here',
  now(),
  'https://twitter.com/dbAsterion/status/123456'
);
```
