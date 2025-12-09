import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface NewsArticle {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  keywords: string[];
  published_date: string;
  author: string;
  image_url?: string;
  external_url?: string;
  source?: string;
  created_at?: string;
  updated_at?: string;
}

interface NewsContextType {
  articles: NewsArticle[];
  loading: boolean;
  error: string | null;
  addArticle: (article: Omit<NewsArticle, 'id' | 'created_at' | 'updated_at'>) => Promise<void>;
  updateArticle: (id: string, article: Partial<NewsArticle>) => Promise<void>;
  deleteArticle: (id: string) => Promise<void>;
  getArticle: (id: string) => NewsArticle | undefined;
  getLatestArticles: (limit?: number) => NewsArticle[];
  getArticlesByKeyword: (keyword: string) => NewsArticle[];
  refreshArticles: () => Promise<void>;
}

const NewsContext = createContext<NewsContextType | undefined>(undefined);

export const useNews = () => {
  const context = useContext(NewsContext);
  if (context === undefined) {
    throw new Error('useNews must be used within a NewsProvider');
  }
  return context;
};

const CACHE_KEY = 'news_articles_cache';
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes in milliseconds

interface CachedData {
  articles: NewsArticle[];
  timestamp: number;
}

export const NewsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const getCachedArticles = (): NewsArticle[] | null => {
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (!cached) return null;

      const { articles: cachedArticles, timestamp }: CachedData = JSON.parse(cached);
      const now = Date.now();

      if (now - timestamp < CACHE_DURATION) {
        return cachedArticles;
      }

      localStorage.removeItem(CACHE_KEY);
      return null;
    } catch (error) {
      console.error('Error reading cache:', error);
      return null;
    }
  };

  const setCachedArticles = (articles: NewsArticle[]) => {
    try {
      const cacheData: CachedData = {
        articles,
        timestamp: Date.now(),
      };
      localStorage.setItem(CACHE_KEY, JSON.stringify(cacheData));
    } catch (error) {
      console.error('Error setting cache:', error);
    }
  };

  const fetchArticles = async (forceRefresh = false) => {
    try {
      setLoading(true);
      setError(null);

      if (!forceRefresh) {
        const cachedArticles = getCachedArticles();
        if (cachedArticles) {
          setArticles(cachedArticles);
          setLoading(false);
          return;
        }
      }

      const { data, error: fetchError } = await supabase
        .from('news_articles')
        .select('*')
        .order('published_date', { ascending: false });

      if (fetchError) throw fetchError;

      const fetchedArticles = data || [];
      setArticles(fetchedArticles);
      setCachedArticles(fetchedArticles);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch articles');
      console.error('Error fetching articles:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  const addArticle = async (article: Omit<NewsArticle, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      const { data, error: insertError } = await supabase
        .from('news_articles')
        .insert([article])
        .select()
        .single();

      if (insertError) throw insertError;
      if (data) {
        const updatedArticles = [data, ...articles];
        setArticles(updatedArticles);
        setCachedArticles(updatedArticles);
      }
    } catch (err) {
      console.error('Error adding article:', err);
      throw err;
    }
  };

  const updateArticle = async (id: string, updatedArticle: Partial<NewsArticle>) => {
    try {
      const { data, error: updateError } = await supabase
        .from('news_articles')
        .update({ ...updatedArticle, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();

      if (updateError) throw updateError;
      if (data) {
        const updatedArticles = articles.map(article => (article.id === id ? data : article));
        setArticles(updatedArticles);
        setCachedArticles(updatedArticles);
      }
    } catch (err) {
      console.error('Error updating article:', err);
      throw err;
    }
  };

  const deleteArticle = async (id: string) => {
    try {
      const { error: deleteError } = await supabase
        .from('news_articles')
        .delete()
        .eq('id', id);

      if (deleteError) throw deleteError;
      const updatedArticles = articles.filter(article => article.id !== id);
      setArticles(updatedArticles);
      setCachedArticles(updatedArticles);
    } catch (err) {
      console.error('Error deleting article:', err);
      throw err;
    }
  };

  const getArticle = (id: string): NewsArticle | undefined => {
    return articles.find(article => article.id === id);
  };

  const getLatestArticles = (limit: number = 3): NewsArticle[] => {
    return articles
      .sort((a, b) => new Date(b.published_date).getTime() - new Date(a.published_date).getTime())
      .slice(0, limit);
  };

  const getArticlesByKeyword = (keyword: string): NewsArticle[] => {
    return articles.filter(article =>
      article.keywords.some(k => k.toLowerCase().includes(keyword.toLowerCase()))
    );
  };

  const refreshArticles = async () => {
    await fetchArticles(true);
  };

  const value: NewsContextType = {
    articles,
    loading,
    error,
    addArticle,
    updateArticle,
    deleteArticle,
    getArticle,
    getLatestArticles,
    getArticlesByKeyword,
    refreshArticles,
  };

  return (
    <NewsContext.Provider value={value}>
      {children}
    </NewsContext.Provider>
  );
};
