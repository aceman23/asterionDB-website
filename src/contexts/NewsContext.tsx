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

export const NewsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchArticles = async () => {
    try {
      setLoading(true);
      setError(null);
      const { data, error: fetchError } = await supabase
        .from('news_articles')
        .select('*')
        .order('published_date', { ascending: false });

      if (fetchError) throw fetchError;
      setArticles(data || []);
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
        setArticles(prev => [data, ...prev]);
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
        setArticles(prev =>
          prev.map(article => (article.id === id ? data : article))
        );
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
      setArticles(prev => prev.filter(article => article.id !== id));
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
    await fetchArticles();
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
