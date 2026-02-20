import React, { useState, useEffect } from 'react';
import { Calendar, User, ExternalLink, Search, Twitter, Linkedin, ChevronLeft, ChevronRight } from 'lucide-react';
import { useNews } from '../contexts/NewsContext';
import { TwitterFeed } from '../components/TwitterFeed';
import { LinkedInFeed } from '../components/LinkedInFeed';

const NewsPage: React.FC = () => {
  const { articles, loading, error } = useNews();
  const [selectedKeyword, setSelectedKeyword] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [slideDirection, setSlideDirection] = useState<'left' | 'right' | null>(null);
  const [filterType, setFilterType] = useState<'all' | 'press-release' | 'industry'>('all');

  const articlesPerPage = 9;

  const asterionDBKeywords = [
    'Oracle',
    'Cloud Computing',
    'Graph Database',
    'File Storage',
    'Database',
    'Quantum Computing',
    'Security',
    'Cybersecurity',
    'AI'
  ];

  const relevantArticles = articles.filter(article => {
    return article.keywords.some(keyword =>
      asterionDBKeywords.some(dbKeyword =>
        keyword.toLowerCase().includes(dbKeyword.toLowerCase())
      )
    );
  });

  const allKeywords = Array.from(
    new Set(relevantArticles.flatMap(article => article.keywords))
  ).sort();

  const filteredArticles = relevantArticles.filter(article => {
    const matchesKeyword = !selectedKeyword || article.keywords.includes(selectedKeyword);
    const matchesSearch = !searchQuery ||
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'all' ||
      (filterType === 'press-release' && article.source === 'Press Release') ||
      (filterType === 'industry' && article.source !== 'Press Release');
    return matchesKeyword && matchesSearch && matchesType;
  }).sort((a, b) => new Date(b.published_date).getTime() - new Date(a.published_date).getTime());

  const totalPages = Math.ceil(filteredArticles.length / articlesPerPage);
  const startIndex = (currentPage - 1) * articlesPerPage;
  const endIndex = startIndex + articlesPerPage;
  const currentArticles = filteredArticles.slice(startIndex, endIndex);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedKeyword, searchQuery, filterType]);

  useEffect(() => {
    if (slideDirection) {
      const timer = setTimeout(() => setSlideDirection(null), 300);
      return () => clearTimeout(timer);
    }
  }, [slideDirection]);

  const handlePageChange = (newPage: number) => {
    if (newPage < currentPage) {
      setSlideDirection('right');
    } else {
      setSlideDirection('left');
    }
    setCurrentPage(newPage);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-gray-50">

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
        <div className="mb-6 flex gap-3">
          <button
            onClick={() => setFilterType('all')}
            className={`px-6 py-2.5 rounded-md text-sm font-semibold transition-colors ${
              filterType === 'all'
                ? 'bg-blue-700 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
            }`}
          >
            All News
          </button>
          <button
            onClick={() => setFilterType('press-release')}
            className={`px-6 py-2.5 rounded-md text-sm font-semibold transition-colors ${
              filterType === 'press-release'
                ? 'bg-blue-700 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
            }`}
          >
            Press Releases
          </button>
          <button
            onClick={() => setFilterType('industry')}
            className={`px-6 py-2.5 rounded-md text-sm font-semibold transition-colors ${
              filterType === 'industry'
                ? 'bg-blue-700 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
            }`}
          >
            Industry News
          </button>
        </div>

        <div className="mb-8 flex justify-between items-center">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex gap-2 ml-4">
            <button
              onClick={() => setSelectedKeyword('')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                !selectedKeyword
                  ? 'bg-blue-700 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
              }`}
            >
              All
            </button>
            {allKeywords.slice(0, 5).map(keyword => (
              <button
                key={keyword}
                onClick={() => setSelectedKeyword(keyword)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  selectedKeyword === keyword
                    ? 'bg-blue-700 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                }`}
              >
                {keyword}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <h2 className="text-3xl font-bold text-gray-900">Industry News</h2>
          </div>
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
            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <p className="text-gray-600">No articles found matching your criteria.</p>
              {(selectedKeyword || searchQuery || filterType !== 'all') && (
                <button
                  onClick={() => {
                    setSelectedKeyword('');
                    setSearchQuery('');
                    setFilterType('all');
                  }}
                  className="mt-4 text-blue-700 hover:text-blue-800 font-medium"
                >
                  Clear filters
                </button>
              )}
            </div>
          ) : (
            <>
              <div className="relative overflow-hidden">
                <div
                  className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-300 ${
                    slideDirection === 'left'
                      ? 'animate-slide-in-left'
                      : slideDirection === 'right'
                      ? 'animate-slide-in-right'
                      : ''
                  }`}
                >
                  {currentArticles.map((article) => (
                    <article
                      key={article.id}
                      className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
                    >
                      {article.image_url && (
                        <img
                          src={article.image_url}
                          alt={article.title}
                          className="h-64 w-full object-cover"
                        />
                      )}
                      <div className="p-6">
                        <div className="flex flex-wrap gap-2 mb-3">
                          {article.keywords.slice(0, 3).map(keyword => (
                            <span
                              key={keyword}
                              className="inline-block px-3 py-1 text-sm font-medium bg-blue-100 text-blue-800 rounded"
                            >
                              {keyword}
                            </span>
                          ))}
                        </div>

                        <h3 className="text-2xl font-bold text-gray-900 mb-3 hover:text-blue-700 transition-colors">
                          {article.external_url ? (
                            <a
                              href={article.external_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center"
                            >
                              {article.title}
                              <ExternalLink className="w-4 h-4 ml-2 flex-shrink-0" />
                            </a>
                          ) : (
                            article.title
                          )}
                        </h3>

                        {article.external_url && article.external_url.endsWith('.pdf') && (
                          <a
                            href={article.external_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center text-sm font-medium text-blue-700 hover:text-blue-800 mb-3"
                          >
                            Download Full Press Release (PDF)
                            <ExternalLink className="w-3 h-3 ml-1" />
                          </a>
                        )}

                        <p className="text-gray-600 text-base mb-4 line-clamp-3">
                          {article.excerpt}
                        </p>

                        <div className="flex flex-col gap-2 text-sm text-gray-500">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <Calendar className="w-4 h-4 mr-2" />
                              {formatDate(article.published_date)}
                            </div>
                            {article.source && (
                              <span className="text-sm font-medium text-blue-700 bg-blue-50 px-3 py-1 rounded">
                                {article.source}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center">
                            <User className="w-4 h-4 mr-2" />
                            {article.author}
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              {totalPages > 1 && (
                <div className="mt-8 flex items-center justify-center gap-2">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="p-2 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    aria-label="Previous page"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <div className="flex gap-2">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <button
                        key={page}
                        onClick={() => handlePageChange(page)}
                        className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                          currentPage === page
                            ? 'bg-blue-700 text-white'
                            : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="p-2 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    aria-label="Next page"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        <div className="border-t border-gray-200 pt-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Social Media Updates</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Twitter className="w-6 h-6 text-blue-500" />
                <h3 className="text-2xl font-bold text-gray-900">Latest from X</h3>
              </div>
              <div className="space-y-4 mb-6">
                <TwitterFeed username="dbAsterion" limit={9} />
              </div>
              <div className="text-center">
                <a
                  href="https://twitter.com/dbAsterion"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-blue-700 hover:text-blue-800 font-semibold"
                >
                  Follow @dbAsterion
                  <ExternalLink className="w-4 h-4 ml-2" />
                </a>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-6">
                <Linkedin className="w-6 h-6 text-blue-700" />
                <h3 className="text-2xl font-bold text-gray-900">Latest from LinkedIn</h3>
              </div>
              <div className="space-y-4 mb-6">
                <LinkedInFeed companyName="AsterionDB" limit={9} />
              </div>
              <div className="text-center">
                <a
                  href="https://www.linkedin.com/company/asterion-db"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-blue-700 hover:text-blue-800 font-semibold"
                >
                  Follow on LinkedIn
                  <ExternalLink className="w-4 h-4 ml-2" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsPage;
