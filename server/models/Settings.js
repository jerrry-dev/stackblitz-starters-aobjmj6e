const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema({
  adsenseScript: {
    type: String,
    default: ''
  },
  adsTxt: {
    type: String,
    default: ''
  },
  siteName: {
    type: String,
    default: 'My Blog'
  },
  siteDescription: {
    type: String,
    default: 'A modern blogging platform'
  },
  siteUrl: {
    type: String,
    default: 'https://yourdomain.com'
  },
  logoUrl: {
    type: String,
    default: ''
  },
  socialMedia: {
    facebook: { type: String, default: '' },
    twitter: { type: String, default: '' },
    instagram: { type: String, default: '' },
    linkedin: { type: String, default: '' }
  },
  emailSettings: {
    smtpHost: { type: String, default: '' },
    smtpPort: { type: Number, default: 587 },
    smtpUser: { type: String, default: '' },
    smtpPass: { type: String, default: '' },
    fromEmail: { type: String, default: '' }
  },
  analytics: {
    googleAnalyticsId: { type: String, default: '' }
  },
  seo: {
    metaTitle: { type: String, default: '' },
    metaDescription: { type: String, default: '' },
    metaKeywords: { type: String, default: '' }
  }
}, {
  timestamps: true
});

// Ensure only one settings document exists
settingsSchema.statics.getSiteSettings = async function() {
  let settings = await this.findOne();
  if (!settings) {
    settings = await this.create({});
  }
  return settings;
};

module.exports = mongoose.model('Settings', settingsSchema);