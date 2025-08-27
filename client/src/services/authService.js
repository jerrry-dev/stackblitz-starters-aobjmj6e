import { apiGet, apiPost, apiPut } from './api'

export const login = (credentials) => {
  return apiPost('/auth/login', credentials)
}

export const register = (userData) => {
  return apiPost('/auth/register', userData)
}

export const getCurrentUser = () => {
  return apiGet('/auth/me')
}

export const forgotPassword = (email) => {
  return apiPost('/auth/forgot-password', { email })
}

export const resetPassword = (token, password) => {
  return apiPut(`/auth/reset-password/${token}`, { password })
}

export const updatePassword = (currentPassword, newPassword) => {
  return apiPut('/auth/update-password', { currentPassword, newPassword })
}

export const updateProfile = (profileData) => {
  return apiPut('/users/profile', profileData)
}

export const uploadAvatar = (formData) => {
  return apiUpload('/users/profile', formData)
}