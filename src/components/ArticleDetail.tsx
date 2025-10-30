import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Calendar, User, Eye, ArrowLeft } from 'lucide-react';
import { getArticles } from '../utils/articleStorage';

const ArticleDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [article, setArticle] = useState<any>(null);

  useEffect(() => {
    const allArticles = getArticles();
    const foundArticle = allArticles.find(art => art.id === id);
    
    if (foundArticle) {
      setArticle(foundArticle);
      // Update view count
      const updatedArticles = allArticles.map(art => 
        art.id === id ? { ...art, views: art.views + 1 } : art
      );
      localStorage.setItem('publication_articles', JSON.stringify(updatedArticles));
    }
  }, [id]);

  if (!article) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Article Not Found</h2>
          <Link to="/" className="text-red-600 hover:text-red-700">Back to Home</Link>
        </div>
      </div>
    );
  }

  const sectionPath = article.section === 'literary' ? '/library' : 
                     article.section === 'feature' ? '/featured' : 
                     `/${article.section}`;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Bar */}
      <div className="bg-gray-900 text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-xs">
          <span>{new Date().toLocaleDateString('en-US', { 
            weekday: 'short', 
            month: 'short', 
            day: 'numeric', 
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          }).toUpperCase()}</span>
          <span>© 2025 All Rights Reserved</span>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate(-1)}
                className="flex items-center text-gray-700 hover:text-red-600 transition-colors"
              >
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back
              </button>
              <div className="text-center hidden sm:block">
                <h2 className="text-lg font-bold text-red-600">Raminder Jangao</h2>
                <p className="text-xs text-gray-600 font-medium">Fullstack Developer</p>
              </div>
            </div>
            <Link to="/login" className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-md text-sm font-medium transition-colors">
              Login
            </Link>
          </div>
        </div>
      </header>

      {/* Article Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <article className="bg-white rounded-lg shadow-lg overflow-hidden">
          {article.photoUrl && (
            <div className="aspect-video bg-gray-200">
              <img loading="lazy" src={article.photoUrl} alt={article.title} className="w-full h-full object-cover" />
            </div>
          )}
          
          <div className="p-8">
            {/* Category Badge */}
            <div className="mb-4">
              <span className="inline-block px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-semibold">
                {article.categoryName || 'Article'}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{article.title}</h1>

            {/* Meta Information */}
            <div className="flex items-center space-x-6 text-gray-600 mb-6 pb-6 border-b">
              <div className="flex items-center">
                <User className="h-5 w-5 mr-2" />
                <span>{article.author}</span>
              </div>
              <div className="flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                <span>{new Date(article.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center">
                <Eye className="h-5 w-5 mr-2" />
                <span>{article.views} views</span>
              </div>
            </div>

            {/* Full Content */}
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                {article.description}
              </p>
              <div className="text-gray-700 whitespace-pre-wrap">
                {article.content || article.description}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 pt-6 border-t flex justify-between">
              <button
                onClick={() => navigate(-1)}
                className="flex items-center px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md font-medium transition-colors"
              >
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back to Articles
              </button>
              <Link
                to={sectionPath}
                className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-md font-medium transition-colors"
              >
                Visit {article.section.charAt(0).toUpperCase() + article.section.slice(1)} Section
              </Link>
            </div>
          </div>
        </article>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <p className="text-gray-400 text-sm">
              © 2025 Official Publication. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ArticleDetail;

