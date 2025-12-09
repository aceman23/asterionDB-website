import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Edit, Trash2, Eye, Calendar, User, BarChart3, FileText, Newspaper, Twitter, RefreshCw, Linkedin, LogOut, Users, Shield } from 'lucide-react';
import { useBlog, BlogPost } from '../contexts/BlogContext';
import { useNews } from '../contexts/NewsContext';
import { useAuth } from '../contexts/AuthContext';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { signOut, user } = useAuth();
  const { posts, deletePost } = useBlog();
  const { articles, deleteArticle } = useNews();
  const [selectedTab, setSelectedTab] = useState<'posts' | 'news' | 'analytics' | 'twitter' | 'linkedin' | 'admins'>('posts');
  const [twitterLoading, setTwitterLoading] = useState(false);
  const [twitterMessage, setTwitterMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [tweetCount, setTweetCount] = useState(0);
  const [linkedinLoading, setLinkedinLoading] = useState(false);
  const [linkedinMessage, setLinkedinMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [linkedinPostCount, setLinkedinPostCount] = useState(0);
  const [adminUsers, setAdminUsers] = useState<Array<{ id: string; email: string; created_at: string; created_by: string }>>([]);
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [adminMessage, setAdminMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const publishedPosts = posts.filter(post => post.status === 'published');
  const draftPosts = posts.filter(post => post.status === 'draft');

  React.useEffect(() => {
    loadTweetCount();
    loadLinkedinPostCount();
    loadAdminUsers();
  }, []);

  const loadTweetCount = async () => {
    try {
      const { count } = await supabase
        .from('tweets_cache')
        .select('*', { count: 'exact', head: true });
      setTweetCount(count || 0);
    } catch (error) {
      console.error('Error loading tweet count:', error);
    }
  };

  const loadLinkedinPostCount = async () => {
    try {
      const { count } = await supabase
        .from('linkedin_posts_cache')
        .select('*', { count: 'exact', head: true });
      setLinkedinPostCount(count || 0);
    } catch (error) {
      console.error('Error loading LinkedIn post count:', error);
    }
  };

  const loadAdminUsers = async () => {
    try {
      const { data, error } = await supabase
        .from('admin_users')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setAdminUsers(data || []);
    } catch (error) {
      console.error('Error loading admin users:', error);
    }
  };

  const addAdminUser = async () => {
    if (!newAdminEmail.trim()) {
      setAdminMessage({ type: 'error', text: 'Please enter an email address' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(newAdminEmail)) {
      setAdminMessage({ type: 'error', text: 'Please enter a valid email address' });
      return;
    }

    try {
      const { error } = await supabase
        .from('admin_users')
        .insert([
          {
            email: newAdminEmail.toLowerCase().trim(),
            created_by: user?.email || ''
          }
        ]);

      if (error) {
        if (error.code === '23505') {
          setAdminMessage({ type: 'error', text: 'This user is already an admin' });
        } else {
          throw error;
        }
      } else {
        setAdminMessage({ type: 'success', text: 'Admin user added successfully' });
        setNewAdminEmail('');
        await loadAdminUsers();
      }
    } catch (error) {
      console.error('Error adding admin user:', error);
      setAdminMessage({ type: 'error', text: 'Failed to add admin user' });
    }
  };

  const deleteAdminUser = async (id: string, email: string) => {
    if (email === user?.email) {
      setAdminMessage({ type: 'error', text: 'You cannot remove yourself as an admin' });
      return;
    }

    if (window.confirm(`Are you sure you want to remove ${email} as an admin?`)) {
      try {
        const { error } = await supabase
          .from('admin_users')
          .delete()
          .eq('id', id);

        if (error) throw error;

        setAdminMessage({ type: 'success', text: 'Admin user removed successfully' });
        await loadAdminUsers();
      } catch (error) {
        console.error('Error deleting admin user:', error);
        setAdminMessage({ type: 'error', text: 'Failed to remove admin user' });
      }
    }
  };

  const handleFetchTweets = async () => {
    setTwitterLoading(true);
    setTwitterMessage(null);

    try {
      const response = await fetch(
        `${supabaseUrl}/functions/v1/fetch-tweets?username=dbAsterion&max_results=10`,
        {
          headers: {
            'Authorization': `Bearer ${supabaseAnonKey}`,
          },
        }
      );

      const result = await response.json();

      if (response.ok) {
        setTwitterMessage({
          type: 'success',
          text: `Successfully cached ${result.cached} tweets!`
        });
        await loadTweetCount();
      } else {
        setTwitterMessage({
          type: 'error',
          text: result.error || 'Failed to fetch tweets'
        });
      }
    } catch (error) {
      setTwitterMessage({
        type: 'error',
        text: 'Network error. Please try again.'
      });
    } finally {
      setTwitterLoading(false);
    }
  };

  const handleFetchLinkedinPosts = async () => {
    setLinkedinLoading(true);
    setLinkedinMessage(null);

    try {
      const response = await fetch(
        `${supabaseUrl}/functions/v1/fetch-linkedin-posts?company_id=95262774&max_results=10`,
        {
          headers: {
            'Authorization': `Bearer ${supabaseAnonKey}`,
          },
        }
      );

      const result = await response.json();

      if (response.ok) {
        setLinkedinMessage({
          type: 'success',
          text: `Successfully cached ${result.cached} LinkedIn posts!`
        });
        await loadLinkedinPostCount();
      } else {
        setLinkedinMessage({
          type: 'error',
          text: result.error || 'Failed to fetch LinkedIn posts'
        });
      }
    } catch (error) {
      setLinkedinMessage({
        type: 'error',
        text: 'Network error. Please try again.'
      });
    } finally {
      setLinkedinLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const handleDeletePost = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await deletePost(id);
      } catch (error) {
        alert('Failed to delete post. Please try again.');
      }
    }
  };

  const handleDeleteArticle = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this article?')) {
      try {
        await deleteArticle(id);
      } catch (error) {
        alert('Failed to delete article. Please try again.');
      }
    }
  };

  const getStatusBadge = (status: BlogPost['status']) => {
    if (status === 'published') {
      return <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">Published</span>;
    }
    return <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-medium">Draft</span>;
  };

  const handleLogout = async () => {
    await signOut();
    navigate('/login');
  };

  const currentDate = new Date();
  const monthYear = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const userName = user?.email?.split('@')[0] || 'User';

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
              <div className="flex items-center space-x-3">
                <span className="text-gray-600">Welcome back, {userName}</span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  <User className="w-3 h-3 mr-1" />
                  Admin
                </span>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="inline-flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium shadow-sm"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        {/* Monthly Statistics */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Monthly Statistics</h2>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
            <div className="flex items-center mb-6">
              <Calendar className="w-5 h-5 text-green-600 mr-2" />
              <span className="text-lg font-semibold text-gray-900">{monthYear}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="border-l-4 border-blue-500 bg-white pl-4 py-3">
                <p className="text-sm text-gray-600 mb-1">Blog Posts</p>
                <div className="flex items-center justify-between">
                  <p className="text-4xl font-bold text-gray-900">{posts.length}</p>
                  <FileText className="w-8 h-8 text-blue-400" />
                </div>
              </div>

              <div className="border-l-4 border-green-500 bg-white pl-4 py-3">
                <p className="text-sm text-gray-600 mb-1">News Articles</p>
                <div className="flex items-center justify-between">
                  <p className="text-4xl font-bold text-gray-900">{articles.length}</p>
                  <Newspaper className="w-8 h-8 text-green-400" />
                </div>
              </div>

              <div className="border-l-4 border-purple-500 bg-white pl-4 py-3">
                <p className="text-sm text-gray-600 mb-1">Published Posts</p>
                <div className="flex items-center justify-between">
                  <p className="text-4xl font-bold text-gray-900">{publishedPosts.length}</p>
                  <Eye className="w-8 h-8 text-purple-400" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <nav className="flex border-b border-gray-200 px-6 overflow-x-auto">
            <button
              onClick={() => setSelectedTab('posts')}
              className={`py-4 px-4 border-b-2 font-medium text-sm transition-colors flex items-center whitespace-nowrap ${
                selectedTab === 'posts'
                  ? 'border-green-600 text-green-700'
                  : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
              }`}
            >
              <FileText className="w-4 h-4 mr-2" />
              Blog Posts ({posts.length})
            </button>
            <button
              onClick={() => setSelectedTab('news')}
              className={`py-4 px-4 border-b-2 font-medium text-sm transition-colors flex items-center whitespace-nowrap ${
                selectedTab === 'news'
                  ? 'border-green-600 text-green-700'
                  : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
              }`}
            >
              <Newspaper className="w-4 h-4 mr-2" />
              News ({articles.length})
            </button>
            <button
              onClick={() => setSelectedTab('twitter')}
              className={`py-4 px-4 border-b-2 font-medium text-sm transition-colors flex items-center whitespace-nowrap ${
                selectedTab === 'twitter'
                  ? 'border-green-600 text-green-700'
                  : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
              }`}
            >
              <Twitter className="w-4 h-4 mr-2" />
              Twitter ({tweetCount})
            </button>
            <button
              onClick={() => setSelectedTab('linkedin')}
              className={`py-4 px-4 border-b-2 font-medium text-sm transition-colors flex items-center whitespace-nowrap ${
                selectedTab === 'linkedin'
                  ? 'border-green-600 text-green-700'
                  : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
              }`}
            >
              <Linkedin className="w-4 h-4 mr-2" />
              LinkedIn ({linkedinPostCount})
            </button>
            <button
              onClick={() => setSelectedTab('analytics')}
              className={`py-4 px-4 border-b-2 font-medium text-sm transition-colors flex items-center whitespace-nowrap ${
                selectedTab === 'analytics'
                  ? 'border-green-600 text-green-700'
                  : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
              }`}
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              Analytics
            </button>
            <button
              onClick={() => setSelectedTab('admins')}
              className={`py-4 px-4 border-b-2 font-medium text-sm transition-colors flex items-center whitespace-nowrap ${
                selectedTab === 'admins'
                  ? 'border-green-600 text-green-700'
                  : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
              }`}
            >
              <Shield className="w-4 h-4 mr-2" />
              Admin Users ({adminUsers.length})
            </button>
          </nav>

          {/* Posts Management */}
          {selectedTab === 'posts' && (
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-gray-900">All Blog Posts</h3>
                <Link
                  to="/admin/blog/new"
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-sm"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  New Post
                </Link>
              </div>

              {posts.length === 0 ? (
                <div className="text-center py-12">
                  <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No blog posts yet.</p>
                </div>
              ) : (
                <div className="overflow-x-auto border border-gray-200 rounded-lg">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Title
                        </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Category
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {posts.map((post) => (
                      <tr key={post.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900">{post.title}</div>
                            <div className="text-sm text-gray-500 flex items-center mt-1">
                              <User className="w-3 h-3 mr-1" />
                              {post.author}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {getStatusBadge(post.status)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {post.category}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          {formatDate(post.publishedDate)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center space-x-2">
                            {post.status === 'published' && (
                              <Link
                                to={`/blog/${post.slug}`}
                                className="text-blue-600 hover:text-blue-900 transition-colors"
                                title="View Post"
                              >
                                <Eye className="w-4 h-4" />
                              </Link>
                            )}
                            <Link
                              to={`/admin/blog/edit/${post.id}`}
                              className="text-green-600 hover:text-green-900 transition-colors"
                              title="Edit Post"
                            >
                              <Edit className="w-4 h-4" />
                            </Link>
                            <button
                              onClick={() => handleDeletePost(post.id)}
                              className="text-red-600 hover:text-red-900 transition-colors"
                              title="Delete Post"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* News Management */}
        {selectedTab === 'news' && (
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-gray-900">All News Articles</h3>
              <Link
                to="/admin/news/new"
                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-sm"
              >
                <Plus className="w-4 h-4 mr-2" />
                New Article
              </Link>
            </div>

            {articles.length === 0 ? (
              <div className="text-center py-12">
                <Newspaper className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No news articles yet.</p>
              </div>
            ) : (
              <div className="overflow-x-auto border border-gray-200 rounded-lg">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Title
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Keywords
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {articles.map((article) => (
                      <tr key={article.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div>
                            <div className="text-sm font-medium text-gray-900">{article.title}</div>
                            <div className="text-sm text-gray-500 flex items-center mt-1">
                              <User className="w-3 h-3 mr-1" />
                              {article.author}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex flex-wrap gap-1">
                            {article.keywords.slice(0, 2).map(keyword => (
                              <span
                                key={keyword}
                                className="inline-block px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded"
                              >
                                {keyword}
                              </span>
                            ))}
                            {article.keywords.length > 2 && (
                              <span className="text-xs text-gray-500">
                                +{article.keywords.length - 2}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          {formatDate(article.published_date)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center space-x-2">
                            <Link
                              to={`/admin/news/edit/${article.id}`}
                              className="text-green-600 hover:text-green-900 transition-colors"
                              title="Edit Article"
                            >
                              <Edit className="w-4 h-4" />
                            </Link>
                            <button
                              onClick={() => handleDeleteArticle(article.id)}
                              className="text-red-600 hover:text-red-900 transition-colors"
                              title="Delete Article"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

          {/* Twitter Feed Management */}
          {selectedTab === 'twitter' && (
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg leading-6 font-medium text-gray-900 mb-2">Twitter Feed Cache</h3>
                  <p className="text-sm text-gray-600">
                    Manage cached tweets from @dbAsterion displayed on the homepage
                  </p>
                </div>
                <button
                  onClick={handleFetchTweets}
                  disabled={twitterLoading}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {twitterLoading ? (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                      Fetching...
                    </>
                  ) : (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Fetch Latest Tweets
                    </>
                  )}
                </button>
              </div>

              {twitterMessage && (
                <div
                  className={`mb-6 p-4 rounded-md ${
                    twitterMessage.type === 'success'
                      ? 'bg-green-50 border border-green-200 text-green-800'
                      : 'bg-red-50 border border-red-200 text-red-800'
                  }`}
                >
                  {twitterMessage.text}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border border-blue-200">
                  <div className="flex items-center">
                    <Twitter className="w-10 h-10 text-blue-600" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Cached Tweets</p>
                      <p className="text-3xl font-bold text-gray-900">{tweetCount}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 border border-green-200">
                  <div className="flex items-center">
                    <User className="w-10 h-10 text-green-600" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Account</p>
                      <p className="text-xl font-bold text-gray-900">@dbAsterion</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 border border-purple-200">
                  <div className="flex items-center">
                    <Eye className="w-10 h-10 text-purple-600" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Display Limit</p>
                      <p className="text-3xl font-bold text-gray-900">3</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h4 className="text-md font-semibold text-gray-900 mb-3 flex items-center">
                  <Twitter className="w-5 h-5 mr-2 text-blue-600" />
                  How to Setup Twitter API
                </h4>
                <div className="space-y-2 text-sm text-gray-700">
                  <p className="font-medium">To fetch tweets automatically, you need to configure the Twitter API:</p>
                  <ol className="list-decimal list-inside space-y-2 ml-2">
                    <li>Get your Twitter API Bearer Token from the <a href="https://developer.twitter.com/en/portal/dashboard" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Twitter Developer Portal</a></li>
                    <li>Add it as a secret in your Supabase project dashboard</li>
                    <li>Secret name: <code className="bg-gray-200 px-2 py-1 rounded text-xs font-mono">TWITTER_BEARER_TOKEN</code></li>
                    <li>Click "Fetch Latest Tweets" above to populate the cache</li>
                  </ol>
                  <p className="mt-4 text-xs text-gray-600">
                    For detailed instructions, see the <code className="bg-gray-200 px-1 py-0.5 rounded">TWITTER_FEED_SETUP.md</code> file in your project root.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* LinkedIn Feed Management */}
          {selectedTab === 'linkedin' && (
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg leading-6 font-medium text-gray-900 mb-2">LinkedIn Feed Cache</h3>
                  <p className="text-sm text-gray-600">
                    Manage cached posts from LinkedIn displayed on the homepage
                  </p>
                </div>
                <button
                  onClick={handleFetchLinkedinPosts}
                  disabled={linkedinLoading}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {linkedinLoading ? (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                      Fetching...
                    </>
                  ) : (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Fetch Latest Posts
                    </>
                  )}
                </button>
              </div>

              {linkedinMessage && (
                <div
                  className={`mb-6 p-4 rounded-md ${
                    linkedinMessage.type === 'success'
                      ? 'bg-green-50 border border-green-200 text-green-800'
                      : 'bg-red-50 border border-red-200 text-red-800'
                  }`}
                >
                  {linkedinMessage.text}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border border-blue-200">
                  <div className="flex items-center">
                    <Linkedin className="w-10 h-10 text-blue-600" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Cached Posts</p>
                      <p className="text-3xl font-bold text-gray-900">{linkedinPostCount}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 border border-green-200">
                  <div className="flex items-center">
                    <User className="w-10 h-10 text-green-600" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Company</p>
                      <p className="text-xl font-bold text-gray-900">AsterionDB</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 border border-purple-200">
                  <div className="flex items-center">
                    <Eye className="w-10 h-10 text-purple-600" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Display Limit</p>
                      <p className="text-3xl font-bold text-gray-900">4</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h4 className="text-md font-semibold text-gray-900 mb-3 flex items-center">
                  <Linkedin className="w-5 h-5 mr-2 text-blue-600" />
                  How to Setup LinkedIn API
                </h4>
                <div className="space-y-2 text-sm text-gray-700">
                  <p className="font-medium">To fetch posts automatically, you need to configure the LinkedIn API:</p>
                  <ol className="list-decimal list-inside space-y-2 ml-2">
                    <li>Create a LinkedIn App in the <a href="https://www.linkedin.com/developers/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">LinkedIn Developers Portal</a></li>
                    <li>Get your Access Token from the app credentials</li>
                    <li>Add it as a secret in your Supabase project dashboard</li>
                    <li>Secret name: <code className="bg-gray-200 px-2 py-1 rounded text-xs font-mono">LINKEDIN_ACCESS_TOKEN</code></li>
                    <li>Click "Fetch Latest Posts" above to populate the cache</li>
                  </ol>
                  <p className="mt-4 text-xs text-gray-600">
                    Note: LinkedIn API requires proper app authentication and permissions for organization posts.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Analytics */}
          {selectedTab === 'analytics' && (
            <div className="p-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">Blog Analytics</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-lg p-6">
                  <h4 className="text-md font-semibold text-gray-900 mb-4">Posts by Category</h4>
                  <div className="space-y-3">
                    {Object.entries(
                      posts.reduce((acc, post) => {
                        acc[post.category] = (acc[post.category] || 0) + 1;
                        return acc;
                      }, {} as Record<string, number>)
                    ).map(([category, count]) => (
                      <div key={category} className="flex justify-between items-center">
                        <span className="text-gray-700">{category}</span>
                        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
                          {count}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-6">
                  <h4 className="text-md font-semibold text-gray-900 mb-4">Recent Activity</h4>
                  <div className="space-y-3">
                    {posts
                      .sort((a, b) => new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime())
                      .slice(0, 5)
                      .map((post) => (
                        <div key={post.id} className="flex justify-between items-center">
                          <span className="text-gray-700 text-sm truncate mr-2">{post.title}</span>
                          <span className="text-xs text-gray-500">{formatDate(post.publishedDate)}</span>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Admin Users Management */}
          {selectedTab === 'admins' && (
            <div className="p-6">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Manage Admin Users</h3>
                <p className="text-sm text-gray-600">
                  Add or remove users who can access the admin dashboard
                </p>
              </div>

              {adminMessage && (
                <div
                  className={`mb-6 p-4 rounded-md ${
                    adminMessage.type === 'success'
                      ? 'bg-green-50 border border-green-200 text-green-800'
                      : 'bg-red-50 border border-red-200 text-red-800'
                  }`}
                >
                  {adminMessage.text}
                </div>
              )}

              <div className="bg-gray-50 rounded-lg p-6 mb-6 border border-gray-200">
                <h4 className="text-md font-semibold text-gray-900 mb-4 flex items-center">
                  <Users className="w-5 h-5 mr-2 text-blue-600" />
                  Add New Admin User
                </h4>
                <div className="flex gap-3">
                  <input
                    type="email"
                    value={newAdminEmail}
                    onChange={(e) => setNewAdminEmail(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addAdminUser()}
                    placeholder="Enter email address"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  <button
                    onClick={addAdminUser}
                    className="inline-flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-sm"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Admin
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  The user must have an account to access the admin dashboard
                </p>
              </div>

              {adminUsers.length === 0 ? (
                <div className="text-center py-12">
                  <Shield className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No admin users found.</p>
                  <p className="text-sm text-gray-500 mt-2">Add the first admin user above to get started.</p>
                </div>
              ) : (
                <div className="overflow-x-auto border border-gray-200 rounded-lg">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Email
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Added By
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Date Added
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {adminUsers.map((admin) => (
                        <tr key={admin.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <User className="w-4 h-4 text-gray-400 mr-2" />
                              <span className="text-sm font-medium text-gray-900">{admin.email}</span>
                              {admin.email === user?.email && (
                                <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">
                                  You
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                            {admin.created_by || 'System'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 flex items-center">
                            <Calendar className="w-4 h-4 mr-1" />
                            {formatDate(admin.created_at)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            {admin.email !== user?.email ? (
                              <button
                                onClick={() => deleteAdminUser(admin.id, admin.email)}
                                className="text-red-600 hover:text-red-900 transition-colors flex items-center"
                                title="Remove Admin"
                              >
                                <Trash2 className="w-4 h-4 mr-1" />
                                Remove
                              </button>
                            ) : (
                              <span className="text-gray-400">Cannot remove self</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="text-sm font-semibold text-gray-900 mb-2 flex items-center">
                  <Shield className="w-4 h-4 mr-2 text-blue-600" />
                  Important Notes
                </h4>
                <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
                  <li>Admin users have full access to create, edit, and delete all content</li>
                  <li>Users must have an existing account to become admins</li>
                  <li>You cannot remove yourself from the admin list</li>
                  <li>Changes take effect immediately</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;