import { apiGet } from './api'

// Public article endpoints
export const getPublishedArticles = (params = {}) => {
  return apiGet('/public/articles', params)
}

export const getArticleBySlug = (slug) => {
  return apiGet(`/public/articles/${slug}`)
}

export const getRelatedArticles = (slug) => {
  return apiGet(`/public/articles/${slug}/related`)
}

export const searchArticles = (params = {}) => {
  return apiGet('/public/search', params)
}

export const getCategories = () => {
  return apiGet('/public/categories')
}

export const getTags = () => {
  return apiGet('/public/tags')
}

export const getPopularArticles = (limit = 6) => {
  return apiGet('/public/popular', { limit })
}

export const getSiteSettings = () => {
  return apiGet('/public/settings')
}