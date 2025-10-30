import React from 'react';
import { useLocation } from 'react-router-dom';
import { FileText, Upload, Eye, Edit } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import NewsSubAdmin from './NewsSubAdmin';
import EditorialSubAdmin from './EditorialSubAdmin';
import LiterarySubAdmin from './LiterarySubAdmin';
import FeatureSubAdmin from './FeatureSubAdmin';
import ResearchSubAdmin from './ResearchSubAdmin';
import SportsSubAdmin from './SportsSubAdmin';
import LayoutSubAdmin from './LayoutSubAdmin';
import CartoonistSubAdmin from './CartoonistSubAdmin';
import PhotojournalistSubAdmin from './PhotojournalistSubAdmin';
import SubAdminProfile from './SubAdminProfile';
import SubAdminTaskManagement from './SubAdminTaskManagement';

const SubAdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const location = useLocation();

  // Render the appropriate sub-admin component based on user's specific role
  const renderSubAdminComponent = () => {
    // Check if we're on the tasks page
    if (location.pathname.includes('/tasks')) {
      return <SubAdminTaskManagement />;
    }

    switch (user?.specificRole) {
      case 'News':
        return <NewsSubAdmin />;
      case 'Editorial':
        return <EditorialSubAdmin />;
      case 'Literary':
        return <LiterarySubAdmin />;
      case 'Feature':
        return <FeatureSubAdmin />;
      case 'Research':
        return <ResearchSubAdmin />;
      case 'Sports':
        return <SportsSubAdmin />;
      case 'Layout':
        return <LayoutSubAdmin />;
      case 'Cartoonist':
        return <CartoonistSubAdmin />;
      case 'Photojournalist':
        return <PhotojournalistSubAdmin />;
      default:
        return <DefaultSubAdminDashboard />;
    }
  };

  // Check if we're on the profile page
  const isProfilePage = location.pathname === '/dashboard/profile' || location.pathname.includes('/profile');
  
  // If on profile page, render profile component
  if (isProfilePage) {
    return <SubAdminProfile />;
  }

  // Otherwise render the role-specific component
  return renderSubAdminComponent();
};

// Default dashboard for sub-admins without specific role
const DefaultSubAdminDashboard: React.FC = () => {
  const { user } = useAuth();
  
  const stats = [
    { name: 'Content Items', value: '156', icon: FileText, change: '+8%', changeType: 'positive' },
    { name: 'Files Uploaded', value: '89', icon: Upload, change: '+12%', changeType: 'positive' },
    { name: 'Views This Month', value: '2,456', icon: Eye, change: '+15%', changeType: 'positive' },
    { name: 'Edits Made', value: '234', icon: Edit, change: '+5%', changeType: 'positive' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Sub Admin Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">
          Welcome back, {user?.firstName}! Manage your assigned content.
        </p>
        <div className="mt-2">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
            {user?.specificRole || 'Sub Admin'} Section Head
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

      <div className="bg-white shadow rounded-lg p-6">
        <div className="text-center py-12">
          <div className="mx-auto h-12 w-12 rounded-full bg-indigo-100 flex items-center justify-center">
            <span className="text-indigo-600 text-xl">⚠️</span>
          </div>
          <h3 className="mt-2 text-sm font-medium text-gray-900">No specific role assigned</h3>
          <p className="mt-1 text-sm text-gray-500">
            Please contact your super administrator to assign a specific role for your account.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SubAdminDashboard;