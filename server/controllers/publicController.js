const Article = require('../models/Article');
const Settings = require('../models/Settings');

// @desc    Get published articles for homepage
// @route   GET /api/public/articles
// @access  Public
const getPublishedArticles = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 12,
      search,
      category,
      tag,
      sortBy = 'publishedAt',
      sortOrder = 'desc'
    } = req.query;

    // Build query
    let query = { 
      status: 'published', 
      isDeleted: false 
    };
    
    if (search) {
      query.$text = { $search: search };
    }
    
    if (category) {
      query.categories = { $in: [category] };
    }
    
    if (tag) {
      query.tags = { $in: [tag] };
    }

    // Build sort object
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Execute query with pagination
    const articles = await Article.find(query)
      .populate('author', 'name avatar bio')
      .select('title slug excerpt featuredImage categories tags readTime views publishedAt createdAt')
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
    console.error('Get published articles error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get single published article by slug
// @route   GET /api/public/articles/:slug
// @access  Public
const getArticleBySlug = async (req, res) => {
  try {
    const article = await Article.findOne({
      slug: req.params.slug,
      status: 'published',
      isDeleted: false
    }).populate('author', 'name avatar bio email');

    if (!article) {
      return res.status(404).json({
        success: false,
        message: 'Article not found'
      });
    }

    // Increment view count
    article.views += 1;
    await article.save();

    res.json({
      success: true,
      data: article
    });
  } catch (error) {
    console.error('Get article by slug error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get related articles
// @route   GET /api/public/articles/:slug/related
// @access  Public
const getRelatedArticles = async (req, res) => {
  try {
    const currentArticle = await Article.findOne({
      slug: req.params.slug,
      status: 'published',
      isDeleted: false
    });

    if (!currentArticle) {
      return res.status(404).json({
        success: false,
        message: 'Article not found'
      });
    }

    // Find related articles based on categories and tags
    const relatedArticles = await Article.find({
      _id: { $ne: currentArticle._id },
      status: 'published',
      isDeleted: false,
      $or: [
        { categories: { $in: currentArticle.categories } },
        { tags: { $in: currentArticle.tags } }
      ]
    })
      .populate('author', 'name avatar')
      .select('title slug excerpt featuredImage readTime publishedAt')
      .sort({ publishedAt: -1 })
      .limit(6);

    res.json({
      success: true,
      data: relatedArticles
    });
  } catch (error) {
    console.error('Get related articles error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get all categories
// @route   GET /api/public/categories
// @access  Public
const getCategories = async (req, res) => {
  try {
    const categories = await Article.aggregate([
      {
        $match: {
          status: 'published',
          isDeleted: false,
          categories: { $exists: true, $ne: [] }
        }
      },
      { $unwind: '$categories' },
      {
        $group: {
          _id: '$categories',
          count: { $sum: 1 }
        }
      },
      {
        $project: {
          name: '$_id',
          count: 1,
          _id: 0
        }
      },
      { $sort: { count: -1 } }
    ]);

    res.json({
      success: true,
      data: categories
    });
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get all tags
// @route   GET /api/public/tags
// @access  Public
const getTags = async (req, res) => {
  try {
    const tags = await Article.aggregate([
      {
        $match: {
          status: 'published',
          isDeleted: false,
          tags: { $exists: true, $ne: [] }
        }
      },
      { $unwind: '$tags' },
      {
        $group: {
          _id: '$tags',
          count: { $sum: 1 }
        }
      },
      {
        $project: {
          name: '$_id',
          count: 1,
          _id: 0
        }
      },
      { $sort: { count: -1 } },
      { $limit: 20 }
    ]);

    res.json({
      success: true,
      data: tags
    });
  } catch (error) {
    console.error('Get tags error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Search articles
// @route   GET /api/public/search
// @access  Public
const searchArticles = async (req, res) => {
  try {
    const { q, page = 1, limit = 10 } = req.query;

    if (!q || q.trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Search query must be at least 2 characters long'
      });
    }

    const searchQuery = {
      status: 'published',
      isDeleted: false,
      $or: [
        { title: { $regex: q, $options: 'i' } },
        { content: { $regex: q, $options: 'i' } },
        { excerpt: { $regex: q, $options: 'i' } },
        { categories: { $in: [new RegExp(q, 'i')] } },
        { tags: { $in: [new RegExp(q, 'i')] } }
      ]
    };

    const articles = await Article.find(searchQuery)
      .populate('author', 'name avatar')
      .select('title slug excerpt featuredImage categories tags readTime publishedAt')
      .sort({ publishedAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Article.countDocuments(searchQuery);

    res.json({
      success: true,
      data: articles,
      searchQuery: q,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalArticles: total,
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1
      }
    });
  } catch (error) {
    console.error('Search articles error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get site settings for frontend
// @route   GET /api/public/settings
// @access  Public
const getSiteSettings = async (req, res) => {
  try {
    const settings = await Settings.getSiteSettings();
    
    // Return only public settings
    const publicSettings = {
      siteName: settings.siteName,
      siteDescription: settings.siteDescription,
      siteUrl: settings.siteUrl,
      logoUrl: settings.logoUrl,
      socialMedia: settings.socialMedia,
      adsenseScript: settings.adsenseScript,
      analytics: settings.analytics,
      seo: settings.seo
    };

    res.json({
      success: true,
      data: publicSettings
    });
  } catch (error) {
    console.error('Get site settings error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get popular articles
// @route   GET /api/public/popular
// @access  Public
const getPopularArticles = async (req, res) => {
  try {
    const { limit = 6 } = req.query;

    const articles = await Article.find({
      status: 'published',
      isDeleted: false
    })
      .populate('author', 'name avatar')
      .select('title slug excerpt featuredImage views readTime publishedAt')
      .sort({ views: -1, publishedAt: -1 })
      .limit(parseInt(limit));

    res.json({
      success: true,
      data: articles
    });
  } catch (error) {
    console.error('Get popular articles error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

module.exports = {
  getPublishedArticles,
  getArticleBySlug,
  getRelatedArticles,
  getCategories,
  getTags,
  searchArticles,
  getSiteSettings,
  getPopularArticles
};