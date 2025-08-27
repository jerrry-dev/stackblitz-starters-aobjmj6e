import React from 'react'
import { useParams } from 'react-router-dom'

const CategoryPage = () => {
  const { category } = useParams()

  return (
    <div className="container-custom py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        Category: {category}
      </h1>
      <p className="text-gray-600">
        Category page will be implemented here.
      </p>
    </div>
  )
}

export default CategoryPage