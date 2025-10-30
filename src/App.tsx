import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

const Home = lazy(() => import('./components/Home'));
const Login = lazy(() => import('./components/Login'));
const Layout = lazy(() => import('./components/Layout'));
const News = lazy(() => import('./components/sections/News'));
const Editorial = lazy(() => import('./components/sections/Editorial'));
const Library = lazy(() => import('./components/sections/Library'));
const Featured = lazy(() => import('./components/sections/Featured'));
const Sports = lazy(() => import('./components/sections/Sports'));
const ArticleDetail = lazy(() => import('./components/ArticleDetail'));
const SuperAdminDashboard = lazy(() => import('./components/super-admin/SuperAdminDashboard'));
const AdminDashboard = lazy(() => import('./components/admin/AdminDashboard'));
const SubAdminDashboard = lazy(() => import('./components/sub-admin/SubAdminDashboard'));

// Component to render dashboard based on user role
function RoleBasedDashboard() {
  const { user } = useAuth();
  
  if (!user) return <div>Loading...</div>;
  
  switch (user.role) {
    case 'super-admin':
      return <SuperAdminDashboard />;
    case 'admin':
      return <AdminDashboard />;
    case 'sub-admin':
      return <SubAdminDashboard />;
    default:
      return <div>Unauthorized</div>;
  }
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Suspense fallback={<div className="w-full py-10 text-center text-gray-600">Loading…</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/news" element={<News />} />
            <Route path="/editorial" element={<Editorial />} />
            <Route path="/library" element={<Library />} />
            <Route path="/featured" element={<Featured />} />
            <Route path="/sports" element={<Sports />} />
            <Route path="/article/:id" element={<ArticleDetail />} />
            <Route path="/dashboard/*" element={
              <ProtectedRoute>
                <Layout>
                  <Routes>
                    <Route path="/" element={
                      <ProtectedRoute allowedRoles={['super-admin', 'admin', 'sub-admin']}>
                        <RoleBasedDashboard />
                      </ProtectedRoute>
                    } />
                    <Route path="/users" element={
                      <ProtectedRoute allowedRoles={['super-admin']}>
                        <SuperAdminDashboard />
                      </ProtectedRoute>
                    } />
                    <Route path="/profile" element={
                      <ProtectedRoute allowedRoles={['super-admin', 'sub-admin']}>
                        <RoleBasedDashboard />
                      </ProtectedRoute>
                    } />
                    <Route path="/categories" element={
                      <ProtectedRoute allowedRoles={['sub-admin']}>
                        <RoleBasedDashboard />
                      </ProtectedRoute>
                    } />
                    <Route path="/articles" element={
                      <ProtectedRoute allowedRoles={['sub-admin']}>
                        <RoleBasedDashboard />
                      </ProtectedRoute>
                    } />
                    <Route path="/tasks" element={
                      <ProtectedRoute allowedRoles={['sub-admin', 'admin']}>
                        <RoleBasedDashboard />
                      </ProtectedRoute>
                    } />
                    <Route path="/sub-admin-posts" element={
                      <ProtectedRoute allowedRoles={['admin', 'super-admin']}>
                        <RoleBasedDashboard />
                      </ProtectedRoute>
                    } />
                    <Route path="/analytics" element={
                      <ProtectedRoute allowedRoles={['admin', 'super-admin']}>
                        <RoleBasedDashboard />
                      </ProtectedRoute>
                    } />
                  </Routes>
                </Layout>
              </ProtectedRoute>
            } />
            <Route path="/super-admin/*" element={
              <ProtectedRoute>
                <Layout>
                  <ProtectedRoute allowedRoles={['super-admin']}>
                    <SuperAdminDashboard />
                  </ProtectedRoute>
                </Layout>
              </ProtectedRoute>
            } />
            <Route path="/admin/*" element={
              <ProtectedRoute>
                <Layout>
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminDashboard />
                  </ProtectedRoute>
                </Layout>
              </ProtectedRoute>
            } />
            <Route path="/sub-admin/*" element={
              <ProtectedRoute>
                <Layout>
                  <ProtectedRoute allowedRoles={['sub-admin']}>
                    <SubAdminDashboard />
                  </ProtectedRoute>
                </Layout>
              </ProtectedRoute>
            } />
          </Routes>
          </Suspense>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;