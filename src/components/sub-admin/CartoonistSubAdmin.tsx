import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { FileText, Upload, Eye, Edit, BarChart3, Plus } from 'lucide-react';
import CartoonistCategoryManagement from './cartoonist/CartoonistCategoryManagement';

const CartoonistSubAdmin: React.FC = () => {
  const { pathname } = window.location;
  
  // If we're on the categories path, show category management
  if (pathname.includes('/categories')) {
    return <CartoonistCategoryManagement />;
  }
  
  return (
    <Routes>
      <Route path="/" element={<CartoonistDashboard />} />
      <Route path="/cartoons" element={<CartoonsManagement />} />
      <Route path="/upload" element={<FileUpload />} />
      <Route path="/reports" element={<Reports />} />
    </Routes>
  );
};

const CartoonistDashboard: React.FC = () => {
  const stats = [
    { name: 'Published Cartoons', value: '156', icon: FileText, change: '+12%', changeType: 'positive' },
    { name: 'Draft Cartoons', value: '23', icon: Edit, change: '+3', changeType: 'positive' },
    { name: 'Cartoon Views', value: '8,456', icon: Eye, change: '+18%', changeType: 'positive' },
    { name: 'Art Assets', value: '234', icon: Upload, change: '+15%', changeType: 'positive' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Cartoonist Section Management</h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage cartoons, illustrations, and visual art content
        </p>
        <div className="mt-2">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-pink-100 text-pink-800">
            Cartoonist Section Head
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
            <button className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-500 rounded-lg border border-gray-200 hover:border-gray-300">
              <div>
                <span className="rounded-lg inline-flex p-3 bg-pink-50 text-pink-700 ring-4 ring-white">
                  <Plus className="h-6 w-6" />
                </span>
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-medium text-gray-900">Create Cartoon</h3>
                <p className="mt-2 text-sm text-gray-500">
                  Draw new cartoon or illustration
                </p>
              </div>
            </button>

            <button className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-500 rounded-lg border border-gray-200 hover:border-gray-300">
              <div>
                <span className="rounded-lg inline-flex p-3 bg-green-50 text-green-700 ring-4 ring-white">
                  <Upload className="h-6 w-6" />
                </span>
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-medium text-gray-900">Upload Art</h3>
                <p className="mt-2 text-sm text-gray-500">
                  Upload cartoon images
                </p>
              </div>
            </button>

            <button className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-500 rounded-lg border border-gray-200 hover:border-gray-300">
              <div>
                <span className="rounded-lg inline-flex p-3 bg-yellow-50 text-yellow-700 ring-4 ring-white">
                  <Edit className="h-6 w-6" />
                </span>
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-medium text-gray-900">Edit Cartoons</h3>
                <p className="mt-2 text-sm text-gray-500">
                  Modify and refine artwork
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
                  Check cartoon performance
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const CartoonsManagement: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Cartoons Management</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage all cartoons and illustrations
          </p>
        </div>
        <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-pink-600 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500">
          <Plus className="h-4 w-4 mr-2" />
          New Cartoon
        </button>
      </div>
      <div className="bg-white shadow rounded-lg p-6">
        <div className="text-center py-12">
          <FileText className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No cartoons found</h3>
          <p className="mt-1 text-sm text-gray-500">Get started by creating your first cartoon.</p>
          <div className="mt-6">
            <button className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-pink-600 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500">
              <Plus className="h-4 w-4 mr-2" />
              Create Cartoon
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const FileUpload: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">File Upload</h1>
        <p className="mt-1 text-sm text-gray-500">
          Upload cartoon images and art assets
        </p>
      </div>
      <div className="bg-white shadow rounded-lg p-6">
        <div className="text-center py-12">
          <Upload className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No files uploaded</h3>
          <p className="mt-1 text-sm text-gray-500">Get started by uploading your first cartoon image.</p>
          <div className="mt-6">
            <button className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-pink-600 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500">
              <Upload className="h-4 w-4 mr-2" />
              Upload Files
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const Reports: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Cartoonist Reports</h1>
        <p className="mt-1 text-sm text-gray-500">
          View cartoon analytics and engagement metrics
        </p>
      </div>
      <div className="bg-white shadow rounded-lg p-6">
        <p className="text-gray-500">Cartoon analytics and engagement reports will be displayed here.</p>
      </div>
    </div>
  );
};

export default CartoonistSubAdmin;









