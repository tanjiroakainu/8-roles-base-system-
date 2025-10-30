import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { FileText, Upload, Eye, Edit, BarChart3, Plus, Layers } from 'lucide-react';
import SportsCategoryManagement from './sports/SportsCategoryManagement';
import SportsArticleManagement from './sports/SportsArticleManagement';

const SportsSubAdmin: React.FC = () => {
  const location = useLocation();
  
  // If we're on the categories path, show category management
  if (location.pathname.includes('/categories')) {
    return <SportsCategoryManagement />;
  }
  
  // If we're on the articles path, show article management
  if (location.pathname.includes('/articles')) {
    return <SportsArticleManagement />;
  }
  
  // Default to dashboard view
  return <SportsDashboard />;
};

const SportsDashboard: React.FC = () => {
  const stats = [
    { name: 'Sports Articles', value: '234', icon: FileText, change: '+15%', changeType: 'positive' },
    { name: 'Match Reports', value: '89', icon: Edit, change: '+8', changeType: 'positive' },
    { name: 'Sports Views', value: '15,678', icon: Eye, change: '+25%', changeType: 'positive' },
    { name: 'Media Files', value: '456', icon: Upload, change: '+18%', changeType: 'positive' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Sports Section Management</h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage sports articles, match reports, and athletic content
        </p>
        <div className="mt-2">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
            Sports Section Head
          </span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <stat.icon className="h-6 w-6 text-gray-400" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">{stat.name}</dt>
                    <dd className="flex items-baseline">
                      <div className="text-2xl font-semibold text-gray-900">{stat.value}</div>
                      <div className={`ml-2 flex items-baseline text-sm font-semibold ${
                        stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {stat.change}
                      </div>
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Quick Actions</h3>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Link to="/dashboard/sports/articles" className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-500 rounded-lg border border-gray-200 hover:border-gray-300 block">
              <div>
                <span className="rounded-lg inline-flex p-3 bg-red-50 text-red-700 ring-4 ring-white">
                  <Plus className="h-6 w-6" />
                </span>
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-medium text-gray-900">Manage Articles</h3>
                <p className="mt-2 text-sm text-gray-500">
                  Create and manage sports articles
                </p>
              </div>
            </Link>

            <Link to="/dashboard/sports/categories" className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-red-500 rounded-lg border border-gray-200 hover:border-gray-300 block">
              <div>
                <span className="rounded-lg inline-flex p-3 bg-red-50 text-red-700 ring-4 ring-white">
                  <Layers className="h-6 w-6" />
                </span>
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-medium text-gray-900">Category Management</h3>
                <p className="mt-2 text-sm text-gray-500">
                  Manage sports categories
                </p>
              </div>
            </Link>

            <button className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-500 rounded-lg border border-gray-200 hover:border-gray-300">
              <div>
                <span className="rounded-lg inline-flex p-3 bg-yellow-50 text-yellow-700 ring-4 ring-white">
                  <Edit className="h-6 w-6" />
                </span>
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-medium text-gray-900">Edit Content</h3>
                <p className="mt-2 text-sm text-gray-500">
                  Review sports articles
                </p>
              </div>
            </button>

            <button className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-500 rounded-lg border border-gray-200 hover:border-gray-300">
              <div>
                <span className="rounded-lg inline-flex p-3 bg-purple-50 text-purple-700 ring-4 ring-white">
                  <BarChart3 className="h-6 w-6" />
                </span>
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-medium text-gray-900">View Analytics</h3>
                <p className="mt-2 text-sm text-gray-500">
                  Check sports metrics
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};



export default SportsSubAdmin;






