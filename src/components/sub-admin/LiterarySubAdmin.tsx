import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { FileText, Upload, Eye, Edit, BarChart3, Plus, Search, Filter, Layers } from 'lucide-react';
import LiteraryCategoryManagement from './literary/LiteraryCategoryManagement';
import LiteraryArticleManagement from './literary/LiteraryArticleManagement';

const LiterarySubAdmin: React.FC = () => {
  const location = useLocation();
  
  // If we're on the categories path, show category management
  if (location.pathname.includes('/categories')) {
    return <LiteraryCategoryManagement />;
  }
  
  // If we're on the articles path, show article management
  if (location.pathname.includes('/articles')) {
    return <LiteraryArticleManagement />;
  }
  
  // Default to dashboard view
  return <LiteraryDashboard />;
};

const LiteraryDashboard: React.FC = () => {
  const stats = [
    { name: 'Published Works', value: '67', icon: FileText, change: '+6%', changeType: 'positive' },
    { name: 'Poems', value: '23', icon: Edit, change: '+3', changeType: 'positive' },
    { name: 'Short Stories', value: '34', icon: Eye, change: '+8%', changeType: 'positive' },
    { name: 'Reviews', value: '45', icon: Upload, change: '+5%', changeType: 'positive' },
  ];

  const recentWorks = [
    { id: 1, title: 'Poetry Collection: Modern Voices', status: 'Published', reads: '456', date: '2 hours ago' },
    { id: 2, title: 'Short Story: The Journey', status: 'Draft', reads: '0', date: '4 hours ago' },
    { id: 3, title: 'Book Review: Contemporary Literature', status: 'Review', reads: '89', date: '6 hours ago' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Literary Section Management</h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage literary works, poetry, short stories, and book reviews
        </p>
        <div className="mt-2">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            Literary Section Head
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
            <Link to="/dashboard/literary/articles" className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-500 rounded-lg border border-gray-200 hover:border-gray-300 block">
              <div>
                <span className="rounded-lg inline-flex p-3 bg-green-50 text-green-700 ring-4 ring-white">
                  <Plus className="h-6 w-6" />
                </span>
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-medium text-gray-900">Manage Articles</h3>
                <p className="mt-2 text-sm text-gray-500">
                  Create and manage literary works
                </p>
              </div>
            </Link>

            <Link to="/dashboard/literary/categories" className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-red-500 rounded-lg border border-gray-200 hover:border-gray-300 block">
              <div>
                <span className="rounded-lg inline-flex p-3 bg-red-50 text-red-700 ring-4 ring-white">
                  <Layers className="h-6 w-6" />
                </span>
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-medium text-gray-900">Category Management</h3>
                <p className="mt-2 text-sm text-gray-500">
                  Manage literary categories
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
                <h3 className="text-lg font-medium text-gray-900">Review Works</h3>
                <p className="mt-2 text-sm text-gray-500">
                  Edit and refine literary pieces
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
                  Check readership metrics
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Recent Works */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <div className="flex justify-between items-center">
            <h3 className="text-lg leading-6 font-medium text-gray-900">Recent Literary Works</h3>
            <div className="flex space-x-2">
              <button className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                <Search className="h-4 w-4 mr-2" />
                Search
              </button>
              <button className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </button>
            </div>
          </div>
          <div className="mt-5">
            <div className="flow-root">
              <ul className="-my-5 divide-y divide-gray-200">
                {recentWorks.map((work) => (
                  <li key={work.id} className="py-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
                          <FileText className="h-4 w-4 text-green-600" />
                        </div>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {work.title}
                        </p>
                        <p className="text-sm text-gray-500 truncate">
                          {work.reads} reads • {work.date}
                        </p>
                      </div>
                      <div className="flex-shrink-0">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          work.status === 'Published' 
                            ? 'bg-green-100 text-green-800'
                            : work.status === 'Draft'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {work.status}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};




export default LiterarySubAdmin;




