import { apiGet, apiPost, apiPut, apiDelete, apiUpload, apiPatch } from './api'

// Author article management
export const getMyArticles = (params = {}) => {
  return apiGet('/articles', params)
}

export const getArticle = (id) => {
  return apiGet(`/articles/${id}`)
}

export const createArticle = (articleData) => {
  return apiPost('/articles', articleData)
}

export const updateArticle = (id, articleData) => {
  return apiPut(`/articles/${id}`, articleData)
}

export const deleteArticle = (id) => {
  return apiDelete(`/articles/${id}`)
}

export const uploadArticleImage = (formData, onUploadProgress) => {
  return apiUpload('/articles/upload-image', formData, onUploadProgress)
}

export const uploadFeaturedImage = (formData, onUploadProgress) => {
  return apiUpload('/articles', formData, onUploadProgress)
}

// Article status management (Admin only)
export const updateArticleStatus = (id, status) => {
  return apiPatch(`/articles/${id}/status`, { status })
}