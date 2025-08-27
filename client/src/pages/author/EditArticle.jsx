import React from 'react'
import { useParams } from 'react-router-dom'

const EditArticle = () => {
  const { id } = useParams()

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        Edit Article
      </h1>
      <p className="text-gray-600">
        Editing article ID: {id}
      </p>
    </div>
  )
}

export default EditArticle