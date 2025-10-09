import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../../Component/Navbar/Navbar'
import Footer from '../../Component/Footer/Footer'
import Loader from '../../Component/Loader/Loader'
import { useNavigation } from 'react-router'

const Root = () => {

  const navigation = useNavigation();
  const isLoading = navigation.state === 'loading'

  return (
    <div className="bg-gray-100">
      <Navbar />
      <div className="relative min-h-[70vh]">
          {isLoading && <Loader />}
          <Outlet />
        </div>
      <Footer />
    </div>
  )
}

export default Root
