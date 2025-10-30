import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search,
  Menu,
  Calendar,
  User,
  Eye,
  BookOpen
} from 'lucide-react';
import { getArticlesForSection } from '../utils/articleStorage';

const Home: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [latestNews, setLatestNews] = useState<any[]>([]);

  useEffect(() => {
    // Load latest articles from allowed sections only: news, editorial, literary (library), feature, sports
    const allowedSections = ['news', 'editorial', 'literary', 'feature', 'sports'];
    const allArticles = allowedSections
      .flatMap(section => getArticlesForSection(section))
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 6);
    setLatestNews(allArticles);
  }, []);

  const currentDate = new Date().toLocaleDateString('en-US', { 
    weekday: 'short', 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  // Use latestNews from localStorage instead of hardcoded data

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Bar */}
      <div className="bg-gray-900 text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-xs">
          <span>{currentDate.toUpperCase()}</span>
          <span>© 2025 All Rights Reserved</span>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Header with Logos */}
          <div className="flex justify-between items-center py-4">
            {/* Search Button */}
            <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-md flex items-center space-x-2 transition-colors">
              <Search className="h-5 w-5" />
              <span className="hidden sm:inline">Search</span>
            </button>

            {/* Developer Info and Title - Centered */}
            <div className="flex flex-col items-center flex-1">
              {/* Developer Name */}
              <div className="mb-3 text-center">
                <h2 className="text-2xl font-bold text-red-600">Raminder Jangao</h2>
                <p className="text-sm text-gray-600 font-medium">Fullstack Developer</p>
              </div>
              
              {/* Title */}
              <h1 className="text-xl font-bold text-gray-900 text-center">
                THE OFFICIAL PUBLICATION
              </h1>
              <p className="text-sm text-gray-600 text-center mt-1">
                Institute Publication
              </p>
            </div>

            {/* Login Button */}
            <div className="flex items-center space-x-2">
              <Link
                to="/login"
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Login
              </Link>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="md:hidden text-gray-700 hover:text-red-600 p-2"
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>

          {/* Navigation Bar */}
          <nav className="bg-red-600 border-b-2 border-red-800">
            <div className="max-w-7xl mx-auto">
              <div className="hidden md:flex items-center justify-around">
                <Link to="/" className="text-white hover:bg-red-700 px-4 py-3 text-sm font-medium transition-colors">
                  Home
                </Link>
                <Link to="/news" className="text-white hover:bg-red-700 px-4 py-3 text-sm font-medium transition-colors">
                  News
                </Link>
                <Link to="/editorial" className="text-white hover:bg-red-700 px-4 py-3 text-sm font-medium transition-colors">
                  Editorial
                </Link>
                <Link to="/library" className="text-white hover:bg-red-700 px-4 py-3 text-sm font-medium transition-colors">
                  Library
                </Link>
                <Link to="/featured" className="text-white hover:bg-red-700 px-4 py-3 text-sm font-medium transition-colors">
                  Feature
                </Link>
                <Link to="/sports" className="text-white hover:bg-red-700 px-4 py-3 text-sm font-medium transition-colors">
                  Sports
                </Link>
                <Link to="/#" className="text-white hover:bg-red-700 px-4 py-3 text-sm font-medium transition-colors">
                  Contact
                </Link>
              </div>

              {/* Mobile Menu */}
              {menuOpen && (
                <div className="md:hidden bg-red-700">
                  <div className="px-4 py-2 space-y-2">
                    <Link to="/" className="block text-white hover:bg-red-600 px-4 py-2 rounded transition-colors">
                      Home
                    </Link>
                    <Link to="/news" className="block text-white hover:bg-red-600 px-4 py-2 rounded transition-colors">
                      News
                    </Link>
                    <Link to="/editorial" className="block text-white hover:bg-red-600 px-4 py-2 rounded transition-colors">
                      Editorial
                    </Link>
                    <Link to="/library" className="block text-white hover:bg-red-600 px-4 py-2 rounded transition-colors">
                      Library
                    </Link>
                    <Link to="/featured" className="block text-white hover:bg-red-600 px-4 py-2 rounded transition-colors">
                      Feature
                    </Link>
                    <Link to="/sports" className="block text-white hover:bg-red-600 px-4 py-2 rounded transition-colors">
                      Sports
                    </Link>
                    <Link to="/#" className="block text-white hover:bg-red-600 px-4 py-2 rounded transition-colors">
                      Contact
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-red-600 to-red-800 text-white rounded-lg p-6 mb-8 shadow-lg">
          <h2 className="text-3xl font-bold mb-4">Welcome to Our Publication</h2>
          <p className="text-lg text-red-50">
            Stay informed with the latest news, editorial insights, features, and sports coverage.
          </p>
        </div>

        {/* Featured Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {latestNews.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <BookOpen className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No articles yet</h3>
              <p className="mt-1 text-sm text-gray-500">Latest news will appear here when published.</p>
            </div>
          ) : (
            latestNews.map((article) => (
              <article
                key={article.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow border border-gray-200"
              >
                {article.photoUrl ? (
                  <div className="h-48 bg-gray-200">
                    <img loading="lazy" src={article.photoUrl} alt={article.title} className="w-full h-full object-cover" />
                  </div>
                ) : (
                  <div className="h-48 bg-gradient-to-br from-red-100 to-red-200 flex items-center justify-center">
                    <div className="text-center p-4">
                      <div className="h-16 w-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <BookOpen className="h-8 w-8 text-white" />
                      </div>
                      <span className="text-xs font-semibold text-red-700 uppercase">{article.categoryName || 'News'}</span>
                    </div>
                  </div>
                )}
                
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 mb-4 text-sm line-clamp-3">
                    {article.description}
                  </p>
                  
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                    <div className="flex items-center">
                      <User className="h-4 w-4 mr-1" />
                      {article.author}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {article.createdAt ? new Date(article.createdAt).toLocaleDateString() : 'Recent'}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-xs text-gray-500">
                      <Eye className="h-4 w-4 mr-1" />
                      {article.views} views
                    </div>
                    <Link
                      to={`/article/${article.id}`}
                      className="text-red-600 hover:text-red-700 font-medium text-sm"
                    >
                      Read More →
                    </Link>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>

        {/* Quick Links Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Explore Our Sections</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { name: 'News', path: '/news', color: 'blue', icon: '📰' },
              { name: 'Editorial', path: '/editorial', color: 'purple', icon: '📝' },
              { name: 'Library', path: '/library', color: 'green', icon: '📚' },
              { name: 'Feature', path: '/featured', color: 'orange', icon: '✨' },
              { name: 'Sports', path: '/sports', color: 'red', icon: '⚽' }
            ].map((section) => (
              <Link
                key={section.name}
                to={section.path}
                className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-6 text-center hover:shadow-md transition-all border-2 border-transparent hover:border-red-500 group"
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                  {section.icon}
                </div>
                <h4 className="font-semibold text-gray-900">{section.name}</h4>
                <p className="text-xs text-gray-600 mt-1">View all</p>
              </Link>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-red-600 to-red-800 rounded-lg p-8 text-center text-white shadow-lg">
          <h3 className="text-3xl font-bold mb-4">Join Our Community</h3>
          <p className="text-lg text-red-50 mb-6 max-w-2xl mx-auto">
            Get access to exclusive content, participate in discussions, and stay connected with your community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/login"
              className="bg-white text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors inline-flex items-center justify-center"
            >
              Login
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Developer Section */}
            <div>
              <div className="mb-4">
                <h3 className="text-xl font-bold text-white mb-1">
                  Raminder Jangao
                </h3>
                <p className="text-red-300 text-sm font-medium">Fullstack Developer</p>
              </div>
              <p className="text-gray-400 text-sm">
                Your trusted source for news, analysis, and community updates.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><Link to="/" className="text-gray-400 hover:text-white text-sm">Home</Link></li>
                <li><Link to="/news" className="text-gray-400 hover:text-white text-sm">News</Link></li>
                <li><Link to="/editorial" className="text-gray-400 hover:text-white text-sm">Editorial</Link></li>
                <li><Link to="/library" className="text-gray-400 hover:text-white text-sm">Library</Link></li>
                <li><Link to="/login" className="text-gray-400 hover:text-white text-sm">Login</Link></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-semibold mb-4">Contact Us</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Email: publication@school.edu</li>
                <li>Phone: (123) 456-7890</li>
                <li className="pt-2">
                  <span className="block mb-2">Follow us:</span>
                  <div className="flex space-x-4">
                    <button className="text-gray-400 hover:text-white transition-colors">Facebook</button>
                    <button className="text-gray-400 hover:text-white transition-colors">Twitter</button>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-8 pt-8 text-center">
            <p className="text-gray-400 text-sm">
              © 2025 Official Publication. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;