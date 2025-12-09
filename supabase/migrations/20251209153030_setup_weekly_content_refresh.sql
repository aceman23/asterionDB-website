/*
  # Setup Weekly Content Refresh System

  1. Overview
    - Automated weekly refresh of all content sources
    - Runs every Monday at 9:00 AM UTC
    - Fetches fresh data from news, Twitter/X, and LinkedIn

  2. Scheduled Jobs
    a) News Articles Refresh (9:00 AM UTC Monday)
    b) Twitter/X Posts Refresh (9:15 AM UTC Monday)
    c) LinkedIn Posts Refresh (9:30 AM UTC Monday)

  3. Monitoring
    - Check schedule: SELECT * FROM content_refresh_schedule;
    - View history: SELECT * FROM cron.job_run_details ORDER BY start_time DESC;
    - Manual trigger: Call edge functions via Supabase dashboard
*/

DO $$
DECLARE
  job_id bigint;
BEGIN
  SELECT cron.schedule(
    'fetch-news-articles-weekly',
    '0 9 * * 1',
    $cron$
    SELECT net.http_post(
      url := 'https://ftwloueimgfdrlybcoec.supabase.co/functions/v1/fetch-news-articles',
      headers := '{"Content-Type": "application/json"}'::jsonb,
      body := '{}'::jsonb
    ) AS request_id;
    $cron$
  ) INTO job_id;

  RAISE NOTICE 'News Articles weekly refresh job created with ID: %', job_id;
END $$;

DO $$
DECLARE
  job_id bigint;
BEGIN
  SELECT cron.schedule(
    'fetch-twitter-posts-weekly',
    '15 9 * * 1',
    $cron$
    SELECT net.http_post(
      url := 'https://ftwloueimgfdrlybcoec.supabase.co/functions/v1/fetch-tweets',
      headers := '{"Content-Type": "application/json"}'::jsonb,
      body := '{}'::jsonb
    ) AS request_id;
    $cron$
  ) INTO job_id;

  RAISE NOTICE 'Twitter/X posts weekly refresh job created with ID: %', job_id;
END $$;

DO $$
DECLARE
  job_id bigint;
BEGIN
  SELECT cron.schedule(
    'fetch-linkedin-posts-weekly',
    '30 9 * * 1',
    $cron$
    SELECT net.http_post(
      url := 'https://ftwloueimgfdrlybcoec.supabase.co/functions/v1/fetch-linkedin-posts',
      headers := '{"Content-Type": "application/json"}'::jsonb,
      body := '{}'::jsonb
    ) AS request_id;
    $cron$
  ) INTO job_id;

  RAISE NOTICE 'LinkedIn posts weekly refresh job created with ID: %', job_id;
END $$;

CREATE OR REPLACE VIEW content_refresh_schedule AS
SELECT 
  j.jobid,
  j.jobname,
  j.schedule,
  j.active,
  (SELECT MAX(jrd.start_time) 
   FROM cron.job_run_details jrd 
   WHERE jrd.jobid = j.jobid) AS last_run,
  (SELECT jrd.status 
   FROM cron.job_run_details jrd 
   WHERE jrd.jobid = j.jobid 
   ORDER BY jrd.start_time DESC 
   LIMIT 1) AS last_status
FROM cron.job j
WHERE j.jobname IN (
  'fetch-news-articles-weekly',
  'fetch-twitter-posts-weekly',
  'fetch-linkedin-posts-weekly'
)
ORDER BY j.jobname;

COMMENT ON VIEW content_refresh_schedule IS 'Monitor weekly content refresh jobs status';
