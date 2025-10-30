// User roles and permissions
export type UserRole = 'super-admin' | 'admin' | 'sub-admin';

export type SuperAdminRole = 'EIC';
export type AdminRole = 'Admin';
export type SubAdminRole = 'News' | 'Editorial' | 'Literary' | 'Feature' | 'Research' | 'Sports' | 'Layout' | 'Cartoonist' | 'Photojournalist';

export interface User {
  id: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  specificRole?: SuperAdminRole | AdminRole | SubAdminRole;
  permissions: Permission[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  createdBy?: string; // For sub-admins created by super-admin
}

export interface Permission {
  id: string;
  name: string;
  description: string;
  resource: string; // e.g., 'dashboard', 'user-management', 'file-upload'
  action: string; // e.g., 'read', 'write', 'delete'
  path: string; // Route path
}

export interface RolePermission {
  role: SubAdminRole;
  permissions: Permission[];
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  hasPermission: (resource: string, action: string) => boolean;
  hasAccessToPath: (path: string) => boolean;
  isLoading: boolean;
  createSubAdmin: (data: CreateSubAdminData) => Promise<void>;
  createAdmin: (data: CreateAdminData) => Promise<void>;
  updateUser: (userId: string, updates: Partial<User>) => Promise<void>;
  deleteUser: (userId: string) => Promise<void>;
  users: User[];
}


export interface LoginData {
  email: string;
  password: string;
}

export interface CreateSubAdminData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  specificRole: SubAdminRole;
  permissions: string[];
}

export interface CreateAdminData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  specificRole: AdminRole;
  permissions: string[];
}

export interface DashboardStats {
  totalUsers: number;
  activeUsers: number;
  totalSubAdmins: number;
  totalAdmins: number;
  recentActivity: Activity[];
}

export interface Activity {
  id: string;
  userId: string;
  userName: string;
  action: string;
  resource: string;
  timestamp: Date;
}

export interface FileAccess {
  id: string;
  userId: string;
  filePath: string;
  allowed: boolean;
  permissions: string[];
}

export interface Task {
  id: string;
  title: string;
  description: string;
  assignedTo: string; // user ID
  assignedByName: string;
  assignedBy: string; // admin/super-admin ID
  percentage: number;
  status: 'pending' | 'in-progress' | 'completed';
  createdAt: Date;
  updatedAt: Date;
  dueDate?: Date;
  completionPercentage: number;
}
