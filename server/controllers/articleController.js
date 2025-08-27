const Article = require('../models/Article');
const User = require('../models/User');
const { validationResult } = require('express-validator');
const path = require('path');
const fs = require('fs');

// @desc    Get all articles for author
// @route   GET /api/articles
// @access  Private (Author/Admin)
const getMyArticles = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      status,
      search,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    // Build query
    let query = { author: req.user.id, isDeleted: false };
    
    if (status) {
      query.status = status;
    }
    
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
        { excerpt: { $regex: search, $options: 'i' } }
      ];
    }

    // Build sort object
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Execute query with pagination
    const articles = await Article.find(query)
      .populate('author', 'name email avatar')
      .sort(sort)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    // Get total count
    const total = await Article.countDocuments(query);

    res.json({
      success: true,
      data: articles,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalArticles: total,
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1
      }
    });
  } catch (error) {
    console.error('Get my articles error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get single article
// @route   GET /api/articles/:id
// @access  Private (Author owns article or Admin)
const getArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id)
      .populate('author', 'name email avatar bio');

    if (!article || article.isDeleted) {
      return res.status(404).json({
        success: false,
        message: 'Article not found'
      });
    }

    // Check if user owns article or is admin
    if (article.author._id.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    res.json({
      success: true,
      data: article
    });
  } catch (error) {
    console.error('Get article error:', error);
    if (error.name === 'CastError') {
      return res.status(404).json({
        success: false,
        message: 'Article not found'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Create article
// @route   POST /api/articles
// @access  Private (Author/Admin)
const createArticle = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const {
      title,
      content,
      excerpt,
      categories,
      tags,
      status,
      seoTitle,
      seoDescription
    } = req.body;

    // Create article object
    const articleData = {
      title,
      content,
      excerpt,
      author: req.user.id,
      categories: categories ? categories.split(',').map(cat => cat.trim()) : [],
      tags: tags ? tags.split(',').map(tag => tag.trim()) : [],
      status: status || 'draft',
      seoTitle,
      seoDescription
    };

    // Handle featured image if uploaded
    if (req.file) {
      articleData.featuredImage = `/uploads/articles/${req.file.filename}`;
    }

    const article = await Article.create(articleData);
    
    // Populate author info
    await article.populate('author', 'name email avatar');

    res.status(201).json({
      success: true,
      message: 'Article created successfully',
      data: article
    });
  } catch (error) {
    console.error('Create article error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Update article
// @route   PUT /api/articles/:id
// @access  Private (Author owns article or Admin)
const updateArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article || article.isDeleted) {
      return res.status(404).json({
        success: false,
        message: 'Article not found'
      });
    }

    // Check if user owns article or is admin
    if (article.author.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    const {
      title,
      content,
      excerpt,
      categories,
      tags,
      status,
      seoTitle,
      seoDescription
    } = req.body;

    // Update fields
    if (title) article.title = title;
    if (content) article.content = content;
    if (excerpt) article.excerpt = excerpt;
    if (categories) article.categories = categories.split(',').map(cat => cat.trim());
    if (tags) article.tags = tags.split(',').map(tag => tag.trim());
    if (seoTitle) article.seoTitle = seoTitle;
    if (seoDescription) article.seoDescription = seoDescription;

    // Only admin can change status to published
    if (status) {
      if (status === 'published' && req.user.role !== 'admin') {
        return res.status(403).json({
          success: false,
          message: 'Only admin can publish articles'
        });
      }
      article.status = status;
    }

    // Handle featured image if uploaded
    if (req.file) {
      // Delete old image if exists
      if (article.featuredImage) {
        const oldImagePath = path.join(__dirname, '..', article.featuredImage);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
      article.featuredImage = `/uploads/articles/${req.file.filename}`;
    }

    await article.save();
    await article.populate('author', 'name email avatar');

    res.json({
      success: true,
      message: 'Article updated successfully',
      data: article
    });
  } catch (error) {
    console.error('Update article error:', error);
    if (error.name === 'CastError') {
      return res.status(404).json({
        success: false,
        message: 'Article not found'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Delete article
// @route   DELETE /api/articles/:id
// @access  Private (Author owns article or Admin)
const deleteArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article || article.isDeleted) {
      return res.status(404).json({
        success: false,
        message: 'Article not found'
      });
    }

    // Check if user owns article or is admin
    if (article.author.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    // Soft delete
    article.isDeleted = true;
    await article.save();

    res.json({
      success: true,
      message: 'Article deleted successfully'
    });
  } catch (error) {
    console.error('Delete article error:', error);
    if (error.name === 'CastError') {
      return res.status(404).json({
        success: false,
        message: 'Article not found'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Upload image for article content
// @route   POST /api/articles/upload-image
// @access  Private (Author/Admin)
const uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No image file provided'
      });
    }

    const imageUrl = `/uploads/articles/${req.file.filename}`;
    
    res.json({
      success: true,
      message: 'Image uploaded successfully',
      imageUrl
    });
  } catch (error) {
    console.error('Upload image error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Update article status (Admin only)
// @route   PATCH /api/articles/:id/status
// @access  Private (Admin)
const updateArticleStatus = async (req, res) => {
  try {
    const { status } = req.body;
    
    if (!['draft', 'pending', 'published'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status'
      });
    }

    const article = await Article.findById(req.params.id);

    if (!article || article.isDeleted) {
      return res.status(404).json({
        success: false,
        message: 'Article not found'
      });
    }

    article.status = status;
    await article.save();
    await article.populate('author', 'name email avatar');

    res.json({
      success: true,
      message: 'Article status updated successfully',
      data: article
    });
  } catch (error) {
    console.error('Update article status error:', error);
    if (error.name === 'CastError') {
      return res.status(404).json({
        success: false,
        message: 'Article not found'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

module.exports = {
  getMyArticles,
  getArticle,
  createArticle,
  updateArticle,
  deleteArticle,
  uploadImage,
  updateArticleStatus
};