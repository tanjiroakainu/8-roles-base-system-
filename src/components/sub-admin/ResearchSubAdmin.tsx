import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { FileText, Upload, Eye, Edit, BarChart3, Plus } from 'lucide-react';
import ResearchCategoryManagement from './research/ResearchCategoryManagement';

const ResearchSubAdmin: React.FC = () => {
  const { pathname } = window.location;
  
  // If we're on the categories path, show category management
  if (pathname.includes('/categories')) {
    return <ResearchCategoryManagement />;
  }
  
  return (
    <Routes>
      <Route path="/" element={<ResearchDashboard />} />
      <Route path="/studies" element={<StudiesManagement />} />
      <Route path="/upload" element={<FileUpload />} />
      <Route path="/reports" element={<Reports />} />
    </Routes>
  );
};

const ResearchDashboard: React.FC = () => {
  const stats = [
    { name: 'Research Studies', value: '45', icon: FileText, change: '+8%', changeType: 'positive' },
    { name: 'Data Analysis', value: '23', icon: Edit, change: '+3', changeType: 'positive' },
    { name: 'Research Views', value: '3,456', icon: Eye, change: '+18%', changeType: 'positive' },
    { name: 'Datasets', value: '67', icon: Upload, change: '+12%', changeType: 'positive' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Research Section Management</h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage research studies, data analysis, and academic content
        </p>
        <div className="mt-2">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
            Research Section Head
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
                <span className="rounded-lg inline-flex p-3 bg-indigo-50 text-indigo-700 ring-4 ring-white">
                  <Plus className="h-6 w-6" />
                </span>
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-medium text-gray-900">Create Study</h3>
                <p className="mt-2 text-sm text-gray-500">
                  Start new research project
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
                <h3 className="text-lg font-medium text-gray-900">Upload Data</h3>
                <p className="mt-2 text-sm text-gray-500">
                  Upload research datasets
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
                <h3 className="text-lg font-medium text-gray-900">Analyze Data</h3>
                <p className="mt-2 text-sm text-gray-500">
                  Review and analyze research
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
                <h3 className="text-lg font-medium text-gray-900">View Reports</h3>
                <p className="mt-2 text-sm text-gray-500">
                  Check research metrics
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const StudiesManagement: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Research Studies Management</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage all research studies and data analysis
          </p>
        </div>
        <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
          <Plus className="h-4 w-4 mr-2" />
          New Study
        </button>
      </div>
      <div className="bg-white shadow rounded-lg p-6">
        <div className="text-center py-12">
          <FileText className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No research studies found</h3>
          <p className="mt-1 text-sm text-gray-500">Get started by creating your first research study.</p>
          <div className="mt-6">
            <button className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
              <Plus className="h-4 w-4 mr-2" />
              Create Study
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
          Upload research data and supporting documents
        </p>
      </div>
      <div className="bg-white shadow rounded-lg p-6">
        <div className="text-center py-12">
          <Upload className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No files uploaded</h3>
          <p className="mt-1 text-sm text-gray-500">Get started by uploading your first research file.</p>
          <div className="mt-6">
            <button className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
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
        <h1 className="text-2xl font-bold text-gray-900">Research Reports</h1>
        <p className="mt-1 text-sm text-gray-500">
          View research analytics and study metrics
        </p>
      </div>
      <div className="bg-white shadow rounded-lg p-6">
        <p className="text-gray-500">Research analytics and study reports will be displayed here.</p>
      </div>
    </div>
  );
};

export default ResearchSubAdmin;








