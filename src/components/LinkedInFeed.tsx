import React, { useEffect, useState } from 'react';
import { ThumbsUp, MessageCircle, Share2, ExternalLink, Linkedin } from 'lucide-react';
import { supabase } from '../lib/supabase';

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
  companyName = 'AsterionDB Inc.',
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
        <article
          key={post.id}
          className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
        >
          {post.media_urls && post.media_urls.length > 0 && (
            <div className="h-40">
              {post.media_type === 'video' || post.media_type === 'mixed' ? (
                post.media_urls.map((url, index) => {
                  const isVideo = url.includes('.mp4') || url.includes('video') || post.media_type === 'video';
                  return isVideo ? (
                    <video
                      key={index}
                      controls
                      className="w-full h-40 object-cover"
                      preload="metadata"
                    >
                      <source src={url} type="video/mp4" />
                    </video>
                  ) : (
                    <img
                      key={index}
                      src={url}
                      alt={`Post media ${index + 1}`}
                      className="w-full h-40 object-cover"
                      width={640}
                      height={160}
                      loading="lazy"
                    />
                  );
                })[0]
              ) : (
                <img
                  src={post.media_urls[0]}
                  alt="Post media"
                  className="w-full h-40 object-cover"
                  width={640}
                  height={160}
                  loading="lazy"
                />
              )}
            </div>
          )}
          <div className="p-4">
            <div className="flex items-start gap-3 mb-3">
              <div className="flex-shrink-0">
                {post.author_profile_image ? (
                  <img
                    src={post.author_profile_image}
                    alt={post.author_name}
                    className="w-10 h-10 rounded-full"
                    width={40}
                    height={40}
                    loading="lazy"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-blue-700 flex items-center justify-center">
                    <Linkedin className="w-5 h-5 text-white" />
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-col">
                  <span className="font-bold text-gray-900 text-sm truncate">
                    {post.author_name}
                  </span>
                  <div className="flex items-center gap-1">
                    {post.author_title && (
                      <span className="text-gray-500 text-xs truncate">
                        {post.author_title}
                      </span>
                    )}
                    {post.author_title && <span className="text-gray-500 text-xs">·</span>}
                    <span className="text-gray-500 text-xs flex-shrink-0">
                      {formatDate(post.created_at)}
                    </span>
                  </div>
                </div>
              </div>
              <a
                href={post.post_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 text-blue-700 hover:text-blue-800"
                aria-label={`View post by ${post.author_name} on LinkedIn`}
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <p className="text-gray-900 text-sm mb-3 break-words line-clamp-4">
              {truncateText(post.text, 200)}
            </p>

            <div className="flex items-center gap-4 text-gray-500 text-xs pt-3 border-t border-gray-100">
              <div className="flex items-center gap-1">
                <ThumbsUp className="w-3 h-3" />
                <span>{formatNumber(post.like_count)}</span>
              </div>
              <div className="flex items-center gap-1">
                <MessageCircle className="w-3 h-3" />
                <span>{formatNumber(post.comment_count)}</span>
              </div>
              <div className="flex items-center gap-1">
                <Share2 className="w-3 h-3" />
                <span>{formatNumber(post.share_count)}</span>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};
