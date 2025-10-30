import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ClipboardList, Target } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { getTasksByUser } from '../../utils/taskStorage';
import { Task } from '../../types';

interface TaskWidgetProps {
  showRecent?: boolean;
}

const TaskWidget: React.FC<TaskWidgetProps> = ({ showRecent = true }) => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    if (user) {
      const userTasks = getTasksByUser(user.id);
      setTasks(userTasks);
    }
  }, [user]);

  const taskStats = {
    total: tasks.length,
    completed: tasks.filter(t => t.status === 'completed').length,
    inProgress: tasks.filter(t => t.status === 'in-progress').length,
    pending: tasks.filter(t => t.status === 'pending').length,
  };

  if (tasks.length === 0 && !showRecent) return null;

  return (
    <>
      {/* Task Stats Card */}
      <div className="bg-white overflow-hidden shadow rounded-lg">
        <div className="p-5">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <ClipboardList className="h-6 w-6 text-gray-400" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">My Tasks</dt>
                <dd className="flex items-baseline">
                  <div className="text-2xl font-semibold text-gray-900">
                    {taskStats.completed}/{taskStats.total}
                  </div>
                  <div className={`ml-2 flex items-baseline text-sm font-semibold ${
                    taskStats.inProgress > 0 ? 'text-yellow-600' : 'text-green-600'
                  }`}>
                    {taskStats.inProgress > 0 ? `${taskStats.inProgress} in progress` : 'All done!'}
                  </div>
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Tasks */}
      {showRecent && tasks.length > 0 && (
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg leading-6 font-medium text-gray-900">Recent Tasks</h3>
              <Link to="/dashboard/tasks" className="text-sm text-indigo-600 hover:text-indigo-900">
                View all tasks
              </Link>
            </div>
            <div className="mt-5">
              <div className="flow-root">
                <ul className="-my-5 divide-y divide-gray-200">
                  {tasks.slice(0, 3).map((task) => (
                    <li key={task.id} className="py-4">
                      <div className="flex items-center space-x-4">
                        <div className="flex-shrink-0">
                          <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center">
                            <Target className="h-4 w-4 text-indigo-600" />
                          </div>
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {task.title}
                          </p>
                          <p className="text-sm text-gray-500 truncate">
                            {task.completionPercentage}% complete • {task.status}
                          </p>
                        </div>
                        <div className="flex-shrink-0">
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-indigo-600 h-2 rounded-full" 
                              style={{ width: `${task.completionPercentage}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick Action Link */}
      <Link to="/dashboard/tasks" className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-500 rounded-lg border border-gray-200 hover:border-gray-300 block">
        <div>
          <span className="rounded-lg inline-flex p-3 bg-purple-50 text-purple-700 ring-4 ring-white">
            <ClipboardList className="h-6 w-6" />
          </span>
        </div>
        <div className="mt-4">
          <h3 className="text-lg font-medium text-gray-900">My Tasks</h3>
          <p className="mt-2 text-sm text-gray-500">
            View and manage assigned tasks
          </p>
        </div>
      </Link>
    </>
  );
};

export default TaskWidget;

