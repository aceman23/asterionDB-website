# Weekly Content Refresh System

This system automatically updates all content sources (news articles, Twitter/X posts, and LinkedIn posts) every Monday at 9:00 AM UTC.

## Automated Schedule

The following jobs run automatically every Monday:

| Time (UTC) | Job Name | Description |
|------------|----------|-------------|
| 9:00 AM | `fetch-news-articles-weekly` | Fetches latest industry news articles |
| 9:15 AM | `fetch-twitter-posts-weekly` | Fetches tweets from @dbAsterion |
| 9:30 AM | `fetch-linkedin-posts-weekly` | Fetches LinkedIn posts from AsterionDB company page |

## Monitoring Jobs

### Check Current Schedule
```sql
SELECT * FROM content_refresh_schedule;
```

This view shows:
- Job ID and name
- Cron schedule
- Active status
- Last run time
- Last execution status

### View Job Execution History
```sql
SELECT
  jobid,
  jobname,
  start_time,
  end_time,
  status,
  return_message
FROM cron.job_run_details
WHERE jobname IN (
  'fetch-news-articles-weekly',
  'fetch-twitter-posts-weekly',
  'fetch-linkedin-posts-weekly'
)
ORDER BY start_time DESC
LIMIT 20;
```

### Check All Active Cron Jobs
```sql
SELECT * FROM cron.job;
```

## Manual Triggering

You can manually trigger content updates at any time:

### Via SQL (in Supabase SQL Editor)

**Trigger News Articles Update:**
```sql
SELECT net.http_post(
  url := 'https://ftwloueimgfdrlybcoec.supabase.co/functions/v1/fetch-news-articles',
  headers := '{"Content-Type": "application/json"}'::jsonb,
  body := '{}'::jsonb
);
```

**Trigger Twitter/X Posts Update:**
```sql
SELECT net.http_post(
  url := 'https://ftwloueimgfdrlybcoec.supabase.co/functions/v1/fetch-tweets',
  headers := '{"Content-Type": "application/json"}'::jsonb,
  body := '{"username": "dbAsterion", "max_results": 10}'::jsonb
);
```

**Trigger LinkedIn Posts Update:**
```sql
SELECT net.http_post(
  url := 'https://ftwloueimgfdrlybcoec.supabase.co/functions/v1/fetch-linkedin-posts',
  headers := '{"Content-Type": "application/json"}'::jsonb,
  body := '{"company_url": "https://www.linkedin.com/company/asterion-db", "max_results": 10}'::jsonb
);
```

### Via Supabase Dashboard

1. Go to **Edge Functions** in your Supabase dashboard
2. Select the function you want to run
3. Click **Invoke Function**
4. Execute with empty body `{}` or with parameters as needed

### Via API/cURL

**News Articles:**
```bash
curl -X POST 'https://ftwloueimgfdrlybcoec.supabase.co/functions/v1/fetch-news-articles' \
  -H 'Content-Type: application/json' \
  -H 'Authorization: Bearer YOUR_ANON_KEY' \
  -d '{}'
```

**Twitter Posts:**
```bash
curl -X POST 'https://ftwloueimgfdrlybcoec.supabase.co/functions/v1/fetch-tweets' \
  -H 'Content-Type: application/json' \
  -H 'Authorization: Bearer YOUR_ANON_KEY' \
  -d '{"username": "dbAsterion", "max_results": 10}'
```

**LinkedIn Posts:**
```bash
curl -X POST 'https://ftwloueimgfdrlybcoec.supabase.co/functions/v1/fetch-linkedin-posts' \
  -H 'Content-Type: application/json' \
  -H 'Authorization: Bearer YOUR_ANON_KEY' \
  -d '{"company_url": "https://www.linkedin.com/company/asterion-db", "max_results": 10}'
```

## Managing Jobs

### Pause a Job
```sql
SELECT cron.alter_job(
  job_id := (SELECT jobid FROM cron.job WHERE jobname = 'fetch-news-articles-weekly'),
  schedule := NULL
);
```

### Resume a Job
```sql
SELECT cron.alter_job(
  job_id := (SELECT jobid FROM cron.job WHERE jobname = 'fetch-news-articles-weekly'),
  schedule := '0 9 * * 1'
);
```

### Unschedule a Job
```sql
SELECT cron.unschedule('fetch-news-articles-weekly');
```

### Change Schedule
```sql
-- Change to run daily at 9 AM instead of weekly
SELECT cron.alter_job(
  job_id := (SELECT jobid FROM cron.job WHERE jobname = 'fetch-news-articles-weekly'),
  schedule := '0 9 * * *'
);
```

## Environment Variables Required

Make sure these environment variables are configured in your Supabase project:

1. **TWITTER_BEARER_TOKEN** (Required for Twitter/X integration)
   - Get from: https://developer.twitter.com/
   - Navigate to: Supabase Dashboard → Settings → Edge Functions → Secrets

2. **RAPIDAPI_KEY** (Optional for LinkedIn integration)
   - Get from: https://rapidapi.com/
   - If not configured, LinkedIn function will use mock data
   - Navigate to: Supabase Dashboard → Settings → Edge Functions → Secrets

## Cache Management

The frontend caches content for 5 minutes using localStorage:
- `news_articles_cache` - Cached news articles
- `blog_posts_cache` - Cached blog posts

To force a cache refresh on the frontend:
1. Clear browser localStorage, or
2. Wait 5 minutes for automatic cache expiration, or
3. Call `refreshPosts(true)` or `refreshArticles()` from the context

## Troubleshooting

### Jobs Not Running
1. Check if jobs are active: `SELECT * FROM content_refresh_schedule;`
2. Verify pg_cron extension is enabled: `SELECT * FROM pg_extension WHERE extname = 'pg_cron';`
3. Check for errors in job history: `SELECT * FROM cron.job_run_details ORDER BY start_time DESC;`

### API Errors
- **Twitter**: Ensure TWITTER_BEARER_TOKEN is valid and has proper permissions
- **LinkedIn**: Check RAPIDAPI_KEY is valid (or function will fall back to mock data)
- **News**: Uses mock data, should always work

### Viewing Logs
Check edge function logs in Supabase Dashboard → Edge Functions → [Function Name] → Logs

## Cron Schedule Format

The cron format used: `minute hour day-of-month month day-of-week`

Examples:
- `0 9 * * 1` - Every Monday at 9:00 AM
- `0 9 * * *` - Every day at 9:00 AM
- `0 */6 * * *` - Every 6 hours
- `0 0 * * 0` - Every Sunday at midnight

## Support

For issues or questions:
1. Check Supabase Dashboard → Edge Functions → Logs
2. Review `cron.job_run_details` table for execution history
3. Manually trigger functions to test connectivity
