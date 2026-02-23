import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

interface TwitterUser {
  id: string;
  name: string;
  username: string;
  profile_image_url?: string;
}

interface TwitterTweet {
  id: string;
  text: string;
  created_at: string;
  author_id: string;
  public_metrics: {
    like_count: number;
    retweet_count: number;
    reply_count: number;
  };
  attachments?: {
    media_keys?: string[];
  };
}

interface TwitterMedia {
  media_key: string;
  type: string;
  url?: string;
}

interface TwitterResponse {
  data: TwitterTweet[];
  includes?: {
    users?: TwitterUser[];
    media?: TwitterMedia[];
  };
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const twitterBearerToken = Deno.env.get('TWITTER_BEARER_TOKEN');

    if (!twitterBearerToken) {
      return new Response(
        JSON.stringify({ 
          error: 'TWITTER_BEARER_TOKEN environment variable is not set',
          message: 'Please configure your Twitter API credentials in the Supabase dashboard'
        }),
        {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const url = new URL(req.url);
    const username = url.searchParams.get('username') || 'dbAsterion';
    const maxResults = parseInt(url.searchParams.get('max_results') || '10');

    const userResponse = await fetch(
      `https://api.twitter.com/2/users/by/username/${username}`,
      {
        headers: {
          Authorization: `Bearer ${twitterBearerToken}`,
        },
      }
    );

    if (!userResponse.ok) {
      const errorData = await userResponse.text();
      return new Response(
        JSON.stringify({ 
          error: 'Failed to fetch Twitter user',
          details: errorData
        }),
        {
          status: userResponse.status,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const userData = await userResponse.json();
    const userId = userData.data.id;

    const tweetsResponse = await fetch(
      `https://api.twitter.com/2/users/${userId}/tweets?max_results=${maxResults}&tweet.fields=created_at,public_metrics,attachments&expansions=author_id,attachments.media_keys&user.fields=name,username,profile_image_url&media.fields=url,type`,
      {
        headers: {
          Authorization: `Bearer ${twitterBearerToken}`,
        },
      }
    );

    if (!tweetsResponse.ok) {
      const errorData = await tweetsResponse.text();
      return new Response(
        JSON.stringify({ 
          error: 'Failed to fetch tweets',
          details: errorData
        }),
        {
          status: tweetsResponse.status,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const tweetsData: TwitterResponse = await tweetsResponse.json();

    if (!tweetsData.data || tweetsData.data.length === 0) {
      return new Response(
        JSON.stringify({ message: 'No tweets found', cached: 0 }),
        {
          status: 200,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const author = tweetsData.includes?.users?.[0];
    const mediaMap = new Map(
      tweetsData.includes?.media?.map(m => [m.media_key, m]) || []
    );

    const tweetsToCache = tweetsData.data.map((tweet) => {
      const mediaUrls = tweet.attachments?.media_keys
        ?.map(key => mediaMap.get(key)?.url)
        .filter(Boolean) || [];

      return {
        tweet_id: tweet.id,
        author_username: username,
        author_name: author?.name || username,
        author_profile_image: author?.profile_image_url || '',
        text: tweet.text,
        created_at: tweet.created_at,
        like_count: tweet.public_metrics.like_count,
        retweet_count: tweet.public_metrics.retweet_count,
        reply_count: tweet.public_metrics.reply_count,
        tweet_url: `https://twitter.com/${username}/status/${tweet.id}`,
        media_urls: mediaUrls,
        is_visible: true,
      };
    });

    const { data, error } = await supabase
      .from('tweets_cache')
      .upsert(tweetsToCache, { 
        onConflict: 'tweet_id',
        ignoreDuplicates: false 
      })
      .select();

    if (error) {
      return new Response(
        JSON.stringify({ error: 'Failed to cache tweets', details: error }),
        {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    return new Response(
      JSON.stringify({ 
        message: 'Tweets cached successfully', 
        cached: data?.length || 0,
        tweets: data 
      }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ 
        error: 'Internal server error', 
        details: error instanceof Error ? error.message : 'Unknown error' 
      }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});