const express = require('express');
const {
  getPublishedArticles,
  getArticleBySlug,
  getRelatedArticles,
  getCategories,
  getTags,
  searchArticles,
  getSiteSettings,
  getPopularArticles
} = require('../controllers/publicController');
const { optionalAuth } = require('../middleware/auth');

const router = express.Router();

// Public routes - no authentication required
router.get('/articles', getPublishedArticles);
router.get('/articles/:slug', getArticleBySlug);
router.get('/articles/:slug/related', getRelatedArticles);
router.get('/categories', getCategories);
router.get('/tags', getTags);
router.get('/search', searchArticles);
router.get('/settings', getSiteSettings);
router.get('/popular', getPopularArticles);

module.exports = router;