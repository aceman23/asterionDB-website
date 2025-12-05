/*
  # Setup Weekly LinkedIn Posts Refresh

  1. Changes
    - Enable pg_cron extension for scheduled jobs
    - Enable pg_net extension for HTTP requests
    - Create a weekly cron job that fetches LinkedIn posts every Monday at 9 AM UTC
    - Job will call the fetch-linkedin-posts edge function automatically

  2. Security
    - Cron job runs with elevated privileges to invoke edge functions
    - Only accessible by database administrators
*/

CREATE EXTENSION IF NOT EXISTS pg_cron;
CREATE EXTENSION IF NOT EXISTS pg_net;

DO $$
DECLARE
  job_id bigint;
BEGIN
  SELECT cron.schedule(
    'fetch-linkedin-posts-weekly',
    '0 9 * * 1',
    $cron$
    SELECT net.http_post(
      url := 'https://ftwloueimgfdrlybcoec.supabase.co/functions/v1/fetch-linkedin-posts',
      headers := '{"Content-Type": "application/json"}'::jsonb,
      body := '{}'::jsonb
    ) AS request_id;
    $cron$
  ) INTO job_id;

  RAISE NOTICE 'LinkedIn weekly refresh job created with ID: %', job_id;
END $$;
