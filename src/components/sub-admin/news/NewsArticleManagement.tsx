import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Search, Upload, X } from 'lucide-react';
import { saveArticle, deleteArticle, getArticles, Article } from '../../../utils/articleStorage';
import { getCategoriesForSection } from '../../../utils/categoryStorage';
import { useAuth } from '../../../contexts/AuthContext';

const NewsArticleManagement: React.FC = () => {
  const { user } = useAuth();
  const [articles, setArticles] = useState<Article[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [formData, setFormData] = useState({ 
    title: '', 
    description: '', 
    content: '', // Full article content
    photoUrl: '',
    categoryId: '' 
  });

  useEffect(() => {
    // Load categories for dropdown
    const newsCategories = getCategoriesForSection('news');
    setCategories(newsCategories);
    
    // Load existing articles using utility that properly converts dates
    const allArticles = getArticles();
    const newsSectionArticles = allArticles.filter((art: Article) => art.section === 'news');
    setArticles(newsSectionArticles);
  }, []);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Create a local URL for preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, photoUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const selectedCategory = categories.find(cat => cat.id === formData.categoryId);
    
    if (editingArticle) {
      const updatedArticle: Article = {
        ...editingArticle,
        title: formData.title,
        description: formData.description,
        content: formData.content,
        photoUrl: formData.photoUrl,
        categoryId: formData.categoryId,
        categoryName: selectedCategory?.name || '',
      };
      setArticles(articles.map(art => 
        art.id === editingArticle.id ? updatedArticle : art
      ));
      saveArticle(updatedArticle);
    } else {
      const newArticle: Article = {
        id: Date.now().toString(),
        title: formData.title,
        description: formData.description,
        content: formData.content,
        photoUrl: formData.photoUrl,
        categoryId: formData.categoryId,
        categoryName: selectedCategory?.name || '',
        author: user ? `${user.firstName} ${user.lastName}` : 'Sub-Admin',
        createdBy: user?.id,
        section: 'news',
        createdAt: new Date(),
        views: 0,
      };
      const updatedArticles = [...articles, newArticle];
      setArticles(updatedArticles);
      saveArticle(newArticle);
    }
    
    setFormData({ title: '', description: '', content: '', photoUrl: '', categoryId: '' });
    setShowModal(false);
    setEditingArticle(null);
  };

  const handleEdit = (article: Article) => {
    setEditingArticle(article);
    setFormData({ 
      title: article.title, 
      description: article.description,
      content: article.content || article.description,
      photoUrl: article.photoUrl,
      categoryId: article.categoryId 
    });
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this article?')) {
      setArticles(articles.filter(art => art.id !== id));
      deleteArticle(id);
    }
  };

  const filteredArticles = articles.filter(art =>
    art.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    art.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">News Article Management</h1>
          <p className="mt-1 text-sm text-gray-500">Manage articles for news content</p>
        </div>
        <button
          onClick={() => {
            setShowModal(true);
            setEditingArticle(null);
            setFormData({ title: '', description: '', content: '', photoUrl: '', categoryId: '' });
          }}
          className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
        >
          <Plus className="h-5 w-5 mr-2" />
          Add Article
        </button>
      </div>

      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-red-500 focus:border-red-500 sm:text-sm"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
            {filteredArticles.length === 0 ? (
              <div className="col-span-full text-center py-12 text-gray-500">
                No articles found. Add your first article!
              </div>
            ) : (
              filteredArticles.map((article) => (
                <div key={article.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                  {article.photoUrl && (
                    <div className="h-48 bg-gray-200">
                      <img src={article.photoUrl} alt={article.title} className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-blue-600 uppercase">{article.categoryName || 'Uncategorized'}</span>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEdit(article)}
                          className="text-red-600 hover:text-red-900"
                          title="Edit Article"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(article.id)}
                          className="text-red-600 hover:text-red-900"
                          title="Delete Article"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">{article.title}</h3>
                    <p className="text-gray-600 text-sm line-clamp-3 mb-2">{article.description}</p>
                    <div className="text-xs text-gray-500">
                      {article.createdAt.toLocaleDateString()} • {article.views} views
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-full max-w-2xl shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium text-gray-900">
                  {editingArticle ? 'Edit Article' : 'Add Article'}
                </h3>
                <button
                  onClick={() => {
                    setShowModal(false);
                    setEditingArticle(null);
                    setFormData({ title: '', description: '', content: '', photoUrl: '', categoryId: '' });
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <select
                    value={formData.categoryId}
                    onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500"
                    required
                  >
                    <option value="">Select a category</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                  {categories.length === 0 && (
                    <p className="text-xs text-red-600 mt-1">No categories available. Please create a category first.</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                  <input
                    type="text"
                    placeholder="Article Title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea
                    placeholder="Article Description (Short summary)"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500"
                    rows={3}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Content</label>
                  <textarea
                    placeholder="Full article content"
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500"
                    rows={8}
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Photo</label>
                  <div>
                    <label className="cursor-pointer inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                      <Upload className="h-4 w-4 mr-2" />
                      Choose File
                      <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                    </label>
                  </div>
                  {formData.photoUrl && (
                    <div className="mt-2">
                      <img src={formData.photoUrl} alt="Preview" className="h-32 w-full object-cover rounded border" />
                    </div>
                  )}
                </div>
                
                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => {
                      setShowModal(false);
                      setEditingArticle(null);
                      setFormData({ title: '', description: '', content: '', photoUrl: '', categoryId: '' });
                    }}
                    className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700"
                    disabled={categories.length === 0}
                  >
                    {editingArticle ? 'Update' : 'Create'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewsArticleManagement;
