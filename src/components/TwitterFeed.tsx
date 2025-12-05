import React, { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { Heart, Repeat2, MessageCircle, ExternalLink } from 'lucide-react';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

interface Tweet {
  id: string;
  tweet_id: string;
  author_username: string;
  author_name: string;
  author_profile_image: string;
  text: string;
  created_at: string;
  like_count: number;
  retweet_count: number;
  reply_count: number;
  tweet_url: string;
  media_urls: string[];
}

interface TwitterFeedProps {
  username?: string;
  limit?: number;
}

export const TwitterFeed: React.FC<TwitterFeedProps> = ({
  username = 'dbAsterion',
  limit = 3
}) => {
  const [tweets, setTweets] = useState<Tweet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchTweets();
  }, [username, limit]);

  const fetchTweets = async () => {
    try {
      setLoading(true);
      setError(null);

      const { data, error: fetchError } = await supabase
        .from('tweets_cache')
        .select('*')
        .eq('author_username', username)
        .eq('is_visible', true)
        .order('created_at', { ascending: false })
        .limit(limit);

      if (fetchError) {
        throw fetchError;
      }

      setTweets(data || []);
    } catch (err) {
      console.error('Error fetching tweets:', err);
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

  if (tweets.length === 0) {
    return (
      <div className="text-center py-12 text-gray-600">
        <p>No posts available yet.</p>
        <p className="text-sm mt-2">Posts will appear here once cached.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {tweets.map((tweet) => (
        <article
          key={tweet.id}
          className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
        >
          {tweet.media_urls && tweet.media_urls.length > 0 && (
            <img
              src={tweet.media_urls[0]}
              alt="Tweet media"
              className="h-40 w-full object-cover"
            />
          )}
          <div className="p-4">
            <div className="flex items-start gap-3 mb-3">
              {tweet.author_profile_image && (
                <img
                  src={tweet.author_profile_image}
                  alt={tweet.author_name}
                  className="w-10 h-10 rounded-full flex-shrink-0"
                />
              )}
              <div className="flex-1 min-w-0">
                <div className="flex flex-col">
                  <span className="font-bold text-gray-900 text-sm truncate">
                    {tweet.author_name}
                  </span>
                  <div className="flex items-center gap-1">
                    <span className="text-gray-500 text-xs truncate">
                      @{tweet.author_username}
                    </span>
                    <span className="text-gray-500 text-xs">·</span>
                    <span className="text-gray-500 text-xs flex-shrink-0">
                      {formatDate(tweet.created_at)}
                    </span>
                  </div>
                </div>
              </div>
              <a
                href={tweet.tweet_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 text-blue-700 hover:text-blue-800"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <p className="text-gray-900 text-sm mb-3 break-words line-clamp-4">
              {tweet.text}
            </p>

            <div className="flex items-center gap-4 text-gray-500 text-xs pt-3 border-t border-gray-100">
              <div className="flex items-center gap-1">
                <MessageCircle className="w-3 h-3" />
                <span>{formatNumber(tweet.reply_count)}</span>
              </div>
              <div className="flex items-center gap-1">
                <Repeat2 className="w-3 h-3" />
                <span>{formatNumber(tweet.retweet_count)}</span>
              </div>
              <div className="flex items-center gap-1">
                <Heart className="w-3 h-3" />
                <span>{formatNumber(tweet.like_count)}</span>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};
