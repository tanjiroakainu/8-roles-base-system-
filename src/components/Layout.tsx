import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  Menu, 
  X, 
  Home, 
  Users, 
  FileText, 
  LogOut,
  User as UserIcon,
  ChevronDown,
  Layers,
  ClipboardList,
  BarChart3
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user, logout, hasPermission } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // Close dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuOpen) {
        setUserMenuOpen(false);
      }
    };

    if (userMenuOpen) {
      document.addEventListener('click', handleClickOutside);
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [userMenuOpen]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: Home, roles: ['super-admin', 'admin', 'sub-admin'] },
    { name: 'Profile', href: '/dashboard/profile', icon: UserIcon, roles: ['super-admin', 'sub-admin'], resource: 'profile', action: 'read' },
    { name: 'Category Management', href: '/dashboard/categories', icon: Layers, roles: ['sub-admin'] },
    { name: 'Article Management', href: '/dashboard/articles', icon: FileText, roles: ['sub-admin'] },
    { name: 'Task Management', href: '/dashboard/tasks', icon: ClipboardList, roles: ['sub-admin', 'admin'] },
    { name: 'User Management', href: '/dashboard/users', icon: Users, roles: ['super-admin'], resource: 'users', action: 'write' },
    { name: 'Sub-Admin Posts', href: '/dashboard/sub-admin-posts', icon: FileText, roles: ['admin', 'super-admin'] },
    { name: 'Analytics', href: '/dashboard/analytics', icon: BarChart3, roles: ['admin', 'super-admin'] },
  ];

  const filteredNavigation = navigation.filter(item => {
    if (!item.roles.includes(user?.role || '')) return false;
    if (item.resource && item.action) {
      return hasPermission(item.resource, item.action);
    }
    return true;
  });

  const getRoleDisplayName = (role: string, specificRole?: string) => {
    if (role === 'super-admin') return 'Super Admin';
    if (role === 'sub-admin') return `Sub Admin (${specificRole})`;
    return role.charAt(0).toUpperCase() + role.slice(1);
  };

  return (
    <div className="h-screen flex overflow-hidden bg-gray-100">
      {/* Mobile sidebar */}
      <div className={`fixed inset-0 flex z-40 md:hidden ${sidebarOpen ? '' : 'hidden'}`}>
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)} />
        <div className="relative flex-1 flex flex-col max-w-xs w-full bg-red-900">
          <div className="absolute top-0 right-0 -mr-12 pt-2">
            <button
              className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="h-6 w-6 text-white" />
            </button>
          </div>
          <div className="flex-1 h-0 pt-5 pb-4 overflow-y-auto">
            <div className="flex-shrink-0 flex flex-col items-center px-4 text-center">
              <h2 className="text-white font-bold text-lg">Raminder Jangao</h2>
              <p className="text-red-200 text-xs mt-1">Fullstack Developer</p>
            </div>
            <nav className="mt-5 px-2 space-y-1">
              {filteredNavigation.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={`${
                      isActive
                        ? 'bg-red-800 text-white'
                        : 'text-red-100 hover:bg-red-800 hover:text-white'
                    } group flex items-center px-2 py-2 text-base font-medium rounded-md`}
                  >
                    <item.icon
                      className={`${
                        isActive ? 'text-red-300' : 'text-red-200 group-hover:text-red-100'
                      } mr-4 flex-shrink-0 h-6 w-6`}
                    />
                    {item.name}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden md:flex md:flex-shrink-0">
        <div className="flex flex-col w-64">
          <div className="flex flex-col h-0 flex-1 bg-red-900 border-r border-red-800">
            <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
              <div className="flex flex-col items-center flex-shrink-0 px-4 text-center">
                <h2 className="text-white font-bold text-lg">Raminder Jangao</h2>
                <p className="text-red-200 text-xs mt-1">Fullstack Developer</p>
              </div>
              <nav className="mt-5 flex-1 px-2 space-y-1">
                {filteredNavigation.map((item) => {
                  const isActive = location.pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`${
                        location.pathname === item.href || (item.href !== '/dashboard' && location.pathname.startsWith(item.href))
                          ? 'bg-red-800 text-white'
                          : 'text-red-100 hover:bg-red-800 hover:text-white'
                      } group flex items-center px-2 py-2 text-sm font-medium rounded-md`}
                    >
                      <item.icon
                        className={`${
                          location.pathname === item.href || (item.href !== '/dashboard' && location.pathname.startsWith(item.href)) ? 'text-red-300' : 'text-red-200 group-hover:text-red-100'
                        } mr-3 flex-shrink-0 h-6 w-6`}
                      />
                      {item.name}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex flex-col w-0 flex-1 overflow-hidden">
        {/* Top navigation */}
        <div className="relative z-10 flex-shrink-0 flex h-16 bg-red-600 shadow">
          <button
            className="px-4 border-r border-red-700 text-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-red-500 md:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>
          <div className="flex-1 px-4 flex justify-between">
            <div className="flex-1 flex">
              <div className="w-full flex md:ml-0">
                <div className="relative w-full text-red-100 focus-within:text-white">
                  <div className="absolute inset-y-0 left-0 flex items-center pointer-events-none">
                    <span className="text-sm text-red-100">
                      Welcome, {user?.firstName || ''} {user?.lastName || ''}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="ml-4 flex items-center md:ml-6">
              {/* User menu */}
              <div className="ml-3 relative">
                <div>
                  <button
                    className="max-w-xs bg-red-700 flex items-center text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 hover:bg-red-700"
                    onClick={(e) => {
                      e.stopPropagation();
                      setUserMenuOpen(!userMenuOpen);
                    }}
                  >
                    <span className="sr-only">Open user menu</span>
                    <div className="h-8 w-8 rounded-full bg-red-800 flex items-center justify-center">
                      <UserIcon className="h-5 w-5 text-white" />
                    </div>
                    <ChevronDown className="ml-2 h-4 w-4 text-red-100" />
                  </button>
                </div>
                {userMenuOpen && (
                  <div 
                    className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-50"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="px-4 py-2 text-sm text-gray-700 border-b">
                      <div className="font-medium truncate">{user?.firstName || ''} {user?.lastName || ''}</div>
                      <div className="text-gray-500 truncate">{user?.email}</div>
                      <div className="text-xs text-red-600 truncate">{getRoleDisplayName(user?.role || '', user?.specificRole)}</div>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleLogout();
                      }}
                      className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      <LogOut className="mr-3 h-4 w-4" />
                      Sign out
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1 relative overflow-y-auto focus:outline-none">
          <div className="py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
