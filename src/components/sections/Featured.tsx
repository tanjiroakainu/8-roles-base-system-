import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search,
  Menu,
  Calendar,
  User,
  Eye,
  Star,
  Tag,
  BookOpen
} from 'lucide-react';
import { getCategoriesForSection, Category } from '../../utils/categoryStorage';
import { getArticlesForSection, Article } from '../../utils/articleStorage';

const Featured: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);

  useEffect(() => {
    // Load categories for Featured section
    const featuredCategories = getCategoriesForSection('feature');
    setCategories(featuredCategories);
    
    // Load articles for Featured section
    const featuredArticles = getArticlesForSection('feature');
    setArticles(featuredArticles);
  }, []);

  // Filter articles by selected category
  const filteredArticles = selectedCategoryId 
    ? articles.filter(article => article.categoryId === selectedCategoryId)
    : articles;

  const currentDate = new Date().toLocaleDateString('en-US', { 
    weekday: 'short', 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });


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
          <div className="flex justify-between items-center py-4">
            <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-md flex items-center space-x-2 transition-colors">
              <Search className="h-5 w-5" />
              <span className="hidden sm:inline">Search</span>
            </button>

            <div className="flex flex-col items-center flex-1">
              <div className="mb-3 text-center">
                <h2 className="text-2xl font-bold text-red-600">Raminder Jangao</h2>
                <p className="text-sm text-gray-600 font-medium">Fullstack Developer</p>
              </div>
              <h1 className="text-xl font-bold text-gray-900 text-center">FEATURE</h1>
              <p className="text-sm text-gray-600 text-center mt-1">Curated Content and Stories</p>
            </div>

            <div className="flex items-center space-x-2">
              <Link to="/login" className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-md text-sm font-medium transition-colors">
                Login
              </Link>
              <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-gray-700 hover:text-red-600 p-2">
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>

          {/* Navigation Bar */}
          <nav className="bg-red-600 border-b-2 border-red-800">
            <div className="max-w-7xl mx-auto">
              <div className="hidden md:flex items-center justify-around">
                <Link to="/" className="text-white hover:bg-red-700 px-4 py-3 text-sm font-medium transition-colors">Home</Link>
                <Link to="/news" className="text-white hover:bg-red-700 px-4 py-3 text-sm font-medium transition-colors">News</Link>
                <Link to="/editorial" className="text-white hover:bg-red-700 px-4 py-3 text-sm font-medium transition-colors">Editorial</Link>
                <Link to="/library" className="text-white hover:bg-red-700 px-4 py-3 text-sm font-medium transition-colors">Library</Link>
                <Link to="/featured" className="text-white hover:bg-red-700 px-4 py-3 text-sm font-medium transition-colors bg-red-700">Feature</Link>
                <Link to="/sports" className="text-white hover:bg-red-700 px-4 py-3 text-sm font-medium transition-colors">Sports</Link>
                <Link to="/#" className="text-white hover:bg-red-700 px-4 py-3 text-sm font-medium transition-colors">Contact</Link>
              </div>

              {menuOpen && (
                <div className="md:hidden bg-red-700">
                  <div className="px-4 py-2 space-y-2">
                    <Link to="/" className="block text-white hover:bg-red-600 px-4 py-2 rounded transition-colors">Home</Link>
                    <Link to="/news" className="block text-white hover:bg-red-600 px-4 py-2 rounded transition-colors">News</Link>
                    <Link to="/editorial" className="block text-white hover:bg-red-600 px-4 py-2 rounded transition-colors">Editorial</Link>
                    <Link to="/library" className="block text-white hover:bg-red-600 px-4 py-2 rounded transition-colors">Library</Link>
                    <Link to="/featured" className="block text-white hover:bg-red-600 px-4 py-2 rounded transition-colors bg-red-800">Feature</Link>
                    <Link to="/sports" className="block text-white hover:bg-red-600 px-4 py-2 rounded transition-colors">Sports</Link>
                    <Link to="/#" className="block text-white hover:bg-red-600 px-4 py-2 rounded transition-colors">Contact</Link>
                  </div>
                </div>
              )}
            </div>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Stories & Content</h2>
          <p className="text-gray-600">Discover our handpicked collection of compelling stories and innovative ideas</p>
        </div>

        {/* Categories Section */}
        {categories.length > 0 && (
          <div className="mb-8 bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <Tag className="h-5 w-5 mr-2 text-orange-600" />
              Featured Categories
            </h3>
            <div className="flex flex-wrap gap-2">
              <div
                onClick={() => setSelectedCategoryId(null)}
                className={`${selectedCategoryId === null 
                  ? 'bg-orange-600 text-white' 
                  : 'bg-orange-50 hover:bg-orange-100 text-orange-700'
                } border border-orange-200 rounded-lg px-4 py-2 transition-colors cursor-pointer`}
              >
                <div className="font-semibold">All</div>
                <div className="text-xs mt-1">Show all articles</div>
              </div>
              {categories.map((category) => (
                <div
                  key={category.id}
                  onClick={() => setSelectedCategoryId(category.id)}
                  className={`${selectedCategoryId === category.id 
                    ? 'bg-orange-600 text-white' 
                    : 'bg-orange-50 hover:bg-orange-100 text-orange-700'
                  } border border-orange-200 rounded-lg px-4 py-2 transition-colors cursor-pointer`}
                >
                  <div className="font-semibold">{category.name}</div>
                  {category.description && (
                    <div className={`text-xs mt-1 ${selectedCategoryId === category.id ? 'text-orange-50' : 'text-orange-600'}`}>
                      {category.description}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <BookOpen className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">
                {selectedCategoryId ? 'No articles in this category yet' : 'No articles yet'}
              </h3>
              <p className="mt-1 text-sm text-gray-500">Articles will appear here when published.</p>
            </div>
          ) : (
            filteredArticles.map((article) => (
              <article key={article.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow border border-gray-200">
                {article.photoUrl ? (
                  <div className="h-48 bg-gray-200">
                    <img loading="lazy" src={article.photoUrl} alt={article.title} className="w-full h-full object-cover" />
                  </div>
                ) : (
                  <div className="h-48 bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center">
                    <div className="text-center p-4">
                      <div className="h-16 w-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Star className="h-8 w-8 text-white" />
                      </div>
                      <span className="text-xs font-semibold text-orange-700 uppercase">{article.categoryName || 'Feature'}</span>
                    </div>
                  </div>
                )}
                
                <div className="p-6">
                  <div className="flex items-center mb-2">
                    <span className="bg-yellow-400 text-yellow-900 px-2 py-1 rounded-full text-xs font-medium mr-2">Featured</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">{article.title}</h3>
                  <p className="text-gray-600 mb-4 text-sm line-clamp-3">{article.description}</p>
                  
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                    <div className="flex items-center">
                      <User className="h-4 w-4 mr-1" />
                      {article.author}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {new Date(article.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center text-xs text-gray-500">
                      <Eye className="h-4 w-4 mr-1" />
                      {article.views} views
                    </div>
                  </div>
                  
                  <Link
                    to={`/article/${article.id}`}
                    className="w-full bg-orange-600 hover:bg-orange-700 text-white py-2 px-4 rounded-md text-sm font-medium transition-colors block text-center"
                  >
                    Read Featured Story
                  </Link>
                </div>
              </article>
            ))
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="mb-4">
                <h3 className="text-xl font-bold text-white mb-1">
                  Raminder Jangao
                </h3>
                <p className="text-red-300 text-sm font-medium">Fullstack Developer</p>
              </div>
              <p className="text-gray-400 text-sm">Curated stories and content that inspire and inform.</p>
            </div>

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

            <div>
              <h4 className="text-white font-semibold mb-4">Contact Us</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Email: features@publication.edu</li>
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
            <p className="text-gray-400 text-sm">© 2025 Official Publication. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Featured;