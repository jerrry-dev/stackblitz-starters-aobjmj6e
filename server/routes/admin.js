const express = require('express');
const { body } = require('express-validator');
const {
  getDashboardStats,
  getAllUsers,
  updateUser,
  deleteUser,
  getAllArticles,
  getSettings,
  updateSettings,
  updateAdsTxt
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Validation rules
const userUpdateValidation = [
  body('role')
    .optional()
    .isIn(['author', 'admin'])
    .withMessage('Role must be either author or admin'),
  body('isActive')
    .optional()
    .isBoolean()
    .withMessage('isActive must be a boolean')
];

const settingsValidation = [
  body('siteName')
    .optional()
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Site name must be between 1 and 100 characters'),
  body('siteDescription')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Site description cannot exceed 500 characters'),
  body('siteUrl')
    .optional()
    .isURL()
    .withMessage('Please provide a valid URL')
];

// Apply auth middleware and admin authorization to all routes
router.use(protect);
router.use(authorize('admin'));

// Dashboard
router.get('/dashboard', getDashboardStats);

// User management
router.get('/users', getAllUsers);
router.put('/users/:id', userUpdateValidation, updateUser);
router.delete('/users/:id', deleteUser);

// Article management
router.get('/articles', getAllArticles);

// Settings management
router.get('/settings', getSettings);
router.put('/settings', settingsValidation, updateSettings);
router.put('/ads-txt', updateAdsTxt);

module.exports = router;