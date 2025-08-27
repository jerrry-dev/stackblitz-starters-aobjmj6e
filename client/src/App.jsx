import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { useAuth } from './contexts/AuthContext'

// Layout components
import PublicLayout from './components/common/PublicLayout'
import AuthLayout from './components/common/AuthLayout'
import DashboardLayout from './components/common/DashboardLayout'
import AdminLayout from './components/common/AdminLayout'

// Public pages
import HomePage from './pages/public/HomePage'
import ArticlePage from './pages/public/ArticlePage'
import CategoryPage from './pages/public/CategoryPage'
import SearchPage from './pages/public/SearchPage'

// Auth pages
import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage'
import ResetPasswordPage from './pages/auth/ResetPasswordPage'

// Author pages
import AuthorDashboard from './pages/author/AuthorDashboard'
import CreateArticle from './pages/author/CreateArticle'
import EditArticle from './pages/author/EditArticle'
import MyArticles from './pages/author/MyArticles'
import AuthorProfile from './pages/author/AuthorProfile'

// Admin pages
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminUsers from './pages/admin/AdminUsers'
import AdminArticles from './pages/admin/AdminArticles'
import AdminSettings from './pages/admin/AdminSettings'

// Components
import ProtectedRoute from './components/common/ProtectedRoute'
import NotFound from './components/common/NotFound'
import LoadingSpinner from './components/common/LoadingSpinner'

function App() {
  const { isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="articles/:slug" element={<ArticlePage />} />
        <Route path="category/:category" element={<CategoryPage />} />
        <Route path="search" element={<SearchPage />} />
      </Route>

      {/* Auth routes */}
      <Route path="/auth" element={<AuthLayout />}>
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="forgot-password" element={<ForgotPasswordPage />} />
        <Route path="reset-password/:token" element={<ResetPasswordPage />} />
      </Route>

      {/* Author dashboard routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AuthorDashboard />} />
        <Route path="articles" element={<MyArticles />} />
        <Route path="articles/new" element={<CreateArticle />} />
        <Route path="articles/edit/:id" element={<EditArticle />} />
        <Route path="profile" element={<AuthorProfile />} />
      </Route>

      {/* Admin routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="articles" element={<AdminArticles />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>

      {/* 404 page */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App