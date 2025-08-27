const express = require('express');
const { body } = require('express-validator');
const {
  getMyArticles,
  getArticle,
  createArticle,
  updateArticle,
  deleteArticle,
  uploadImage,
  updateArticleStatus
} = require('../controllers/articleController');
const { protect, authorize } = require('../middleware/auth');
const { upload, handleMulterError } = require('../middleware/upload');

const router = express.Router();

// Validation rules
const articleValidation = [
  body('title')
    .trim()
    .isLength({ min: 5, max: 200 })
    .withMessage('Title must be between 5 and 200 characters'),
  body('content')
    .trim()
    .isLength({ min: 100 })
    .withMessage('Content must be at least 100 characters long'),
  body('excerpt')
    .optional()
    .trim()
    .isLength({ max: 300 })
    .withMessage('Excerpt cannot exceed 300 characters'),
  body('seoTitle')
    .optional()
    .trim()
    .isLength({ max: 60 })
    .withMessage('SEO title cannot exceed 60 characters'),
  body('seoDescription')
    .optional()
    .trim()
    .isLength({ max: 160 })
    .withMessage('SEO description cannot exceed 160 characters')
];

const statusValidation = [
  body('status')
    .isIn(['draft', 'pending', 'published'])
    .withMessage('Status must be one of: draft, pending, published')
];

// Apply auth middleware to all routes
router.use(protect);

// Routes
router.get('/', getMyArticles);
router.post('/', upload.single('featuredImage'), handleMulterError, articleValidation, createArticle);
router.post('/upload-image', upload.single('image'), handleMulterError, uploadImage);

router.get('/:id', getArticle);
router.put('/:id', upload.single('featuredImage'), handleMulterError, articleValidation, updateArticle);
router.delete('/:id', deleteArticle);

// Admin only routes
router.patch('/:id/status', authorize('admin'), statusValidation, updateArticleStatus);

module.exports = router;