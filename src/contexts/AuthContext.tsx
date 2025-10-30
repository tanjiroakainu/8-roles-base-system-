import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, AuthContextType, Permission, SubAdminRole, CreateSubAdminData, CreateAdminData, AdminRole } from '../types';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock data for development
const mockUsers: User[] = [
  {
    id: '1',
    email: 'superadmin@gmail.com',
    password: 'password123',
    firstName: 'Super',
    lastName: 'Admin',
    role: 'super-admin',
    specificRole: 'EIC',
    permissions: getAllPermissions(),
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '2',
    email: 'admin@gmail.com',
    password: 'admin123',
    firstName: 'Admin',
    lastName: 'User',
    role: 'admin',
    specificRole: 'Admin',
    permissions: getAdminPermissions(),
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '3',
    email: 'subadmin@gmail.com',
    password: 'subadmin123',
    firstName: 'Sub',
    lastName: 'Admin',
    role: 'sub-admin',
    specificRole: 'News',
    permissions: getSubAdminPermissions('News'),
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
    createdBy: '1',
  },
];

function getAllPermissions(): Permission[] {
  return [
    { id: '1', name: 'Dashboard Access', description: 'Access to dashboard', resource: 'dashboard', action: 'read', path: '/dashboard' },
    { id: '2', name: 'User Management', description: 'Manage users', resource: 'users', action: 'write', path: '/users' },
    { id: '5', name: 'Settings', description: 'System settings', resource: 'settings', action: 'write', path: '/settings' },
    { id: '15', name: 'Profile Access', description: 'Access to profile page', resource: 'profile', action: 'read', path: '/profile' },
    { id: '16', name: 'Content Management', description: 'Manage content', resource: 'content', action: 'write', path: '/content' },
    { id: '17', name: 'Reports', description: 'View reports', resource: 'reports', action: 'read', path: '/reports' },
  ];
}

function getAdminPermissions(): Permission[] {
  return [
    { id: '1', name: 'Dashboard Access', description: 'Access to dashboard', resource: 'dashboard', action: 'read', path: '/dashboard' },
  ];
}

function getSubAdminPermissions(role: SubAdminRole): Permission[] {
  const basePermissions = [
    { id: '1', name: 'Dashboard Access', description: 'Access to dashboard', resource: 'dashboard', action: 'read', path: '/dashboard' },
    { id: '15', name: 'Profile Access', description: 'Access to profile page', resource: 'profile', action: 'read', path: '/profile' },
  ];

  const roleSpecificPermissions: Record<SubAdminRole, Permission[]> = {
    'News': [
      { id: '6', name: 'News Management', description: 'Manage news content', resource: 'news', action: 'write', path: '/news' },
    ],
    'Editorial': [
      { id: '7', name: 'Editorial Management', description: 'Manage editorial content', resource: 'editorial', action: 'write', path: '/editorial' },
    ],
    'Literary': [
      { id: '8', name: 'Literary Management', description: 'Manage literary content', resource: 'literary', action: 'write', path: '/literary' },
    ],
    'Feature': [
      { id: '9', name: 'Feature Management', description: 'Manage feature content', resource: 'feature', action: 'write', path: '/feature' },
    ],
    'Research': [
      { id: '10', name: 'Research Management', description: 'Manage research content', resource: 'research', action: 'write', path: '/research' },
    ],
    'Sports': [
      { id: '11', name: 'Sports Management', description: 'Manage sports content', resource: 'sports', action: 'write', path: '/sports' },
    ],
    'Layout': [
      { id: '12', name: 'Layout Management', description: 'Manage layout', resource: 'layout', action: 'write', path: '/layout' },
    ],
    'Cartoonist': [
      { id: '13', name: 'Cartoon Management', description: 'Manage cartoons', resource: 'cartoon', action: 'write', path: '/cartoon' },
    ],
    'Photojournalist': [
      { id: '14', name: 'Photo Management', description: 'Manage photos', resource: 'photos', action: 'write', path: '/photos' },
    ],
  };

  return [...basePermissions, ...roleSpecificPermissions[role]];
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        // Ensure we have valid user data and clean up any duplicates
        if (parsedUser && typeof parsedUser === 'object') {
          // Remove any potential duplicate fields
          const cleanedUser = {
            id: parsedUser.id,
            email: parsedUser.email,
            password: parsedUser.password,
            firstName: parsedUser.firstName,
            lastName: parsedUser.lastName,
            role: parsedUser.role,
            specificRole: parsedUser.specificRole,
            permissions: parsedUser.permissions,
            isActive: parsedUser.isActive,
            createdAt: parsedUser.createdAt,
            updatedAt: parsedUser.updatedAt,
            createdBy: parsedUser.createdBy,
          };
          setUser(cleanedUser);
        }
      } catch (error) {
        console.error('Error parsing user data:', error);
        localStorage.removeItem('user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<void> => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const foundUser = mockUsers.find(u => u.email === email && u.password === password);
    
    if (foundUser) {
      // Clean up user data before setting it
      const cleanUserData = {
        id: foundUser.id,
        email: foundUser.email,
        password: foundUser.password,
        firstName: foundUser.firstName,
        lastName: foundUser.lastName,
        role: foundUser.role,
        specificRole: foundUser.specificRole,
        permissions: foundUser.permissions,
        isActive: foundUser.isActive,
        createdAt: foundUser.createdAt,
        updatedAt: foundUser.updatedAt,
        createdBy: foundUser.createdBy,
      };
      setUser(cleanUserData);
      localStorage.setItem('user', JSON.stringify(cleanUserData));
    } else {
      throw new Error('Invalid credentials');
    }
    
    setIsLoading(false);
  };

  const logout = (): void => {
    setUser(null);
    localStorage.removeItem('user');
  };


  const hasPermission = (resource: string, action: string): boolean => {
    if (!user) return false;
    return user.permissions.some(p => p.resource === resource && p.action === action);
  };

  const hasAccessToPath = (path: string): boolean => {
    if (!user) return false;
    return user.permissions.some(p => p.path === path);
  };

  const createSubAdmin = async (data: CreateSubAdminData): Promise<void> => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Check if user already exists
    const existingUser = mockUsers.find(u => u.email === data.email);
    if (existingUser) {
      throw new Error('User already exists');
    }
    
    // Create new sub-admin user
    const newUser: User = {
      id: Date.now().toString(),
      ...data,
      role: 'sub-admin',
      permissions: getSubAdminPermissions(data.specificRole),
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
      createdBy: user?.id,
    };
    
    mockUsers.push(newUser);
    setIsLoading(false);
  };

  const createAdmin = async (data: CreateAdminData): Promise<void> => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Check if user already exists
    const existingUser = mockUsers.find(u => u.email === data.email);
    if (existingUser) {
      throw new Error('User already exists');
    }
    
    // Create new admin user with simplified role
    const newUser: User = {
      id: Date.now().toString(),
      ...data,
      role: 'admin',
      specificRole: 'Admin' as AdminRole,
      permissions: getAdminPermissions(),
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
      createdBy: user?.id,
    };
    
    mockUsers.push(newUser);
    setIsLoading(false);
  };

  const updateUser = async (userId: string, updates: Partial<User>): Promise<void> => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const userIndex = mockUsers.findIndex(u => u.id === userId);
    if (userIndex !== -1) {
      mockUsers[userIndex] = { ...mockUsers[userIndex], ...updates, updatedAt: new Date() };
      
      // Update current user if it's the same user
      if (user?.id === userId) {
        setUser(mockUsers[userIndex]);
        localStorage.setItem('user', JSON.stringify(mockUsers[userIndex]));
      }
    }
    
    setIsLoading(false);
  };

  const deleteUser = async (userId: string): Promise<void> => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const userIndex = mockUsers.findIndex(u => u.id === userId);
    if (userIndex !== -1) {
      mockUsers.splice(userIndex, 1);
      
      // Logout current user if they were deleted
      if (user?.id === userId) {
        logout();
      }
    }
    
    setIsLoading(false);
  };

  const value: AuthContextType = {
    user,
    login,
    logout,
    hasPermission,
    hasAccessToPath,
    isLoading,
    createSubAdmin,
    createAdmin,
    updateUser,
    deleteUser,
    users: mockUsers,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

// Export mock data for other components
export { mockUsers, getSubAdminPermissions };
