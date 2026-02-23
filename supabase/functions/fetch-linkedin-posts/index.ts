import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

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
    const rapidApiKey = Deno.env.get('RAPIDAPI_KEY');

    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const url = new URL(req.url);
    const companyUrl = url.searchParams.get('company_url') || 'https://www.linkedin.com/company/asterion-db';
    const maxResults = parseInt(url.searchParams.get('max_results') || '10');

    if (!rapidApiKey) {
      console.log('No RapidAPI key found, using mock data for development');

      const mockPosts = [
        {
          post_id: `mock_${Date.now()}_1`,
          company_name: 'AsterionDB',
          company_url: companyUrl,
          author_name: 'AsterionDB',
          author_title: 'Database Technology Company',
          author_profile_image: '',
          text: 'Excited to announce our latest database innovation! AsterionDB continues to push the boundaries of what\'s possible with modern database technology. #Innovation #Database',
          created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          like_count: 42,
          comment_count: 8,
          share_count: 5,
          post_url: companyUrl,
          media_urls: [],
          media_type: '',
          is_visible: true,
        },
        {
          post_id: `mock_${Date.now()}_2`,
          company_name: 'AsterionDB',
          company_url: companyUrl,
          author_name: 'AsterionDB',
          author_title: 'Database Technology Company',
          author_profile_image: '',
          text: 'Join us for our upcoming webinar on database optimization techniques. Learn how to maximize performance and scalability. Register now!',
          created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
          like_count: 67,
          comment_count: 12,
          share_count: 15,
          post_url: companyUrl,
          media_urls: [],
          media_type: '',
          is_visible: true,
        }
      ];

      const { data: insertedData, error } = await supabase
        .from('linkedin_posts_cache')
        .upsert(mockPosts, {
          onConflict: 'post_id',
          ignoreDuplicates: false
        })
        .select();

      if (error) {
        return new Response(
          JSON.stringify({ error: 'Failed to cache mock posts', details: error }),
          {
            status: 500,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          }
        );
      }

      return new Response(
        JSON.stringify({
          message: 'Mock LinkedIn posts cached (no RapidAPI key configured)',
          cached: insertedData?.length || 0,
          posts: insertedData
        }),
        {
          status: 200,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const response = await fetch(
      `https://linkedin-data-api.p.rapidapi.com/get-company-posts?company_url=${encodeURIComponent(companyUrl)}&limit=${maxResults}`,
      {
        method: 'GET',
        headers: {
          'X-RapidAPI-Key': rapidApiKey,
          'X-RapidAPI-Host': 'linkedin-data-api.p.rapidapi.com'
        }
      }
    );

    if (!response.ok) {
      const errorData = await response.text();
      return new Response(
        JSON.stringify({
          error: 'Failed to fetch LinkedIn posts from RapidAPI',
          details: errorData,
          status: response.status
        }),
        {
          status: response.status,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const data = await response.json();

    if (!data.data || data.data.length === 0) {
      return new Response(
        JSON.stringify({ message: 'No posts found', cached: 0 }),
        {
          status: 200,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const postsToCache = data.data.map((post: any) => {
      const mediaUrls: string[] = [];
      let mediaType = '';

      if (post.images && post.images.length > 0) {
        mediaUrls.push(...post.images);
        mediaType = 'image';
      } else if (post.image) {
        mediaUrls.push(post.image);
        mediaType = 'image';
      }

      if (post.videos && post.videos.length > 0) {
        mediaUrls.push(...post.videos.map((v: any) => v.url || v));
        mediaType = mediaType ? 'mixed' : 'video';
      } else if (post.video) {
        mediaUrls.push(post.video.url || post.video);
        mediaType = mediaType ? 'mixed' : 'video';
      }

      return {
        post_id: post.urn || post.id || `linkedin_${Date.now()}_${Math.random()}`,
        company_name: 'AsterionDB',
        company_url: companyUrl,
        author_name: post.author?.name || 'AsterionDB',
        author_title: post.author?.headline || '',
        author_profile_image: post.author?.profile_picture || '',
        text: post.text || post.commentary || '',
        created_at: post.posted_at || post.created_at || new Date().toISOString(),
        like_count: post.num_likes || post.like_count || 0,
        comment_count: post.num_comments || post.comment_count || 0,
        share_count: post.num_shares || post.share_count || 0,
        post_url: post.url || post.post_url || companyUrl,
        media_urls: mediaUrls,
        media_type: mediaType,
        is_visible: true,
      };
    });

    const { data: insertedData, error } = await supabase
      .from('linkedin_posts_cache')
      .upsert(postsToCache, {
        onConflict: 'post_id',
        ignoreDuplicates: false
      })
      .select();

    if (error) {
      return new Response(
        JSON.stringify({ error: 'Failed to cache LinkedIn posts', details: error }),
        {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    return new Response(
      JSON.stringify({
        message: 'LinkedIn posts cached successfully',
        cached: insertedData?.length || 0,
        posts: insertedData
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