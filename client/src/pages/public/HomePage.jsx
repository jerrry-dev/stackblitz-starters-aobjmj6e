import React from 'react'
import { useQuery } from 'react-query'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import * as publicService from '../../services/publicService'
import { useSettings } from '../../contexts/SettingsContext'
import { formatDate, getImageUrl } from '../../utils'
import LoadingSpinner from '../../components/common/LoadingSpinner'

const HomePage = () => {
  const { settings } = useSettings()

  const { data: articlesData, isLoading, error } = useQuery(
    'publishedArticles',
    () => publicService.getPublishedArticles({ limit: 12 }),
    {
      staleTime: 1000 * 60 * 5, // 5 minutes
    }
  )

  const { data: popularData } = useQuery(
    'popularArticles',
    () => publicService.getPopularArticles(6),
    {
      staleTime: 1000 * 60 * 10, // 10 minutes
    }
  )

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" text="Loading articles..." />
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Something went wrong
          </h2>
          <p className="text-gray-600">
            Unable to load articles. Please try again later.
          </p>
        </div>
      </div>
    )
  }

  const articles = articlesData?.data || []
  const popularArticles = popularData?.data || []

  return (
    <>
      <Helmet>
        <title>{settings.siteName}</title>
        <meta name="description" content={settings.siteDescription} />
      </Helmet>

      <div className="bg-white">
        {/* Hero Section */}
        <div className="relative bg-gray-900">
          <div className="absolute inset-0">
            <img
              className="w-full h-full object-cover"
              src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
              alt="Hero background"
            />
            <div className="absolute inset-0 bg-gray-900 opacity-60"></div>
          </div>
          <div className="relative container-custom py-24 sm:py-32">
            <div className="text-center">
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
                Welcome to {settings.siteName}
              </h1>
              <p className="mt-6 text-lg leading-8 text-gray-300 max-w-2xl mx-auto">
                {settings.siteDescription}
              </p>
              <div className="mt-10 flex items-center justify-center gap-x-6">
                <Link
                  to="/auth/register"
                  className="rounded-md bg-primary-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
                >
                  Start Writing
                </Link>
                <Link
                  to="#articles"
                  className="text-sm font-semibold leading-6 text-white"
                >
                  Read Articles <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Featured Articles */}
        <div id="articles" className="container-custom py-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">
              Latest Articles
            </h2>
            <Link
              to="/search"
              className="text-primary-600 hover:text-primary-500 font-medium"
            >
              View all →
            </Link>
          </div>

          {articles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((article) => (
                <article
                  key={article._id}
                  className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="aspect-w-16 aspect-h-9">
                    <img
                      src={getImageUrl(article.featuredImage)}
                      alt={article.title}
                      className="w-full h-48 object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      {article.categories.slice(0, 2).map((category) => (
                        <Link
                          key={category}
                          to={`/category/${category.toLowerCase()}`}
                          className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800 hover:bg-primary-200"
                        >
                          {category}
                        </Link>
                      ))}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      <Link
                        to={`/articles/${article.slug}`}
                        className="hover:text-primary-600 transition-colors"
                      >
                        {article.title}
                      </Link>
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <img
                          src={getImageUrl(article.author.avatar) || '/default-avatar.png'}
                          alt={article.author.name}
                          className="w-8 h-8 rounded-full object-cover mr-3"
                        />
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {article.author.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {formatDate(article.publishedAt)}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs text-gray-500">
                        {article.readTime} min read
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No articles yet
              </h3>
              <p className="text-gray-600">
                Be the first to publish an article!
              </p>
              <Link
                to="/auth/register"
                className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>

        {/* Popular Articles Sidebar */}
        {popularArticles.length > 0 && (
          <div className="bg-gray-50 py-16">
            <div className="container-custom">
              <h2 className="text-2xl font-bold tracking-tight text-gray-900 mb-8">
                Popular Articles
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {popularArticles.map((article) => (
                  <article
                    key={article._id}
                    className="bg-white rounded-lg p-6 shadow-sm border border-gray-200"
                  >
                    <h3 className="font-semibold text-gray-900 mb-2">
                      <Link
                        to={`/articles/${article.slug}`}
                        className="hover:text-primary-600 transition-colors"
                      >
                        {article.title}
                      </Link>
                    </h3>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>{article.author.name}</span>
                      <span>{article.views} views</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Ad Banner */}
        <div className="container-custom py-8">
          <div className="ad-slot ad-slot-banner">
            <div className="text-sm text-gray-400">Advertisement</div>
            <div id="adsense-banner-home"></div>
          </div>
        </div>
      </div>
    </>
  )
}

export default HomePage