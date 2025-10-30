import React, { useState, useEffect } from 'react';
import { CheckCircle2, Clock, AlertCircle, Target } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { getTasksByUser, updateTask } from '../../utils/taskStorage';
import { Task } from '../../types';

const SubAdminTaskManagement: React.FC = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    inProgress: 0,
    pending: 0
  });

  useEffect(() => {
    if (user) {
      const userTasks = getTasksByUser(user.id);
      setTasks(userTasks);
      
      const total = userTasks.length;
      const completed = userTasks.filter(t => t.status === 'completed').length;
      const inProgress = userTasks.filter(t => t.status === 'in-progress').length;
      const pending = userTasks.filter(t => t.status === 'pending').length;

      setStats({ total, completed, inProgress, pending });
    }
  }, [user]);

  const handleStatusChange = (taskId: string, newStatus: 'pending' | 'in-progress' | 'completed') => {
    updateTask(taskId, { status: newStatus });
    const updatedTasks = tasks.map(task => 
      task.id === taskId ? { ...task, status: newStatus } : task
    );
    setTasks(updatedTasks);
    
    // Update stats
    const total = updatedTasks.length;
    const completed = updatedTasks.filter(t => t.status === 'completed').length;
    const inProgress = updatedTasks.filter(t => t.status === 'in-progress').length;
    const pending = updatedTasks.filter(t => t.status === 'pending').length;
    setStats({ total, completed, inProgress, pending });
  };

  const handleCompletionUpdate = (taskId: string, percentage: number) => {
    updateTask(taskId, { completionPercentage: percentage });
    const updatedTasks = tasks.map(task => 
      task.id === taskId ? { ...task, completionPercentage: percentage } : task
    );
    setTasks(updatedTasks);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'in-progress':
        return 'bg-yellow-100 text-yellow-800';
      case 'pending':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const statsCards = [
    { name: 'Total Tasks', value: stats.total, icon: Target, color: 'text-blue-600' },
    { name: 'Completed', value: stats.completed, icon: CheckCircle2, color: 'text-green-600' },
    { name: 'In Progress', value: stats.inProgress, icon: Clock, color: 'text-yellow-600' },
    { name: 'Pending', value: stats.pending, icon: AlertCircle, color: 'text-gray-600' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">My Tasks</h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage your assigned tasks and track your progress
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {statsCards.map((stat) => (
          <div key={stat.name} className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">{stat.name}</dt>
                    <dd className="text-2xl font-semibold text-gray-900">{stat.value}</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tasks List */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Assigned Tasks</h3>
        </div>
        <div className="p-6">
          {tasks.length === 0 ? (
            <div className="text-center py-12">
              <Target className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No tasks assigned</h3>
              <p className="mt-1 text-sm text-gray-500">You don't have any tasks assigned yet.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {tasks.map((task) => (
                <div key={task.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1">
                      <h4 className="text-lg font-medium text-gray-900">{task.title}</h4>
                      <p className="text-sm text-gray-500 mt-1">{task.description}</p>
                    </div>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(task.status)}`}>
                      {task.status.replace('-', ' ')}
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-3">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium text-gray-700">Completion</span>
                      <span className="text-sm text-gray-600">{task.completionPercentage}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div 
                        className="bg-indigo-600 h-2.5 rounded-full transition-all" 
                        style={{ width: `${task.completionPercentage}%` }}
                      />
                    </div>
                  </div>

                  {/* Task Details */}
                  <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                    <div>
                      <span className="font-medium">Priority: </span>
                      <span>{task.percentage}%</span>
                    </div>
                    <div>
                      <span className="font-medium">Due Date: </span>
                      <span>{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No due date'}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-4 flex items-center justify-between pt-3 border-t border-gray-200">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleStatusChange(task.id, 'pending')}
                        className={`px-3 py-1 text-xs rounded-md ${
                          task.status === 'pending'
                            ? 'bg-gray-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        Pending
                      </button>
                      <button
                        onClick={() => handleStatusChange(task.id, 'in-progress')}
                        className={`px-3 py-1 text-xs rounded-md ${
                          task.status === 'in-progress'
                            ? 'bg-yellow-600 text-white'
                            : 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                        }`}
                      >
                        In Progress
                      </button>
                      <button
                        onClick={() => handleStatusChange(task.id, 'completed')}
                        className={`px-3 py-1 text-xs rounded-md ${
                          task.status === 'completed'
                            ? 'bg-green-600 text-white'
                            : 'bg-green-100 text-green-700 hover:bg-green-200'
                        }`}
                      >
                        Complete
                      </button>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={task.completionPercentage}
                        onChange={(e) => handleCompletionUpdate(task.id, parseInt(e.target.value))}
                        className="w-32"
                      />
                      <span className="text-sm text-gray-600 w-10">{task.completionPercentage}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SubAdminTaskManagement;

