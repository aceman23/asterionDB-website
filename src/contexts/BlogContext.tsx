import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  author: string;
  category: string;
  publishedDate: string;
  featured: boolean;
  imageUrl?: string;
  tags: string[];
  status: 'draft' | 'published';
}

interface BlogContextType {
  posts: BlogPost[];
  loading: boolean;
  addPost: (post: Omit<BlogPost, 'id'>) => Promise<void>;
  updatePost: (id: string, post: Partial<BlogPost>) => Promise<void>;
  deletePost: (id: string) => Promise<void>;
  getPost: (slug: string) => BlogPost | undefined;
  getFeaturedPosts: () => BlogPost[];
  getPublishedPosts: () => BlogPost[];
  refreshPosts: (forceRefresh?: boolean) => Promise<void>;
}

const BlogContext = createContext<BlogContextType | undefined>(undefined);

export const useBlog = () => {
  const context = useContext(BlogContext);
  if (context === undefined) {
    throw new Error('useBlog must be used within a BlogProvider');
  }
  return context;
};

const mapDbPostToBlogPost = (dbPost: any): BlogPost => {
  return {
    id: dbPost.id,
    title: dbPost.title,
    slug: dbPost.slug,
    content: dbPost.content,
    excerpt: dbPost.excerpt,
    author: dbPost.author,
    category: dbPost.category,
    publishedDate: dbPost.published_date,
    featured: dbPost.featured,
    imageUrl: dbPost.image_url || undefined,
    tags: Array.isArray(dbPost.tags) ? dbPost.tags : [],
    status: dbPost.status as 'draft' | 'published',
  };
};

const mapBlogPostToDb = (post: Partial<BlogPost>) => {
  return {
    title: post.title,
    slug: post.slug,
    content: post.content,
    excerpt: post.excerpt,
    author: post.author,
    category: post.category,
    published_date: post.publishedDate,
    featured: post.featured,
    image_url: post.imageUrl || '',
    tags: post.tags || [],
    status: post.status,
  };
};

const CACHE_KEY = 'blog_posts_cache';
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes in milliseconds

interface CachedData {
  posts: BlogPost[];
  timestamp: number;
}

export const BlogProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  const getCachedPosts = (): BlogPost[] | null => {
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (!cached) return null;

      const { posts: cachedPosts, timestamp }: CachedData = JSON.parse(cached);
      const now = Date.now();

      if (now - timestamp < CACHE_DURATION) {
        return cachedPosts;
      }

      localStorage.removeItem(CACHE_KEY);
      return null;
    } catch (error) {
      console.error('Error reading cache:', error);
      return null;
    }
  };

  const setCachedPosts = (posts: BlogPost[]) => {
    try {
      const cacheData: CachedData = {
        posts,
        timestamp: Date.now(),
      };
      localStorage.setItem(CACHE_KEY, JSON.stringify(cacheData));
    } catch (error) {
      console.error('Error setting cache:', error);
    }
  };

  const refreshPosts = async (forceRefresh = false) => {
    try {
      setLoading(true);

      if (!forceRefresh) {
        const cachedPosts = getCachedPosts();
        if (cachedPosts) {
          setPosts(cachedPosts);
          setLoading(false);
          return;
        }
      }

      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .order('published_date', { ascending: false });

      if (error) throw error;

      const fetchedPosts = (data || []).map(mapDbPostToBlogPost);
      setPosts(fetchedPosts);
      setCachedPosts(fetchedPosts);
    } catch (error) {
      console.error('Error fetching blog posts:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshPosts();
  }, []);

  const addPost = async (post: Omit<BlogPost, 'id'>) => {
    try {
      const dbPost = mapBlogPostToDb(post);
      const { data, error } = await supabase
        .from('blog_posts')
        .insert([dbPost])
        .select()
        .single();

      if (error) throw error;

      const newPost = mapDbPostToBlogPost(data);
      const updatedPosts = [newPost, ...posts];
      setPosts(updatedPosts);
      setCachedPosts(updatedPosts);
    } catch (error) {
      console.error('Error adding blog post:', error);
      throw error;
    }
  };

  const updatePost = async (id: string, updatedPost: Partial<BlogPost>) => {
    try {
      const dbPost = mapBlogPostToDb(updatedPost);
      const { data, error } = await supabase
        .from('blog_posts')
        .update(dbPost)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;

      const updatedPosts = posts.map(post =>
        post.id === id ? mapDbPostToBlogPost(data) : post
      );
      setPosts(updatedPosts);
      setCachedPosts(updatedPosts);
    } catch (error) {
      console.error('Error updating blog post:', error);
      throw error;
    }
  };

  const deletePost = async (id: string) => {
    try {
      const { error } = await supabase
        .from('blog_posts')
        .delete()
        .eq('id', id);

      if (error) throw error;

      const updatedPosts = posts.filter(post => post.id !== id);
      setPosts(updatedPosts);
      setCachedPosts(updatedPosts);
    } catch (error) {
      console.error('Error deleting blog post:', error);
      throw error;
    }
  };

  const getPost = (slug: string): BlogPost | undefined => {
    return posts.find(post => post.slug === slug && post.status === 'published');
  };

  const getFeaturedPosts = (): BlogPost[] => {
    return posts.filter(post => post.featured && post.status === 'published');
  };

  const getPublishedPosts = (): BlogPost[] => {
    return posts.filter(post => post.status === 'published').sort(
      (a, b) => new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime()
    );
  };

  const value: BlogContextType = {
    posts,
    loading,
    addPost,
    updatePost,
    deletePost,
    getPost,
    getFeaturedPosts,
    getPublishedPosts,
    refreshPosts,
  };

  return (
    <BlogContext.Provider value={value}>
      {children}
    </BlogContext.Provider>
  );
};