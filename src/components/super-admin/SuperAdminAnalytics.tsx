import React, { useState, useEffect } from 'react';
import { getArticles } from '../../utils/articleStorage';
import { getTasks } from '../../utils/taskStorage';
import { useAuth } from '../../contexts/AuthContext';
import { Article } from '../../utils/articleStorage';
import { Task } from '../../types';
import { FileText, TrendingUp, Target, Users, Calendar, BarChart3 } from 'lucide-react';

const SuperAdminAnalytics: React.FC = () => {
  const { users } = useAuth();
  const [articles, setArticles] = useState<Article[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  
  // Only show these sections: news, editorial, literary (library), feature, sports
  const allowedSections = ['news', 'editorial', 'literary', 'feature', 'sports'];
  const sectionNames: { [key: string]: string } = {
    'news': 'News',
    'editorial': 'Editorial',
    'literary': 'Library',
    'feature': 'Feature',
    'sports': 'Sports'
  };

  useEffect(() => {
    // Load all articles
    const allArticles = getArticles();
    const filteredArticles = allArticles.filter(article => 
      allowedSections.includes(article.section)
    );
    setArticles(filteredArticles);
    
    // Load all tasks (super-admin can see all tasks)
    const allTasks = getTasks();
    setTasks(allTasks);
  }, []);

  // Calculate posts by section
  const postsBySection = allowedSections.reduce((acc, section) => {
    acc[section] = articles.filter(a => a.section === section).length;
    return acc;
  }, {} as { [key: string]: number });

  // Calculate posts by category
  const postsByCategory: { [key: string]: number } = {};
  articles.forEach(article => {
    if (article.categoryName) {
      postsByCategory[article.categoryName] = (postsByCategory[article.categoryName] || 0) + 1;
    }
  });

  // Calculate posts by sub-admin
  const postsBySubAdmin: { [key: string]: { name: string; count: number; role: string } } = {};
  articles.forEach(article => {
    if (article.createdBy) {
      const subAdmin = users.find(u => u.id === article.createdBy);
      if (subAdmin) {
        const key = subAdmin.id;
        if (!postsBySubAdmin[key]) {
          postsBySubAdmin[key] = {
            name: `${subAdmin.firstName} ${subAdmin.lastName}`,
            count: 0,
            role: subAdmin.specificRole || 'Sub-Admin'
          };
        }
        postsBySubAdmin[key].count += 1;
      }
    }
  });

  // Task statistics (all tasks in system)
  const taskStats = {
    total: tasks.length,
    completed: tasks.filter(t => t.status === 'completed').length,
    inProgress: tasks.filter(t => t.status === 'in-progress').length,
    pending: tasks.filter(t => t.status === 'pending').length,
    completionRate: tasks.length > 0 ? Math.round((tasks.filter(t => t.status === 'completed').length / tasks.length) * 100) : 0
  };

  // Posts over time (last 7 days)
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    return date.toISOString().split('T')[0];
  });

  const postsOverTime = last7Days.map(date => {
    const count = articles.filter(article => {
      const articleDate = new Date(article.createdAt).toISOString().split('T')[0];
      return articleDate === date;
    }).length;
    return { date, count };
  });

  const maxPosts = Math.max(...postsOverTime.map(p => p.count), 1);

  // User statistics
  const userStats = {
    total: users.length,
    active: users.filter(u => u.isActive).length,
    subAdmins: users.filter(u => u.role === 'sub-admin').length,
    admins: users.filter(u => u.role === 'admin').length,
    superAdmins: users.filter(u => u.role === 'super-admin').length
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">System Analytics & Reports</h1>
        <p className="mt-1 text-sm text-gray-500">
          Comprehensive analytics of all system data including sub-admin posts, tasks, and users
        </p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Total Posts</dt>
                  <dd className="text-2xl font-semibold text-gray-900">{articles.length}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Target className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Total Tasks</dt>
                  <dd className="text-2xl font-semibold text-gray-900">{taskStats.total}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Total Users</dt>
                  <dd className="text-2xl font-semibold text-gray-900">{userStats.total}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <TrendingUp className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Task Completion</dt>
                  <dd className="text-2xl font-semibold text-gray-900">{taskStats.completionRate}%</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Posts by Section - Bar Chart */}
        <div className="bg-white shadow rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">Posts by Section</h3>
            <BarChart3 className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {allowedSections.map((section) => {
              const count = postsBySection[section] || 0;
              const percentage = articles.length > 0 ? (count / articles.length) * 100 : 0;
              return (
                <div key={section}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">{sectionNames[section]}</span>
                    <span className="text-sm text-gray-900 font-semibold">{count}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div
                      className="bg-indigo-600 h-4 rounded-full transition-all"
                      style={{ width: `${percentage}%` }}
                    >
                      <span className="text-xs text-white px-2 flex items-center h-full">
                        {percentage > 10 ? `${Math.round(percentage)}%` : ''}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Posts Over Time - Line/Bar Chart */}
        <div className="bg-white shadow rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">Posts Over Time (Last 7 Days)</h3>
            <Calendar className="h-5 w-5 text-gray-400" />
          </div>
          <div className="flex items-end justify-between h-48 space-x-2">
            {postsOverTime.map((item, index) => {
              const height = (item.count / maxPosts) * 100;
              const date = new Date(item.date);
              const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
              return (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div className="w-full flex flex-col items-center justify-end h-full">
                    <div
                      className="w-full bg-indigo-600 rounded-t hover:bg-indigo-700 transition-colors relative group"
                      style={{ height: `${Math.max(height, 5)}%` }}
                    >
                      <span className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs text-gray-600 opacity-0 group-hover:opacity-100 whitespace-nowrap">
                        {item.count} posts
                      </span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-t" style={{ height: `${Math.max(100 - height, 95)}%` }} />
                  </div>
                  <div className="mt-2 text-xs text-gray-600 text-center">
                    <div>{dayName}</div>
                    <div className="text-gray-400">{date.getDate()}/{date.getMonth() + 1}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* More Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Categories */}
        <div className="bg-white shadow rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">Top Categories</h3>
            <FileText className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-3">
            {Object.entries(postsByCategory)
              .sort(([, a], [, b]) => b - a)
              .slice(0, 8)
              .map(([category, count]) => {
                const percentage = articles.length > 0 ? (count / articles.length) * 100 : 0;
                return (
                  <div key={category}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-gray-700 truncate">{category}</span>
                      <span className="text-sm text-gray-900 font-semibold ml-2">{count}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            {Object.keys(postsByCategory).length === 0 && (
              <p className="text-sm text-gray-500 text-center py-4">No categories with posts yet</p>
            )}
          </div>
        </div>

        {/* Posts by Sub-Admin */}
        <div className="bg-white shadow rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">Posts by Sub-Admin</h3>
            <Users className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-3">
            {Object.values(postsBySubAdmin)
              .sort((a, b) => b.count - a.count)
              .slice(0, 8)
              .map((subAdmin, index) => {
                const percentage = articles.length > 0 ? (subAdmin.count / articles.length) * 100 : 0;
                return (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex-1 min-w-0">
                        <span className="text-sm text-gray-900 font-medium block truncate">
                          {subAdmin.name}
                        </span>
                        <span className="text-xs text-gray-500">{subAdmin.role}</span>
                      </div>
                      <span className="text-sm text-gray-900 font-semibold ml-2">{subAdmin.count}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-green-600 h-2 rounded-full"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            {Object.keys(postsBySubAdmin).length === 0 && (
              <p className="text-sm text-gray-500 text-center py-4">No posts from sub-admins yet</p>
            )}
          </div>
        </div>
      </div>

      {/* Task Statistics */}
      <div className="bg-white shadow rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-medium text-gray-900">System Task Statistics</h3>
          <Target className="h-5 w-5 text-gray-400" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-gray-900">{taskStats.total}</div>
            <div className="text-sm text-gray-500 mt-1">Total Tasks</div>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600">{taskStats.completed}</div>
            <div className="text-sm text-gray-500 mt-1">Completed</div>
          </div>
          <div className="text-center p-4 bg-yellow-50 rounded-lg">
            <div className="text-2xl font-bold text-yellow-600">{taskStats.inProgress}</div>
            <div className="text-sm text-gray-500 mt-1">In Progress</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-gray-600">{taskStats.pending}</div>
            <div className="text-sm text-gray-500 mt-1">Pending</div>
          </div>
        </div>
        
        {/* Task Status Breakdown */}
        <div className="space-y-3">
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-medium text-gray-700">Completed</span>
              <span className="text-sm text-gray-900 font-semibold">
                {taskStats.completed} ({taskStats.completionRate}%)
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="bg-green-600 h-4 rounded-full transition-all"
                style={{ width: `${taskStats.completionRate}%` }}
              />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-medium text-gray-700">In Progress</span>
              <span className="text-sm text-gray-900 font-semibold">
                {taskStats.inProgress} ({taskStats.total > 0 ? Math.round((taskStats.inProgress / taskStats.total) * 100) : 0}%)
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="bg-yellow-600 h-4 rounded-full transition-all"
                style={{ width: `${taskStats.total > 0 ? (taskStats.inProgress / taskStats.total) * 100 : 0}%` }}
              />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-medium text-gray-700">Pending</span>
              <span className="text-sm text-gray-900 font-semibold">
                {taskStats.pending} ({taskStats.total > 0 ? Math.round((taskStats.pending / taskStats.total) * 100) : 0}%)
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="bg-gray-600 h-4 rounded-full transition-all"
                style={{ width: `${taskStats.total > 0 ? (taskStats.pending / taskStats.total) * 100 : 0}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* User Statistics */}
      <div className="bg-white shadow rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-medium text-gray-900">User Statistics</h3>
          <Users className="h-5 w-5 text-gray-400" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">{userStats.total}</div>
            <div className="text-sm text-gray-500 mt-1">Total Users</div>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600">{userStats.active}</div>
            <div className="text-sm text-gray-500 mt-1">Active Users</div>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="text-2xl font-bold text-purple-600">{userStats.subAdmins}</div>
            <div className="text-sm text-gray-500 mt-1">Sub-Admins</div>
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-lg">
            <div className="text-2xl font-bold text-orange-600">{userStats.admins}</div>
            <div className="text-sm text-gray-500 mt-1">Admins</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuperAdminAnalytics;

