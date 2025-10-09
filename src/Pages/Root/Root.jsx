import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../../Component/Navbar/Navbar'
import Footer from '../../Component/Footer/Footer'

const Root = () => {
  return (
    <div className="bg-gray-100">
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  )
}

export default Root
