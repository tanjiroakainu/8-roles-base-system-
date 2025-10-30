import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { FileText, Upload, Eye, Edit, BarChart3, Plus } from 'lucide-react';
import PhotojournalistCategoryManagement from './photojournalist/PhotojournalistCategoryManagement';

const PhotojournalistSubAdmin: React.FC = () => {
  const { pathname } = window.location;
  
  // If we're on the categories path, show category management
  if (pathname.includes('/categories')) {
    return <PhotojournalistCategoryManagement />;
  }
  
  return (
    <Routes>
      <Route path="/" element={<PhotojournalistDashboard />} />
      <Route path="/photos" element={<PhotosManagement />} />
      <Route path="/upload" element={<FileUpload />} />
      <Route path="/reports" element={<Reports />} />
    </Routes>
  );
};

const PhotojournalistDashboard: React.FC = () => {
  const stats = [
    { name: 'Published Photos', value: '456', icon: FileText, change: '+18%', changeType: 'positive' },
    { name: 'Photo Stories', value: '78', icon: Edit, change: '+8', changeType: 'positive' },
    { name: 'Photo Views', value: '12,456', icon: Eye, change: '+25%', changeType: 'positive' },
    { name: 'Media Files', value: '1,234', icon: Upload, change: '+22%', changeType: 'positive' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Photojournalist Section Management</h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage photos, visual stories, and photojournalism content
        </p>
        <div className="mt-2">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-cyan-100 text-cyan-800">
            Photojournalist Section Head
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
                <span className="rounded-lg inline-flex p-3 bg-cyan-50 text-cyan-700 ring-4 ring-white">
                  <Plus className="h-6 w-6" />
                </span>
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-medium text-gray-900">Create Story</h3>
                <p className="mt-2 text-sm text-gray-500">
                  Create photo story or gallery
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
                <h3 className="text-lg font-medium text-gray-900">Upload Photos</h3>
                <p className="mt-2 text-sm text-gray-500">
                  Upload photo collections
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
                <h3 className="text-lg font-medium text-gray-900">Edit Photos</h3>
                <p className="mt-2 text-sm text-gray-500">
                  Process and edit images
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
                  Check photo performance
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const PhotosManagement: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Photos Management</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage all photos and visual content
          </p>
        </div>
        <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-cyan-600 hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500">
          <Plus className="h-4 w-4 mr-2" />
          New Photo Story
        </button>
      </div>
      <div className="bg-white shadow rounded-lg p-6">
        <div className="text-center py-12">
          <FileText className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No photos found</h3>
          <p className="mt-1 text-sm text-gray-500">Get started by uploading your first photo collection.</p>
          <div className="mt-6">
            <button className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-cyan-600 hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500">
              <Plus className="h-4 w-4 mr-2" />
              Upload Photos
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
          Upload photos and visual media
        </p>
      </div>
      <div className="bg-white shadow rounded-lg p-6">
        <div className="text-center py-12">
          <Upload className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No files uploaded</h3>
          <p className="mt-1 text-sm text-gray-500">Get started by uploading your first photo.</p>
          <div className="mt-6">
            <button className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-cyan-600 hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500">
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
        <h1 className="text-2xl font-bold text-gray-900">Photojournalist Reports</h1>
        <p className="mt-1 text-sm text-gray-500">
          View photo analytics and engagement metrics
        </p>
      </div>
      <div className="bg-white shadow rounded-lg p-6">
        <p className="text-gray-500">Photo analytics and engagement reports will be displayed here.</p>
      </div>
    </div>
  );
};

export default PhotojournalistSubAdmin;









