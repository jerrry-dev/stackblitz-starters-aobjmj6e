import axios from 'axios'
import toast from 'react-hot-toast'

// Create axios instance
const api = axios.create({
  baseURL: '/api',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => {
    return response.data
  },
  (error) => {
    const message = error.response?.data?.message || error.message || 'An error occurred'
    
    // Handle authentication errors
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/auth/login'
      return Promise.reject(new Error('Session expired. Please login again.'))
    }
    
    // Handle network errors
    if (error.code === 'NETWORK_ERROR' || !error.response) {
      return Promise.reject(new Error('Network error. Please check your connection.'))
    }
    
    return Promise.reject(new Error(message))
  }
)

// Generic API methods
export const apiGet = (url, params = {}) => {
  return api.get(url, { params })
}

export const apiPost = (url, data = {}) => {
  return api.post(url, data)
}

export const apiPut = (url, data = {}) => {
  return api.put(url, data)
}

export const apiPatch = (url, data = {}) => {
  return api.patch(url, data)
}

export const apiDelete = (url) => {
  return api.delete(url)
}

// File upload method
export const apiUpload = (url, formData, onUploadProgress) => {
  return api.post(url, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    onUploadProgress,
  })
}

export default api