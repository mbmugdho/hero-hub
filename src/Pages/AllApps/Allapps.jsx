import React from 'react'
import { useLoaderData, Link } from 'react-router-dom'
import downloadImg from '../../assets/icon-downloads.png'
import ratingImg from '../../assets/icon-ratings.png'
import Container from '../../Component/Container/Container'
import { useState } from 'react'
import AppNotFound from '../AppNotFound/AppNotFound'

const Allapps = () => {
  const apps = useLoaderData()
  const [search, setSearch] = useState('')

  const filteredApps = apps.filter(app =>
    app.title.toLowerCase().includes(search.toLowerCase())
  )

  if (filteredApps.length === 0) {
    return <AppNotFound></AppNotFound>
  }
  return (
    <div>
      <Container>
        <div>
          <div className="text-center py-15">
            <h1 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-tl from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
              Our All Applications
            </h1>
            <p className="text-gray-600 mt-2">
              Explore All Apps on the Market developed by us. We code for
              Millions.
            </p>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
            <p className="font-semibold text-gray-700">
              <span className="text-[#632EE3]"> ({filteredApps.length}) </span> Apps Found
            </p>
            <label className="input rounded-2xl flex items-center gap-2">
              <svg
                className="h-[1em] opacity-50"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                  fill="none"
                  stroke="currentColor"
                >
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.3-4.3"></path>
                </g>
              </svg>
              <input
                type="search"
                placeholder="Search"
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="ml-2"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredApps.map((app) => (
              <Link
                to={`/app/${app.id}`}
                key={app.id}
                className="bg-white p-4 rounded-2xl shadow hover:shadow-lg transition transform hover:-translate-y-1  h-[350px] flex flex-col justify-between"
              >
                <div>
                  <div className="w-full h-[220px] overflow-hidden rounded-lg mb-4 bg-gray-200">
                    <img
                      src={app.image}
                      alt={app.title}
                      className="w-full h-full object-contain transition-transform duration-300 hover:scale-105"
                    />
                  </div>
                </div>

               
                 <div>
                   <h3 className="font-semibold text-lg text-gray-900 truncate">
                    {app.title}
                  </h3>
                <div className="flex justify-between items-center mt-4">
                  
                  
                  <div className="flex items-center gap-2 bg-green-50 px-3 py-1 rounded-lg">
                    <img
                      src={downloadImg} 
                      alt="Downloads"
                      className="w-4 h-4"
                    />
                    <span className="text-green-600 font-semibold text-sm">
                      {app.downloads >= 1000000
                        ? `${(app.downloads / 100000000).toFixed(0)}M`
                        : app.downloads.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 bg-orange-50 px-3 py-1 rounded-lg">
                    <img
                      src={ratingImg} 
                      alt="Rating"
                      className="w-4 h-4"
                    />
                    <span className="text-orange-500 font-semibold text-sm">
                      {app.ratingAvg?.toFixed(1) ?? 'N/A'}
                    </span>
                  </div>
                </div>
                </div>
              </Link>
            ))}
          </div>

        
        </div>
      </Container>
    </div>
  )
}

export default Allapps
