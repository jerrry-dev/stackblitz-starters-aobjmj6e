import React, { createContext, useContext, useEffect, useReducer } from 'react'
import * as authService from '../services/authService'
import toast from 'react-hot-toast'

const AuthContext = createContext()

// Auth reducer
const authReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload }
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload.user,
        token: action.payload.token,
        isLoading: false
      }
    case 'LOGOUT':
      return {
        ...state,
        isAuthenticated: false,
        user: null,
        token: null,
        isLoading: false
      }
    case 'UPDATE_USER':
      return {
        ...state,
        user: { ...state.user, ...action.payload }
      }
    case 'AUTH_ERROR':
      return {
        ...state,
        isAuthenticated: false,
        user: null,
        token: null,
        isLoading: false,
        error: action.payload
      }
    default:
      return state
  }
}

const initialState = {
  isAuthenticated: false,
  user: null,
  token: localStorage.getItem('token'),
  isLoading: true,
  error: null
}

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState)

  // Check if user is authenticated on app load
  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      checkAuth()
    } else {
      dispatch({ type: 'SET_LOADING', payload: false })
    }
  }, [])

  const checkAuth = async () => {
    try {
      const response = await authService.getCurrentUser()
      if (response.success) {
        dispatch({
          type: 'LOGIN_SUCCESS',
          payload: {
            user: response.user,
            token: localStorage.getItem('token')
          }
        })
      }
    } catch (error) {
      console.error('Auth check failed:', error)
      localStorage.removeItem('token')
      dispatch({ type: 'AUTH_ERROR', payload: error.message })
    }
  }

  const login = async (credentials) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true })
      const response = await authService.login(credentials)
      
      if (response.success) {
        localStorage.setItem('token', response.token)
        dispatch({
          type: 'LOGIN_SUCCESS',
          payload: {
            user: response.user,
            token: response.token
          }
        })
        toast.success('Login successful!')
        return { success: true }
      }
    } catch (error) {
      dispatch({ type: 'AUTH_ERROR', payload: error.message })
      toast.error(error.message || 'Login failed')
      return { success: false, error: error.message }
    }
  }

  const register = async (userData) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true })
      const response = await authService.register(userData)
      
      if (response.success) {
        localStorage.setItem('token', response.token)
        dispatch({
          type: 'LOGIN_SUCCESS',
          payload: {
            user: response.user,
            token: response.token
          }
        })
        toast.success('Registration successful!')
        return { success: true }
      }
    } catch (error) {
      dispatch({ type: 'AUTH_ERROR', payload: error.message })
      toast.error(error.message || 'Registration failed')
      return { success: false, error: error.message }
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    dispatch({ type: 'LOGOUT' })
    toast.success('Logged out successfully')
  }

  const updateUser = (userData) => {
    dispatch({ type: 'UPDATE_USER', payload: userData })
  }

  const forgotPassword = async (email) => {
    try {
      const response = await authService.forgotPassword(email)
      if (response.success) {
        toast.success('Password reset instructions sent to your email')
        return { success: true }
      }
    } catch (error) {
      toast.error(error.message || 'Failed to send reset email')
      return { success: false, error: error.message }
    }
  }

  const resetPassword = async (token, password) => {
    try {
      const response = await authService.resetPassword(token, password)
      if (response.success) {
        localStorage.setItem('token', response.token)
        dispatch({
          type: 'LOGIN_SUCCESS',
          payload: {
            user: response.user,
            token: response.token
          }
        })
        toast.success('Password reset successful!')
        return { success: true }
      }
    } catch (error) {
      toast.error(error.message || 'Password reset failed')
      return { success: false, error: error.message }
    }
  }

  const updatePassword = async (currentPassword, newPassword) => {
    try {
      const response = await authService.updatePassword(currentPassword, newPassword)
      if (response.success) {
        localStorage.setItem('token', response.token)
        toast.success('Password updated successfully!')
        return { success: true }
      }
    } catch (error) {
      toast.error(error.message || 'Password update failed')
      return { success: false, error: error.message }
    }
  }

  const value = {
    ...state,
    login,
    register,
    logout,
    updateUser,
    forgotPassword,
    resetPassword,
    updatePassword,
    checkAuth
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export default AuthContext