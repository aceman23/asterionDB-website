import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Calendar, User, Tag, Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import { useBlog } from '../contexts/BlogContext';
import ShareButtons from '../components/ShareButtons';
import { canonicalForPath } from '../lib/seo';

const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { getPost, getPublishedPosts } = useBlog();
  
  if (!slug) {
    return <Navigate to="/blog" replace />;
  }
  
  const post = getPost(slug);
  const allPosts = getPublishedPosts();
  const currentIndex = allPosts.findIndex(p => p.slug === slug);
  const previousPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;
  const nextPost = currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : null;

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const shareUrl = canonicalForPath(`/blog/${post.slug}`);

  const formatDate = (dateString: string) => {
    return new Date(`${dateString}T00:00:00`).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getReadingTime = (content: string) => {
    const wordsPerMinute = 200;
    const words = content.trim().split(/\s+/).length;
    const minutes = Math.ceil(words / wordsPerMinute);
    return minutes;
  };

  const renderInlineMarkdown = (text: string) => {
    const parts: React.ReactNode[] = [];
    let remaining = text;
    let key = 0;

    while (remaining.length > 0) {
      const linkMatch = remaining.match(/\[([^\]]+)\]\(([^)]+)\)/);
      const boldMatch = remaining.match(/\*\*(.*?)\*\*/);

      const linkIndex = linkMatch ? remaining.indexOf(linkMatch[0]) : -1;
      const boldIndex = boldMatch ? remaining.indexOf(boldMatch[0]) : -1;

      let nextMatch: { index: number; length: number; node: React.ReactNode } | null = null;

      if (linkIndex >= 0 && (boldIndex < 0 || linkIndex <= boldIndex)) {
        const isExternal = linkMatch![2].startsWith('http');
        nextMatch = {
          index: linkIndex,
          length: linkMatch![0].length,
          node: isExternal ? (
            <a key={key++} href={linkMatch![2]} target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:text-blue-800 underline font-medium">{linkMatch![1]}</a>
          ) : (
            <a key={key++} href={linkMatch![2]} className="inline-flex items-center gap-2 bg-blue-700 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-blue-800 transition-colors mt-2">{linkMatch![1]}</a>
          ),
        };
      } else if (boldIndex >= 0) {
        nextMatch = {
          index: boldIndex,
          length: boldMatch![0].length,
          node: <strong key={key++} className="text-gray-900">{boldMatch![1]}</strong>,
        };
      }

      if (!nextMatch) {
        parts.push(remaining);
        break;
      }

      if (nextMatch.index > 0) {
        parts.push(remaining.substring(0, nextMatch.index));
      }
      parts.push(nextMatch.node);
      remaining = remaining.substring(nextMatch.index + nextMatch.length);
    }

    return parts;
  };

  const renderContent = (content: string) => {
    return content
      .split('\n')
      .map((line, index) => {
        if (line.startsWith('# ')) {
          return <h1 key={index} className="text-4xl font-bold text-gray-900 mb-6 mt-8 first:mt-0">{renderInlineMarkdown(line.substring(2))}</h1>;
        }
        if (line.startsWith('## ')) {
          return <h2 key={index} className="text-3xl font-bold text-gray-900 mb-4 mt-8">{renderInlineMarkdown(line.substring(3))}</h2>;
        }
        if (line.startsWith('### ')) {
          return <h3 key={index} className="text-2xl font-bold text-gray-900 mb-3 mt-6">{renderInlineMarkdown(line.substring(4))}</h3>;
        }
        if (line.startsWith('#### ')) {
          return <h4 key={index} className="text-xl font-bold text-gray-900 mb-2 mt-4">{renderInlineMarkdown(line.substring(5))}</h4>;
        }
        if (line.startsWith('- **') && line.includes('**:')) {
          const [, boldText, rest] = line.match(/- \*\*(.*?)\*\*: (.*)/) || [];
          if (boldText && rest) {
            return (
              <li key={index} className="mb-2">
                <strong className="text-gray-900">{boldText}:</strong> <span className="text-gray-700">{renderInlineMarkdown(rest)}</span>
              </li>
            );
          }
        }
        if (line.startsWith('- ')) {
          return <li key={index} className="mb-2 text-gray-700">{renderInlineMarkdown(line.substring(2))}</li>;
        }
        if (line.startsWith('1. ') || line.startsWith('2. ') || line.startsWith('3. ') || line.startsWith('4. ')) {
          return <li key={index} className="mb-2 text-gray-700">{renderInlineMarkdown(line.substring(3))}</li>;
        }
        if (line.trim() === '') {
          return <br key={index} />;
        }
        return <p key={index} className="text-gray-700 mb-4 leading-relaxed">{renderInlineMarkdown(line)}</p>;
      });
  };

  return (
    <div>
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 py-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/blog" className="flex items-center text-blue-700 hover:text-blue-800 transition-colors">
            <ChevronLeft className="w-4 h-4 mr-1" />
            Back to Blog
          </Link>
        </div>
      </nav>

      {/* Article Header */}
      <header className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center text-blue-200 mb-4">
              <Calendar className="w-5 h-5 mr-2" />
              <span>{formatDate(post.publishedDate)}</span>
              <span className="mx-3">•</span>
              <User className="w-5 h-5 mr-2" />
              <span>{post.author}</span>
              <span className="mx-3">•</span>
              <Clock className="w-5 h-5 mr-2" />
              <span>{getReadingTime(post.content)} min read</span>
            </div>
            
            <h1 className="text-5xl font-bold mb-6">{post.title}</h1>
            
            <div className="flex items-center justify-center space-x-2">
              <Tag className="w-4 h-4" />
              <span className="bg-blue-800 text-blue-100 px-3 py-1 rounded-full text-sm font-medium">
                {post.category}
              </span>
              {post.tags.map(tag => (
                <span key={tag} className="bg-blue-700 text-blue-100 px-3 py-1 rounded-full text-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Article Content */}
      <article className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {post.imageUrl && (
            <img
              src={post.imageUrl}
              alt={post.title}
              className="w-full max-h-[600px] object-contain rounded-lg shadow-lg mb-10 bg-gray-50"
            />
          )}
          <div className="pb-8 mb-8 border-b border-gray-200">
            <ShareButtons url={shareUrl} title={post.title} label="Share" />
          </div>
          <div className="prose prose-lg max-w-none">
            {renderContent(post.content)}
          </div>
          <div className="mt-12 pt-8 border-t border-gray-200">
            <ShareButtons url={shareUrl} title={post.title} />
          </div>
        </div>
      </article>

      {/* Article Navigation */}
      <section className="py-12 bg-gray-50 border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex-1">
              {previousPost && (
                <Link 
                  to={`/blog/${previousPost.slug}`}
                  className="group flex items-center text-gray-600 hover:text-blue-700 transition-colors"
                >
                  <ChevronLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
                  <div>
                    <p className="text-sm text-gray-500">Previous</p>
                    <p className="font-medium">{previousPost.title}</p>
                  </div>
                </Link>
              )}
            </div>
            
            <div className="flex-1 text-right">
              {nextPost && (
                <Link 
                  to={`/blog/${nextPost.slug}`}
                  className="group flex items-center justify-end text-gray-600 hover:text-blue-700 transition-colors"
                >
                  <div className="text-right">
                    <p className="text-sm text-gray-500">Next</p>
                    <p className="font-medium">{nextPost.title}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      <section className="py-20 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">More Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {allPosts
              .filter(p => p.slug !== post.slug)
              .slice(0, 3)
              .map((relatedPost, index) => (
                <article key={relatedPost.id} className="bg-gray-50 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover-lift">
                  <div className="h-48 rounded-t-lg overflow-hidden">
                    <img
                      src={relatedPost.imageUrl || `/images/blog/AsterionDB_background${(index % 3) + 1}.png`}
                      alt={relatedPost.title}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center text-sm text-gray-500 mb-3">
                      <span className="bg-gray-200 text-gray-700 px-2 py-1 rounded text-xs">
                        {relatedPost.category}
                      </span>
                      <span className="mx-2">•</span>
                      <span>{formatDate(relatedPost.publishedDate)}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-blue-700 transition-colors">
                      <Link to={`/blog/${relatedPost.slug}`}>{relatedPost.title}</Link>
                    </h3>
                    
                    <p className="text-gray-600 mb-4 line-clamp-3 text-sm">{relatedPost.excerpt}</p>
                    
                    <Link 
                      to={`/blog/${relatedPost.slug}`}
                      className="text-blue-700 font-medium hover:text-blue-800 transition-colors text-sm"
                    >
                      Read More →
                    </Link>
                  </div>
                </article>
              ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Learn More?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Discover how AsterionDB can transform your organization's data architecture and security posture.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://calendly.com/s-guilford/have-a-chat-w-steve" target="_blank"
                  className="bg-white text-blue-900 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
              Schedule a Demo
            </a>
            <Link 
              to="/resources" 
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-800 transition-colors inline-block"
            >
              View Resources
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPostPage;