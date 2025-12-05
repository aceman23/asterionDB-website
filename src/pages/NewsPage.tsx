import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ExternalLink, Search, Twitter, Linkedin } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useNews } from '../contexts/NewsContext';
import { TwitterFeed } from '../components/TwitterFeed';
import { LinkedInFeed } from '../components/LinkedInFeed';

const NewsPage: React.FC = () => {
  const { articles, loading, error } = useNews();
  const [selectedKeyword, setSelectedKeyword] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');

  const allKeywords = Array.from(
    new Set(articles.flatMap(article => article.keywords))
  ).sort();

  const filteredArticles = articles.filter(article => {
    const matchesKeyword = !selectedKeyword || article.keywords.includes(selectedKeyword);
    const matchesSearch = !searchQuery ||
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesKeyword && matchesSearch;
  }).sort((a, b) => new Date(b.published_date).getTime() - new Date(a.published_date).getTime());

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="relative bg-gradient-to-br from-blue-800 via-teal-600 to-emerald-500 text-white py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <h1 className="text-5xl font-bold mb-6">Industry News & Insights</h1>
          <p className="text-xl text-blue-50 max-w-3xl">
            Stay updated with the latest trends in AI, database security, data provenance, and more.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-64 space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Search</h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Filter by Keyword</h3>
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedKeyword('')}
                  className={`w-full text-left px-3 py-2 rounded-md transition-colors ${
                    !selectedKeyword
                      ? 'bg-blue-700 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  All Articles ({articles.length})
                </button>
                {allKeywords.map(keyword => {
                  const count = articles.filter(a => a.keywords.includes(keyword)).length;
                  return (
                    <button
                      key={keyword}
                      onClick={() => setSelectedKeyword(keyword)}
                      className={`w-full text-left px-3 py-2 rounded-md transition-colors ${
                        selectedKeyword === keyword
                          ? 'bg-blue-700 text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-sm">{keyword}</span>
                        <span className="text-xs opacity-75">({count})</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          <main className="flex-1">
            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-700"></div>
                <p className="mt-4 text-gray-600">Loading articles...</p>
              </div>
            ) : error ? (
              <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
                <p className="text-red-800">{error}</p>
              </div>
            ) : filteredArticles.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <p className="text-gray-600 text-lg">No articles found matching your criteria.</p>
                {(selectedKeyword || searchQuery) && (
                  <button
                    onClick={() => {
                      setSelectedKeyword('');
                      setSearchQuery('');
                    }}
                    className="mt-4 text-blue-700 hover:text-blue-800 font-medium"
                  >
                    Clear filters
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-6">
                {filteredArticles.map((article) => (
                  <article
                    key={article.id}
                    className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
                  >
                    <div className="md:flex">
                      {article.image_url && (
                        <div className="md:w-64 md:flex-shrink-0">
                          <img
                            src={article.image_url}
                            alt={article.title}
                            className="h-48 w-full md:h-full object-cover"
                          />
                        </div>
                      )}
                      <div className="p-6 flex-1">
                        <div className="flex flex-wrap gap-2 mb-3">
                          {article.keywords.slice(0, 3).map(keyword => (
                            <span
                              key={keyword}
                              className="inline-block px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded"
                            >
                              {keyword}
                            </span>
                          ))}
                        </div>

                        <h2 className="text-2xl font-bold text-gray-900 mb-3 hover:text-blue-700 transition-colors">
                          {article.external_url ? (
                            <a
                              href={article.external_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center"
                            >
                              {article.title}
                              <ExternalLink className="w-4 h-4 ml-2" />
                            </a>
                          ) : (
                            article.title
                          )}
                        </h2>

                        <p className="text-gray-600 mb-4 line-clamp-2">
                          {article.excerpt}
                        </p>

                        <div className="flex items-center text-sm text-gray-500 space-x-4">
                          <div className="flex items-center">
                            <Calendar className="w-4 h-4 mr-1" />
                            {formatDate(article.published_date)}
                          </div>
                          <div className="flex items-center">
                            <User className="w-4 h-4 mr-1" />
                            {article.author}
                          </div>
                          {article.source && (
                            <div className="flex items-center">
                              <span className="text-xs font-medium text-blue-700 bg-blue-50 px-2 py-1 rounded">
                                {article.source}
                              </span>
                            </div>
                          )}
                        </div>

                        {article.external_url && (
                          <a
                            href={article.external_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center mt-4 text-blue-700 hover:text-blue-800 font-medium"
                          >
                            Read Full Article
                            <ExternalLink className="w-4 h-4 ml-1" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </main>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-16 mb-12">
          <section>
            <div className="flex items-center gap-3 mb-8">
              <Twitter className="w-8 h-8 text-blue-500" />
              <h2 className="text-3xl font-bold text-gray-900">Latest from X</h2>
            </div>
            <div className="bg-gray-50 rounded-lg shadow-lg p-6">
              <TwitterFeed username="dbAsterion" limit={3} />
            </div>
            <div className="text-center mt-6">
              <a
                href="https://twitter.com/dbAsterion"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-blue-700 hover:text-blue-800 font-semibold"
              >
                Follow @dbAsterion for more updates
                <ExternalLink className="w-4 h-4 ml-2" />
              </a>
            </div>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-8">
              <Linkedin className="w-8 h-8 text-blue-700" />
              <h2 className="text-3xl font-bold text-gray-900">Latest from LinkedIn</h2>
            </div>
            <div className="bg-gray-50 rounded-lg shadow-lg p-6">
              <LinkedInFeed companyName="AsterionDB" limit={3} />
            </div>
            <div className="text-center mt-6">
              <a
                href="https://www.linkedin.com/company/asterion-db"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-blue-700 hover:text-blue-800 font-semibold"
              >
                Follow AsterionDB on LinkedIn
                <ExternalLink className="w-4 h-4 ml-2" />
              </a>
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default NewsPage;
