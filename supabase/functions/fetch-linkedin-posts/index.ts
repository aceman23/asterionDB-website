import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

interface LinkedInPost {
  id: string;
  author: {
    name: string;
    headline?: string;
    profilePicture?: string;
  };
  text: string;
  created: string;
  totalSocialActivityCounts?: {
    numLikes?: number;
    numComments?: number;
    numShares?: number;
  };
  content?: {
    contentEntities?: Array<{
      entityLocation?: string;
      thumbnails?: Array<{
        resolvedUrl?: string;
      }>;
    }>;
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
    const linkedinAccessToken = Deno.env.get('LINKEDIN_ACCESS_TOKEN');

    if (!linkedinAccessToken) {
      return new Response(
        JSON.stringify({ 
          error: 'LINKEDIN_ACCESS_TOKEN environment variable is not set',
          message: 'Please configure your LinkedIn API credentials in the Supabase dashboard'
        }),
        {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const url = new URL(req.url);
    const companyId = url.searchParams.get('company_id') || '95262774';
    const maxResults = parseInt(url.searchParams.get('max_results') || '10');

    const response = await fetch(
      `https://api.linkedin.com/v2/ugcPosts?q=authors&authors=List(urn%3Ali%3Aorganization%3A${companyId})&count=${maxResults}&sortBy=LAST_MODIFIED`,
      {
        headers: {
          'Authorization': `Bearer ${linkedinAccessToken}`,
          'X-Restli-Protocol-Version': '2.0.0',
        },
      }
    );

    if (!response.ok) {
      const errorData = await response.text();
      return new Response(
        JSON.stringify({ 
          error: 'Failed to fetch LinkedIn posts',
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

    if (!data.elements || data.elements.length === 0) {
      return new Response(
        JSON.stringify({ message: 'No posts found', cached: 0 }),
        {
          status: 200,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const postsToCache = data.elements.map((post: LinkedInPost) => {
      const text = post.text || post.commentary?.text || '';
      const mediaUrls: string[] = [];
      let mediaType = '';

      if (post.content?.contentEntities) {
        post.content.contentEntities.forEach(entity => {
          if (entity.entityLocation) {
            mediaUrls.push(entity.entityLocation);
            mediaType = 'image';
          } else if (entity.thumbnails && entity.thumbnails[0]?.resolvedUrl) {
            mediaUrls.push(entity.thumbnails[0].resolvedUrl);
            mediaType = 'image';
          }
        });
      }

      return {
        post_id: post.id || `linkedin_${Date.now()}_${Math.random()}`,
        company_name: 'AsterionDB',
        company_url: 'https://www.linkedin.com/company/asterion-db',
        author_name: post.author?.name || 'AsterionDB',
        author_title: post.author?.headline || '',
        author_profile_image: post.author?.profilePicture || '',
        text: text,
        created_at: post.created || new Date().toISOString(),
        like_count: post.totalSocialActivityCounts?.numLikes || 0,
        comment_count: post.totalSocialActivityCounts?.numComments || 0,
        share_count: post.totalSocialActivityCounts?.numShares || 0,
        post_url: `https://www.linkedin.com/feed/update/${post.id}`,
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