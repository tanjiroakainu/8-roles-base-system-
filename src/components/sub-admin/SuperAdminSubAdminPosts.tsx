import React, { useState, useEffect } from 'react';
import { getArticles } from '../../utils/articleStorage';
import { useAuth } from '../../contexts/AuthContext';
import { Article } from '../../utils/articleStorage';
import { User, Calendar, Eye, FileText, Tag } from 'lucide-react';

const SuperAdminSubAdminPosts: React.FC = () => {
  const { users } = useAuth();
  const [articles, setArticles] = useState<Article[]>([]);
  const [selectedSection, setSelectedSection] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSubAdmin, setSelectedSubAdmin] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Only show these sections: news, editorial, literary (library), feature, sports
  const allowedSections = ['news', 'editorial', 'literary', 'feature', 'sports'];

  useEffect(() => {
    const allArticles = getArticles();
    // Filter to only show articles from allowed sections
    const filteredArticles = allArticles.filter(article => 
      allowedSections.includes(article.section)
    );
    setArticles(filteredArticles);
  }, []);

  // Get sub-admins (users with role sub-admin)
  const subAdmins = users.filter(u => u.role === 'sub-admin');

  // Get unique categories from filtered articles
  const categories = Array.from(
    new Set(articles.map(article => article.categoryName).filter(Boolean))
  );

  // Filter articles based on selected filters
  const filteredArticles = articles.filter(article => {
    const sectionMatch = selectedSection === 'all' || article.section === selectedSection;
    const categoryMatch = selectedCategory === 'all' || article.categoryName === selectedCategory;
    const subAdminMatch = selectedSubAdmin === 'all' || article.createdBy === selectedSubAdmin;
    const searchMatch = searchTerm === '' || 
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.author.toLowerCase().includes(searchTerm.toLowerCase());
    
    return sectionMatch && categoryMatch && subAdminMatch && searchMatch;
  });

  // Get sub-admin name by ID
  const getSubAdminName = (createdBy?: string, author?: string) => {
    if (!createdBy) return author || 'Unknown';
    const user = users.find(u => u.id === createdBy);
    if (user) {
      return `${user.firstName} ${user.lastName} (${user.specificRole || user.role})`;
    }
    return author || 'Unknown';
  };

  // Get section display name
  const getSectionName = (section: string) => {
    const names: { [key: string]: string } = {
      'news': 'News',
      'editorial': 'Editorial',
      'literary': 'Library',
      'feature': 'Feature',
      'sports': 'Sports'
    };
    return names[section] || section;
  };

  // Statistics
  const stats = {
    total: articles.length,
    bySection: allowedSections.reduce((acc, section) => {
      acc[section] = articles.filter(a => a.section === section).length;
      return acc;
    }, {} as { [key: string]: number }),
    bySubAdmin: subAdmins.reduce((acc, subAdmin) => {
      acc[subAdmin.id] = articles.filter(a => a.createdBy === subAdmin.id).length;
      return acc;
    }, {} as { [key: string]: number })
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Sub-Admin Posts Overview</h1>
        <p className="mt-1 text-sm text-gray-500">
          View all posts created by sub-admins organized by category, section, and sub-admin
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Total Posts</dt>
                  <dd className="text-2xl font-semibold text-gray-900">{stats.total}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
        {allowedSections.map(section => (
          <div key={section} className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Tag className="h-6 w-6 text-red-600" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">{getSectionName(section)}</dt>
                    <dd className="text-2xl font-semibold text-gray-900">{stats.bySection[section] || 0}</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white shadow rounded-lg p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Section Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Section</label>
            <select
              value={selectedSection}
              onChange={(e) => {
                setSelectedSection(e.target.value);
                setSelectedCategory('all');
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="all">All Sections</option>
              {allowedSections.map(section => (
                <option key={section} value={section}>{getSectionName(section)}</option>
              ))}
            </select>
          </div>

          {/* Category Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              disabled={selectedSection === 'all'}
            >
              <option value="all">All Categories</option>
              {categories
                .filter(cat => {
                  if (selectedSection === 'all') return true;
                  return articles.some(a => a.section === selectedSection && a.categoryName === cat);
                })
                .map(category => (
                  <option key={category} value={category}>{category}</option>
                ))
              }
            </select>
          </div>

          {/* Sub-Admin Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Sub-Admin</label>
            <select
              value={selectedSubAdmin}
              onChange={(e) => setSelectedSubAdmin(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="all">All Sub-Admins</option>
              {subAdmins.map(subAdmin => (
                <option key={subAdmin.id} value={subAdmin.id}>
                  {subAdmin.firstName} {subAdmin.lastName} ({subAdmin.specificRole})
                </option>
              ))}
            </select>
          </div>

          {/* Search */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <input
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">
            Articles ({filteredArticles.length})
          </h3>
        </div>
        <div className="p-6">
          {filteredArticles.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No articles found</h3>
              <p className="mt-1 text-sm text-gray-500">
                {selectedSection !== 'all' || selectedCategory !== 'all' || selectedSubAdmin !== 'all' || searchTerm
                  ? 'Try adjusting your filters'
                  : 'No articles have been posted yet'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((article) => (
                <div
                  key={article.id}
                  className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
                >
                  {article.photoUrl && (
                    <div className="h-48 bg-gray-200">
                      <img
                        src={article.photoUrl}
                        alt={article.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-red-600 uppercase">
                        {article.categoryName || 'Uncategorized'}
                      </span>
                      <span className="text-xs font-semibold text-blue-600 uppercase">
                        {getSectionName(article.section)}
                      </span>
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                      {article.title}
                    </h4>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                      {article.description}
                    </p>
                    
                    <div className="space-y-2 text-xs text-gray-500 mb-4">
                      <div className="flex items-center">
                        <User className="h-3 w-3 mr-1" />
                        <span>By: {getSubAdminName(article.createdBy, article.author)}</span>
                      </div>
                      <div className="flex items-center">
                        <Calendar className="h-3 w-3 mr-1" />
                        <span>{new Date(article.createdAt).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center">
                        <Eye className="h-3 w-3 mr-1" />
                        <span>{article.views} views</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SuperAdminSubAdminPosts;

