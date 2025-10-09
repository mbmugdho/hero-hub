import React, { useEffect, useState } from 'react'
import Container from '../../Component/Container/Container'
import { IoMdArrowDropdown } from 'react-icons/io'
import { toast } from 'react-hot-toast'
import downloadImg from '../../assets/icon-downloads.png'
import ratingImg from '../../assets/icon-ratings.png'
import { Link } from 'react-router-dom'

const MyInstallation = () => {
  const [installedApps, setInstalledApps] = useState([])
  const [sortType, setSortType] = useState('')

  useEffect(() => {
    const storedApps = JSON.parse(localStorage.getItem('installedApps')) || []
    setInstalledApps(storedApps)
  }, [])

  const handleUninstall = (id) => {
    const updated = installedApps.filter((app) => app.id !== id)
    setInstalledApps(updated)
    localStorage.setItem('installedApps', JSON.stringify(updated))
    toast.success('App uninstalled successfully 🚀')
  }

  const handleSort = (type) => {
    let sortedApps = [...installedApps]
    if (type === 'Size') {
      sortedApps.sort((a, b) => a.size - b.size)
    } else if (type === 'Name') {
      sortedApps.sort((a, b) => a.title.localeCompare(b.title))
    } else if (type === 'Downloads') {
      sortedApps.sort((a, b) => b.downloads - a.downloads)
    }
    setSortType(type)
    setInstalledApps(sortedApps)
  }

  return (
    <Container>
      <div className="py-8 text-center">
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-tl from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
          Your Installed Apps
        </h1>
        <p className="mt-1 text-gray-600">
          Explore All Trending Apps on the Market developed by us.
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
        <p className="font-semibold text-gray-700">
          <span className="text-[#632EE3]">({installedApps.length})</span>
          Apps Found
        </p>

        <div className="dropdown dropdown-start">
          <div
            tabIndex={0}
            role="button"
            className="btn flex items-center gap-2 "
          >
            Sort By: {sortType || 'Default'} <IoMdArrowDropdown />
          </div>
          <ul
            tabIndex={0}
            className="dropdown-content menu bg-base-100 rounded-box z-[1] w-52 p-2 shadow"
          >
            <li>
              <button onClick={() => handleSort('Size')}>Size</button>
            </li>
            <li>
              <button onClick={() => handleSort('Rating')}>Rating</button>
            </li>
            <li>
              <button onClick={() => handleSort('Downloads')}>Downloads</button>
            </li>
          </ul>
        </div>
      </div>

      {installedApps.length > 0 ? (
        <div className="space-y-4">
          {installedApps.map((app) => (
            <div
              key={app.id}
              className="bg-white flex items-center justify-between p-4 rounded-2xl shadow hover:shadow-md transition"
            >
              <div className="flex items-center gap-4">
                <div className="w-[70px] h-[70px] bg-gray-100 flex items-center justify-center rounded-xl overflow-hidden">
                  <img
                    src={app.image}
                    alt={app.title}
                    className="w-12 h-12 object-contain"
                  />
                </div>

                <div>
                  <h3 className="font-semibold text-lg text-gray-900">
                    {app.title}
                  </h3>
                  <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <img
                        src={downloadImg}
                        alt="Downloads"
                        className="w-4 h-4"
                      />
                      <span>{app.downloads.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <img src={ratingImg} alt="Rating" className="w-4 h-4" />
                      <span>{app.ratingAvg?.toFixed(1) ?? 'N/A'}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="font-medium">{app.size} MB</span>
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleUninstall(app.id)}
                className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl font-medium transition"
              >
                Uninstall
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col justify-center items-center mt-20 gap-4">
          <img
            src="/no-installations.png"
            alt="No Installed Apps"
            className="w-60 h-60 object-contain"
          />
          <p className="text-gray-500 text-lg">No Installed Apps Yet 😢</p>
          <Link
            to="/apps"
            className="bg-gradient-to-tl from-[#632EE3] to-[#9F62F2] text-white px-6 py-2 rounded-2xl mt-2 hover:scale-105 transition"
          >
            Browse Apps
          </Link>
        </div>
      )}
    </Container>
  )
}

export default MyInstallation
