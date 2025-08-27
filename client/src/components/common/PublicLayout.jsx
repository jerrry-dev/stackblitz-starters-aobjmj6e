import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

const PublicLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="pb-16">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default PublicLayout