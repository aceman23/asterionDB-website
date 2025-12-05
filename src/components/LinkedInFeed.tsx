import React, { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { ThumbsUp, MessageCircle, Share2, ExternalLink, Linkedin } from 'lucide-react';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

interface LinkedInPost {
  id: string;
  post_id: string;
  company_name: string;
  company_url: string;
  author_name: string;
  author_title: string;
  author_profile_image: string;
  text: string;
  created_at: string;
  like_count: number;
  comment_count: number;
  share_count: number;
  post_url: string;
  media_urls: string[];
  media_type: string;
}

interface LinkedInFeedProps {
  companyName?: string;
  limit?: number;
}

export const LinkedInFeed: React.FC<LinkedInFeedProps> = ({
  companyName = 'AsterionDB',
  limit = 5
}) => {
  const [posts, setPosts] = useState<LinkedInPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchPosts();
  }, [companyName, limit]);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError(null);

      const { data, error: fetchError } = await supabase
        .from('linkedin_posts_cache')
        .select('*')
        .eq('company_name', companyName)
        .eq('is_visible', true)
        .order('created_at', { ascending: false })
        .limit(limit);

      if (fetchError) {
        throw fetchError;
      }

      setPosts(data || []);
    } catch (err) {
      console.error('Error fetching LinkedIn posts:', err);
      setError('Failed to load posts');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return `${diffInSeconds}s`;
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d`;

    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const formatNumber = (num: number): string => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const truncateText = (text: string, maxLength: number = 300): string => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-700"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12 text-gray-600">
        <p>{error}</p>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="text-center py-12 text-gray-600">
        <p>No posts available yet.</p>
        <p className="text-sm mt-2">Posts will appear here once cached.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <div
          key={post.id}
          className="bg-white rounded-lg p-6 shadow hover:shadow-md transition-shadow border border-gray-100"
        >
          <div className="flex items-start gap-3 mb-4">
            <div className="flex-shrink-0">
              {post.author_profile_image ? (
                <img
                  src={post.author_profile_image}
                  alt={post.author_name}
                  className="w-12 h-12 rounded-full"
                />
              ) : (
                <div className="w-12 h-12 rounded-full bg-blue-700 flex items-center justify-center">
                  <Linkedin className="w-6 h-6 text-white" />
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-bold text-gray-900">{post.author_name}</h4>
                  {post.author_title && (
                    <p className="text-sm text-gray-600">{post.author_title}</p>
                  )}
                  <p className="text-xs text-gray-500 mt-1">
                    {formatDate(post.created_at)}
                  </p>
                </div>
                <a
                  href={post.company_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 hover:text-blue-800"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <p className="text-gray-900 whitespace-pre-wrap mb-4 break-words">
            {truncateText(post.text)}
          </p>

          {post.media_urls && post.media_urls.length > 0 && (
            <div className="mb-4 space-y-2">
              {post.media_type === 'video' || post.media_type === 'mixed' ? (
                post.media_urls.map((url, index) => {
                  const isVideo = url.includes('.mp4') || url.includes('video') || post.media_type === 'video';
                  return isVideo ? (
                    <div key={index} className="rounded-lg overflow-hidden">
                      <video
                        controls
                        className="w-full h-auto"
                        preload="metadata"
                      >
                        <source src={url} type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                    </div>
                  ) : (
                    <div key={index} className="rounded-lg overflow-hidden">
                      <img
                        src={url}
                        alt={`Post media ${index + 1}`}
                        className="w-full h-auto"
                      />
                    </div>
                  );
                })
              ) : (
                <div className={`grid gap-2 ${post.media_urls.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                  {post.media_urls.map((url, index) => (
                    <div key={index} className="rounded-lg overflow-hidden">
                      <img
                        src={url}
                        alt={`Post media ${index + 1}`}
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="flex items-center gap-6 text-gray-500 text-sm pt-3 border-t border-gray-100">
            <div className="flex items-center gap-1">
              <ThumbsUp className="w-4 h-4" />
              <span>{formatNumber(post.like_count)}</span>
            </div>
            <div className="flex items-center gap-1">
              <MessageCircle className="w-4 h-4" />
              <span>{formatNumber(post.comment_count)}</span>
            </div>
            <div className="flex items-center gap-1">
              <Share2 className="w-4 h-4" />
              <span>{formatNumber(post.share_count)}</span>
            </div>
            <a
              href={post.post_url}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto flex items-center gap-1 text-blue-700 hover:text-blue-800"
            >
              <span className="text-sm">View on LinkedIn</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      ))}
    </div>
  );
};
