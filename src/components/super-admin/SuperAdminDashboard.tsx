import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Users, 
  UserCheck,
  FileText,
  BarChart3
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import UserManagement from './UserManagement';
import SuperAdminProfile from './SuperAdminProfile';
import SuperAdminSubAdminPosts from '../sub-admin/SuperAdminSubAdminPosts';
import SuperAdminAnalytics from './SuperAdminAnalytics';

const SuperAdminDashboard: React.FC = () => {
  const location = useLocation();
  const pathname = location.pathname;
  
  // Determine which component to render based on the current path
  // Check for exact paths first
  if (pathname === '/dashboard/sub-admin-posts' || pathname.includes('/sub-admin-posts')) {
    return <SuperAdminSubAdminPosts />;
  }
  
  if (pathname === '/dashboard/analytics' || pathname.includes('/analytics')) {
    return <SuperAdminAnalytics />;
  }
  
  if (pathname === '/dashboard/users' || pathname.includes('/users')) {
    return <UserManagement />;
  }
  
  if (pathname === '/dashboard/profile' || pathname.includes('/profile')) {
    return <SuperAdminProfile />;
  }
  
  // Default to dashboard overview for /dashboard or /dashboard/
  return <DashboardOverview />;
};

const DashboardOverview: React.FC = () => {
  const { user, users } = useAuth();
  
  const totalUsers = users.length;
  const activeUsers = users.filter(u => u.isActive).length;
  const subAdmins = users.filter(u => u.role === 'sub-admin').length;
  const admins = users.filter(u => u.role === 'admin').length;
  
  const stats = [
    { name: 'Total Users', value: totalUsers.toString(), icon: Users, change: `${activeUsers} active`, changeType: 'positive' },
    { name: 'Active Users', value: activeUsers.toString(), icon: UserCheck, change: `${Math.round((activeUsers / (totalUsers || 1)) * 100)}%`, changeType: 'positive' },
    { name: 'Sub Admins', value: subAdmins.toString(), icon: Users, change: 'Total', changeType: 'positive' },
    { name: 'Admins', value: admins.toString(), icon: Users, change: 'Total', changeType: 'positive' },
  ];

  const recentActivity = [
    { id: 1, user: 'John Doe', action: 'Created new sub-admin', role: 'News Editor', time: '2 minutes ago' },
    { id: 2, user: 'Jane Smith', action: 'Updated permissions', role: 'Sports Editor', time: '15 minutes ago' },
    { id: 3, user: 'Mike Johnson', action: 'Added new file access', role: 'Layout Manager', time: '1 hour ago' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Super Admin Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">
          Welcome back, {user?.firstName}! Here's what's happening in your system.
        </p>
        <div className="mt-2">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
            EIC - Editor in Chief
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

      {/* Recent Activity */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Recent Activity</h3>
          <div className="mt-5">
            <div className="flow-root">
              <ul className="-my-5 divide-y divide-gray-200">
                {recentActivity.map((activity) => (
                  <li key={activity.id} className="py-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center">
                          <span className="text-sm font-medium text-indigo-600">
                            {activity.user.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {activity.user} {activity.action}
                        </p>
                        <p className="text-sm text-gray-500 truncate">
                          {activity.role} • {activity.time}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Quick Actions</h3>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Link to="/dashboard/users" className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-500 rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-md transition-shadow">
              <div>
                <span className="rounded-lg inline-flex p-3 bg-indigo-50 text-indigo-700 ring-4 ring-white">
                  <Users className="h-6 w-6" />
                </span>
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-medium">
                  <span className="absolute inset-0" aria-hidden="true" />
                  User Management
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  Manage users, roles, and permissions
                </p>
              </div>
            </Link>

            <Link to="/dashboard/sub-admin-posts" className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-500 rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-md transition-shadow">
              <div>
                <span className="rounded-lg inline-flex p-3 bg-green-50 text-green-700 ring-4 ring-white">
                  <FileText className="h-6 w-6" />
                </span>
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-medium">
                  <span className="absolute inset-0" aria-hidden="true" />
                  Sub-Admin Posts
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  View all posts from sub-admins by category
                </p>
              </div>
            </Link>

            <Link to="/dashboard/analytics" className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-500 rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-md transition-shadow">
              <div>
                <span className="rounded-lg inline-flex p-3 bg-yellow-50 text-yellow-700 ring-4 ring-white">
                  <BarChart3 className="h-6 w-6" />
                </span>
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-medium">
                  <span className="absolute inset-0" aria-hidden="true" />
                  Analytics
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  View system charts and reports
                </p>
              </div>
            </Link>

          </div>
        </div>
      </div>
    </div>
  );
};

export default SuperAdminDashboard;