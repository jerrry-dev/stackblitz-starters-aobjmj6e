import { apiGet, apiPut, apiDelete } from './api'

// Dashboard
export const getDashboardStats = () => {
  return apiGet('/admin/dashboard')
}

// User management
export const getAllUsers = (params = {}) => {
  return apiGet('/admin/users', params)
}

export const updateUser = (id, userData) => {
  return apiPut(`/admin/users/${id}`, userData)
}

export const deleteUser = (id) => {
  return apiDelete(`/admin/users/${id}`)
}

// Article management (Admin view)
export const getAllArticles = (params = {}) => {
  return apiGet('/admin/articles', params)
}

// Settings management
export const getSettings = () => {
  return apiGet('/admin/settings')
}

export const updateSettings = (settingsData) => {
  return apiPut('/admin/settings', settingsData)
}

export const updateAdsTxt = (content) => {
  return apiPut('/admin/ads-txt', { content })
}