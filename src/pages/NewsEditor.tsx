import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Save, Eye, ArrowLeft } from 'lucide-react';
import { useNews, NewsArticle } from '../contexts/NewsContext';

const NewsEditor: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { articles, addArticle, updateArticle } = useNews();
  const isEditing = id !== 'new';
  const existingArticle = isEditing ? articles.find(article => article.id === id) : null;

  const [formData, setFormData] = useState<Omit<NewsArticle, 'id' | 'created_at' | 'updated_at'>>({
    title: '',
    content: '',
    excerpt: '',
    keywords: [],
    published_date: new Date().toISOString().split('T')[0],
    author: '',
    image_url: '',
    external_url: '',
    source: ''
  });

  const [keywordInput, setKeywordInput] = useState('');
  const [preview, setPreview] = useState(false);
  const [saving, setSaving] = useState(false);

  const recommendedKeywords = [
    'AsterionDB',
    'Security',
    'File Systems',
    'AI Data Labeling',
    'RAG',
    'Artificial Intelligence',
    'Oracle Cloud',
    'Oracle Database',
    'Data Provenance',
    'Compliance',
    'Zero-Trust',
    'Database Security',
    'LLM',
    'Generative AI',
    'HIPAA',
    'Data Governance'
  ];

  useEffect(() => {
    if (existingArticle) {
      setFormData({
        title: existingArticle.title,
        content: existingArticle.content,
        excerpt: existingArticle.excerpt,
        keywords: existingArticle.keywords,
        published_date: existingArticle.published_date.split('T')[0],
        author: existingArticle.author,
        image_url: existingArticle.image_url || '',
        external_url: existingArticle.external_url || '',
        source: existingArticle.source || ''
      });
    }
  }, [existingArticle]);

  const handleInputChange = (field: keyof typeof formData, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAddKeyword = (keyword: string) => {
    if (keyword.trim() && !formData.keywords.includes(keyword.trim())) {
      setFormData(prev => ({
        ...prev,
        keywords: [...prev.keywords, keyword.trim()]
      }));
      setKeywordInput('');
    }
  };

  const handleKeywordInput = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && keywordInput.trim()) {
      e.preventDefault();
      handleAddKeyword(keywordInput);
    }
  };

  const handleRemoveKeyword = (keywordToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      keywords: prev.keywords.filter(keyword => keyword !== keywordToRemove)
    }));
  };

  const handleSave = async () => {
    if (!formData.title || !formData.content || !formData.excerpt || !formData.author) {
      alert('Please fill in all required fields (Title, Content, Excerpt, and Author)');
      return;
    }

    try {
      setSaving(true);
      if (isEditing && id) {
        await updateArticle(id, formData);
      } else {
        await addArticle(formData);
      }
      navigate('/admin');
    } catch (error) {
      console.error('Error saving article:', error);
      alert('Failed to save article. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const renderPreview = (content: string) => {
    return content
      .split('\n')
      .map((line, index) => {
        if (line.startsWith('# ')) {
          return <h1 key={index} className="text-3xl font-bold text-gray-900 mb-4 mt-6 first:mt-0">{line.substring(2)}</h1>;
        }
        if (line.startsWith('## ')) {
          return <h2 key={index} className="text-2xl font-bold text-gray-900 mb-3 mt-5">{line.substring(3)}</h2>;
        }
        if (line.startsWith('### ')) {
          return <h3 key={index} className="text-xl font-bold text-gray-900 mb-2 mt-4">{line.substring(4)}</h3>;
        }
        if (line.startsWith('- ')) {
          return <li key={index} className="mb-1 text-gray-700">{line.substring(2)}</li>;
        }
        if (line.trim() === '') {
          return <br key={index} />;
        }
        return <p key={index} className="text-gray-700 mb-3 leading-relaxed">{line}</p>;
      });
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link to="/admin" className="flex items-center text-gray-600 hover:text-gray-900 transition-colors mr-4">
                <ArrowLeft className="w-4 h-4 mr-1" />
                Back to Admin
              </Link>
              <h1 className="text-xl font-bold text-gray-900">
                {isEditing ? 'Edit News Article' : 'New News Article'}
              </h1>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setPreview(!preview)}
                className="flex items-center px-3 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <Eye className="w-4 h-4 mr-1" />
                {preview ? 'Edit' : 'Preview'}
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="bg-blue-700 text-white px-4 py-2 rounded-md hover:bg-blue-800 transition-colors font-medium flex items-center disabled:opacity-50"
              >
                <Save className="w-4 h-4 mr-1" />
                {saving ? 'Saving...' : 'Save Article'}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3">
            <div className="bg-white shadow rounded-lg">
              <div className="p-6">
                {!preview ? (
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Title *</label>
                      <input
                        type="text"
                        value={formData.title}
                        onChange={(e) => handleInputChange('title', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter article title..."
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Excerpt *</label>
                      <textarea
                        value={formData.excerpt}
                        onChange={(e) => handleInputChange('excerpt', e.target.value)}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Brief description of the article..."
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Content *</label>
                      <textarea
                        value={formData.content}
                        onChange={(e) => handleInputChange('content', e.target.value)}
                        rows={20}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
                        placeholder="Write your article content here... You can use markdown formatting."
                      />
                    </div>
                  </div>
                ) : (
                  <div className="prose max-w-none">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">{formData.title}</h1>
                    <p className="text-lg text-gray-600 mb-6 italic">{formData.excerpt}</p>
                    <div className="border-t border-gray-200 pt-6">
                      {renderPreview(formData.content)}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white shadow rounded-lg p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Author *</label>
                <input
                  type="text"
                  value={formData.author}
                  onChange={(e) => handleInputChange('author', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Author name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Publish Date</label>
                <input
                  type="date"
                  value={formData.published_date}
                  onChange={(e) => handleInputChange('published_date', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Image URL</label>
                <input
                  type="text"
                  value={formData.image_url}
                  onChange={(e) => handleInputChange('image_url', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">External URL</label>
                <input
                  type="text"
                  value={formData.external_url}
                  onChange={(e) => handleInputChange('external_url', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="https://example.com/article"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Source</label>
                <select
                  value={formData.source}
                  onChange={(e) => handleInputChange('source', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select source...</option>
                  <option value="Press Release">Press Release</option>
                  <option value="TechCrunch">TechCrunch</option>
                  <option value="CIO Bulletin">CIO Bulletin</option>
                  <option value="Google Technology News">Google Technology News</option>
                  <option value="Industry News">Industry News</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Keywords</label>
                <input
                  type="text"
                  value={keywordInput}
                  onChange={(e) => setKeywordInput(e.target.value)}
                  onKeyDown={handleKeywordInput}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Type and press Enter"
                />

                <div className="mt-3">
                  <p className="text-xs text-gray-500 mb-2">Recommended keywords:</p>
                  <div className="flex flex-wrap gap-1">
                    {recommendedKeywords.map(keyword => (
                      <button
                        key={keyword}
                        onClick={() => handleAddKeyword(keyword)}
                        disabled={formData.keywords.includes(keyword)}
                        className="text-xs px-2 py-1 rounded border border-gray-300 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        + {keyword}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-1 mt-3">
                  {formData.keywords.map(keyword => (
                    <span
                      key={keyword}
                      className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                    >
                      {keyword}
                      <button
                        onClick={() => handleRemoveKeyword(keyword)}
                        className="ml-1 text-blue-600 hover:text-blue-800"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsEditor;
