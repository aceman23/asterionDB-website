# LinkedIn Auto-Refresh Setup

Your LinkedIn posts will now automatically refresh **every Monday at 9 AM UTC**.

## How It Works

1. **Mock Data (Default)**: Without any setup, the system shows sample posts automatically
2. **Real LinkedIn Data**: To show actual posts from your LinkedIn company page, follow the steps below

## Get Real LinkedIn Posts (Optional but Recommended)

### Step 1: Sign up for RapidAPI

1. Go to [RapidAPI.com](https://rapidapi.com/signup)
2. Create a free account

### Step 2: Subscribe to LinkedIn Data API

1. Visit: [LinkedIn Data API on RapidAPI](https://rapidapi.com/rockapis-rockapis-default/api/linkedin-data-api)
2. Click **"Subscribe to Test"**
3. Choose the **FREE plan** (includes 100 requests/month - more than enough for weekly updates)
4. Copy your **RapidAPI Key** from the dashboard

### Step 3: Add the API Key to Supabase

1. Go to your [Supabase Dashboard](https://supabase.com/dashboard/project/ftwloueimgfdrlybcoec/settings/secrets)
2. Navigate to: **Project Settings** → **Edge Functions** → **Secrets**
3. Add a new secret:
   - **Name**: `RAPIDAPI_KEY`
   - **Value**: Your RapidAPI key from Step 2
4. Click **Save**

### Step 4: Test It

Run this command to test the function manually:

```bash
curl "https://ftwloueimgfdrlybcoec.supabase.co/functions/v1/fetch-linkedin-posts"
```

You should see a success message with cached posts.

## Schedule Details

- **Frequency**: Every Monday at 9:00 AM UTC
- **What it does**: Fetches the latest 10 posts from your LinkedIn company page
- **Storage**: Posts are cached in your Supabase database
- **Display**: Your website automatically shows the cached posts

## Customization

To change the company URL or schedule:

1. Update the company URL in the edge function (currently set to: `https://www.linkedin.com/company/asterion-db`)
2. To change the schedule, modify the cron job in the database (currently: `0 9 * * 1` = Monday 9 AM UTC)

## Troubleshooting

**Problem**: Not seeing real posts after adding the API key
**Solution**: Wait until the next scheduled run (Monday 9 AM UTC) or manually trigger the function

**Problem**: Getting API errors
**Solution**: Check that your RapidAPI subscription is active and you haven't exceeded the free tier limit

**Problem**: Old posts not updating
**Solution**: The function runs weekly. To update immediately, manually call the edge function endpoint

## Cost

- **RapidAPI Free Tier**: 100 requests/month = FREE
- **Weekly updates**: 4 requests/month = FREE
- **Supabase**: Already included in your plan
