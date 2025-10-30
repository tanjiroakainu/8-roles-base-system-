import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Users, BarChart3, Plus, CheckCircle2, Target, ClipboardList, FileText } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { createTask, getTasksByCreator } from '../../utils/taskStorage';
import { Task } from '../../types';
import UserManagement from '../super-admin/UserManagement';
import AdminSubAdminPosts from '../sub-admin/AdminSubAdminPosts';
import AdminAnalytics from './AdminAnalytics';

const AdminDashboard: React.FC = () => {
  const location = useLocation();
  const pathname = location.pathname;
  
  // Determine which component to render based on the current path
  // Check for exact paths first
  if (pathname === '/dashboard/sub-admin-posts' || pathname.includes('/sub-admin-posts')) {
    return <AdminSubAdminPosts />;
  }
  
  if (pathname === '/dashboard/analytics' || pathname.includes('/analytics')) {
    return <AdminAnalytics />;
  }
  
  if (pathname === '/dashboard/tasks' || pathname.includes('/tasks')) {
    return <TaskManagement />;
  }
  
  if (pathname === '/dashboard/users' || pathname.includes('/users')) {
    return <UserManagement />;
  }
  
  if (pathname === '/dashboard/reports' || pathname.includes('/reports')) {
    return <Reports />;
  }
  
  // Default to dashboard overview for /dashboard or /dashboard/
  return <DashboardOverview />;
};

const DashboardOverview: React.FC = () => {
  const { user, users } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [stats, setStats] = useState({
    totalTasks: 0,
    assignedTasks: 0,
    completedTasks: 0,
    pendingTasks: 0
  });

  useEffect(() => {
    if (user) {
      const adminTasks = getTasksByCreator(user.id);
      setTasks(adminTasks);
      
      const total = adminTasks.length;
      const completed = adminTasks.filter(t => t.status === 'completed').length;
      const pending = adminTasks.filter(t => t.status === 'pending').length;
      
      setStats({
        totalTasks: total,
        assignedTasks: total,
        completedTasks: completed,
        pendingTasks: pending
      });
    }
  }, [user]);

  const statsCards = [
    { name: 'Total Tasks Created', value: stats.totalTasks.toString(), icon: Target, change: `${stats.completedTasks} completed`, changeType: 'positive' },
    { name: 'Assigned Tasks', value: stats.assignedTasks.toString(), icon: ClipboardList, change: `${stats.pendingTasks} pending`, changeType: 'neutral' },
    { name: 'Completed', value: stats.completedTasks.toString(), icon: CheckCircle2, change: `${Math.round(stats.completedTasks / (stats.totalTasks || 1) * 100)}%`, changeType: 'positive' },
    { name: 'Active Sub-Admins', value: users.filter(u => u.role === 'sub-admin' && u.isActive).length.toString(), icon: Users, change: 'Active', changeType: 'positive' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">
          Welcome back, {user?.firstName}! Manage tasks and monitor sub-admin progress.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {statsCards.map((stat) => (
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
                        stat.changeType === 'positive' ? 'text-green-600' : 'text-gray-600'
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

      {/* Task Progress Chart */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">Task Progress Overview</h3>
          <div className="grid grid-cols-3 gap-4">
            {stats.totalTasks > 0 && (
              <>
                <div className="text-center">
                  <div className="text-3xl font-bold text-indigo-600">{stats.pendingTasks}</div>
                  <div className="text-sm text-gray-500 mt-1">Pending</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-600">{tasks.filter(t => t.status === 'in-progress').length}</div>
                  <div className="text-sm text-gray-500 mt-1">In Progress</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">{stats.completedTasks}</div>
                  <div className="text-sm text-gray-500 mt-1">Completed</div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Quick Actions</h3>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Link to="/dashboard/tasks" className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-500 rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-md transition-shadow">
              <div>
                <span className="rounded-lg inline-flex p-3 bg-indigo-50 text-indigo-700 ring-4 ring-white">
                  <Plus className="h-6 w-6" />
                </span>
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-medium text-gray-900">
                  <span className="absolute inset-0" aria-hidden="true" />
                  Create Task
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  Assign new tasks to sub-admins
                </p>
              </div>
            </Link>

            <Link to="/dashboard/tasks" className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-500 rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-md transition-shadow">
              <div>
                <span className="rounded-lg inline-flex p-3 bg-green-50 text-green-700 ring-4 ring-white">
                  <ClipboardList className="h-6 w-6" />
                </span>
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-medium text-gray-900">
                  <span className="absolute inset-0" aria-hidden="true" />
                  View Tasks
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  Monitor task progress and status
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
                <h3 className="text-lg font-medium text-gray-900">
                  <span className="absolute inset-0" aria-hidden="true" />
                  Analytics
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  View charts and reports
                </p>
              </div>
            </Link>

            <Link to="/dashboard/sub-admin-posts" className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-500 rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-md transition-shadow">
              <div>
                <span className="rounded-lg inline-flex p-3 bg-purple-50 text-purple-700 ring-4 ring-white">
                  <FileText className="h-6 w-6" />
                </span>
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-medium text-gray-900">
                  <span className="absolute inset-0" aria-hidden="true" />
                  Sub-Admin Posts
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  View all sub-admin posts
                </p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

const TaskManagement: React.FC = () => {
  const { user, users } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedSubAdmin, setSelectedSubAdmin] = useState<string>('');
  const [taskForm, setTaskForm] = useState({
    title: '',
    description: '',
    percentage: 0,
    dueDate: ''
  });

  useEffect(() => {
    if (user) {
      const adminTasks = getTasksByCreator(user.id);
      setTasks(adminTasks);
    }
  }, [user]);

  const handleCreateTask = () => {
    if (!selectedSubAdmin || !taskForm.title) {
      alert('Please fill in all required fields');
      return;
    }

    const subAdmin = users.find(u => u.id === selectedSubAdmin);
    if (!subAdmin) return;

    const newTask: Omit<Task, 'id' | 'createdAt' | 'updatedAt'> = {
      title: taskForm.title,
      description: taskForm.description,
      assignedTo: selectedSubAdmin,
      assignedByName: `${subAdmin.firstName} ${subAdmin.lastName}`,
      assignedBy: user?.id || '',
      percentage: taskForm.percentage,
      status: 'pending',
      completionPercentage: 0,
      dueDate: taskForm.dueDate ? new Date(taskForm.dueDate) : undefined
    };

    createTask(newTask);
    setTasks(getTasksByCreator(user?.id || ''));
    setShowModal(false);
    setTaskForm({ title: '', description: '', percentage: 0, dueDate: '' });
    setSelectedSubAdmin('');
  };

  const subAdmins = users.filter(u => u.role === 'sub-admin');

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Task Management</h1>
          <p className="mt-1 text-sm text-gray-500">
            Create and manage tasks for sub-admins
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700"
        >
          <Plus className="h-4 w-4 mr-2" />
          Create Task
        </button>
      </div>

      {/* Tasks List */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Task</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assigned To</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Progress</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {tasks.map((task) => (
              <tr key={task.id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div>
                    <div className="text-sm font-medium text-gray-900">{task.title}</div>
                    <div className="text-sm text-gray-500">{task.description}</div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{task.assignedByName}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div className="bg-indigo-600 h-2.5 rounded-full" style={{ width: `${task.completionPercentage}%` }}></div>
                    </div>
                    <span className="ml-2 text-sm text-gray-600">{task.completionPercentage}%</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    task.status === 'completed' ? 'bg-green-100 text-green-800' :
                    task.status === 'in-progress' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {task.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {new Date(task.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Create Task Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Create New Task</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Assign To</label>
                <select
                  value={selectedSubAdmin}
                  onChange={(e) => setSelectedSubAdmin(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  required
                >
                  <option value="">Select Sub-Admin</option>
                  {subAdmins.map((subAdmin) => (
                    <option key={subAdmin.id} value={subAdmin.id}>
                      {subAdmin.firstName} {subAdmin.lastName} ({subAdmin.specificRole})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Task Title</label>
                <input
                  type="text"
                  value={taskForm.title}
                  onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={taskForm.description}
                  onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  rows={3}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Weight/Priority (%)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={taskForm.percentage}
                  onChange={(e) => setTaskForm({ ...taskForm, percentage: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
                <input
                  type="date"
                  value={taskForm.dueDate}
                  onChange={(e) => setTaskForm({ ...taskForm, dueDate: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateTask}
                  className="px-4 py-2 border border-transparent rounded-md text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700"
                >
                  Create Task
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const Reports: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
        <p className="mt-1 text-sm text-gray-500">
          Generate and view system reports
        </p>
      </div>
      <div className="bg-white shadow rounded-lg p-6">
        <p className="text-gray-500">Reports interface will be implemented here.</p>
      </div>
    </div>
  );
};

export default AdminDashboard;
