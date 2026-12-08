/**
 * Root Application Component
 * Configures routing for Public Portfolio and Admin CMS with ProtectedRoute and AuthProvider.
 */

import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { SmoothScroll } from './components/motion/SmoothScroll';
import { Home } from './pages/Home';
import { ProtectedRoute } from './components/admin/ProtectedRoute';

// Code-splitting: Lazy load heavy Admin CMS components to keep the public portfolio bundle ultra-fast
const Login = React.lazy(() => import('./pages/admin/Login'));
const Dashboard = React.lazy(() => import('./pages/admin/Dashboard'));

const AdminSuspenseFallback: React.FC = () => (
  <div className="min-h-screen bg-[#0B0B0B] flex flex-col items-center justify-center text-white px-4">
    <div className="w-8 h-8 rounded-full border-2 border-white/10 border-t-[#E50914] animate-spin mb-4" />
    <span className="font-mono text-xs uppercase tracking-widest text-white/50">
      Memuat Modul Administrasi...
    </span>
  </div>
);

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Portfolio with Lenis Smooth Scroll */}
          <Route
            path="/"
            element={
              <SmoothScroll>
                <Home />
              </SmoothScroll>
            }
          />

          {/* Admin Authentication Gateway (Lazy Loaded) */}
          <Route
            path="/admin/login"
            element={
              <Suspense fallback={<AdminSuspenseFallback />}>
                <Login />
              </Suspense>
            }
          />

          {/* Protected Administration Panel (Lazy Loaded) */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute>
                <Suspense fallback={<AdminSuspenseFallback />}>
                  <Dashboard />
                </Suspense>
              </ProtectedRoute>
            }
          />

          {/* Admin Alias Redirect */}
          <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />

          {/* Catch-all redirect to Home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
