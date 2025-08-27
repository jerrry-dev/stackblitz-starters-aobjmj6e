import React from 'react'
import { useParams } from 'react-router-dom'

const ArticlePage = () => {
  const { slug } = useParams()

  return (
    <div className="container-custom py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          Article: {slug}
        </h1>
        <p className="text-gray-600">
          Individual article page will be implemented here.
        </p>
      </div>
    </div>
  )
}

export default ArticlePage