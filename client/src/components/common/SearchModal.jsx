import React, { useState, useEffect } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline'
import { useNavigate } from 'react-router-dom'
import { useQuery } from 'react-query'
import * as publicService from '../../services/publicService'
import LoadingSpinner from './LoadingSpinner'

const SearchModal = ({ open, onClose }) => {
  const [searchQuery, setSearchQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const navigate = useNavigate()

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery)
    }, 300)

    return () => clearTimeout(timer)
  }, [searchQuery])

  const { data: searchResults, isLoading } = useQuery(
    ['search', debouncedQuery],
    () => publicService.searchArticles({ q: debouncedQuery, limit: 5 }),
    {
      enabled: debouncedQuery.length >= 2,
      staleTime: 1000 * 60 * 5, // 5 minutes
    }
  )

  const handleSubmit = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
      onClose()
      setSearchQuery('')
    }
  }

  const handleArticleClick = (slug) => {
    navigate(`/articles/${slug}`)
    onClose()
    setSearchQuery('')
  }

  return (
    <Transition appear show={open} as={React.Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={React.Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black bg-opacity-25" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-start justify-center p-4 text-center">
            <Transition.Child
              as={React.Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-2xl transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all mt-20">
                <div className="flex items-center justify-between mb-4">
                  <Dialog.Title as="h3" className="text-lg font-medium leading-6 text-gray-900">
                    Search Articles
                  </Dialog.Title>
                  <button
                    onClick={onClose}
                    className="rounded-md text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <XMarkIcon className="h-6 w-6" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="mb-4">
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500 text-lg"
                      placeholder="Search for articles..."
                      autoFocus
                    />
                  </div>
                </form>

                {/* Search Results */}
                {debouncedQuery.length >= 2 && (
                  <div className="max-h-96 overflow-y-auto">
                    {isLoading ? (
                      <div className="flex justify-center py-8">
                        <LoadingSpinner />
                      </div>
                    ) : searchResults?.success && searchResults.data.length > 0 ? (
                      <div className="space-y-3">
                        {searchResults.data.map((article) => (
                          <button
                            key={article._id}
                            onClick={() => handleArticleClick(article.slug)}
                            className="w-full text-left p-4 rounded-lg hover:bg-gray-50 transition-colors border border-gray-200"
                          >
                            <h4 className="font-medium text-gray-900 mb-1">
                              {article.title}
                            </h4>
                            <p className="text-sm text-gray-600 line-clamp-2">
                              {article.excerpt}
                            </p>
                            <div className="flex items-center mt-2 text-xs text-gray-500">
                              <span>{article.author.name}</span>
                              <span className="mx-1">•</span>
                              <span>{article.readTime} min read</span>
                            </div>
                          </button>
                        ))}
                        
                        {searchResults.data.length === 5 && (
                          <button
                            onClick={handleSubmit}
                            className="w-full p-3 text-center text-primary-600 hover:text-primary-700 font-medium"
                          >
                            View all results for "{debouncedQuery}"
                          </button>
                        )}
                      </div>
                    ) : searchResults?.success ? (
                      <div className="text-center py-8 text-gray-500">
                        No articles found for "{debouncedQuery}"
                      </div>
                    ) : null}
                  </div>
                )}

                {debouncedQuery.length < 2 && searchQuery.length > 0 && (
                  <div className="text-center py-8 text-gray-500">
                    Type at least 2 characters to search
                  </div>
                )}
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  )
}

export default SearchModal