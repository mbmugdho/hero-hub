import React, { useState } from 'react'
import logoImage from '../../assets/logo.png'
import { FaGithub } from 'react-icons/fa'
import { FaTimes } from 'react-icons/fa'
import { FaBars } from 'react-icons/fa'
import Container from '../Container/Container'
import { NavLink, Link } from 'react-router'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="bg-white shadow-md">
      <Container>
        <nav className="flex justify-between items-center py-2 px-2">
          <div className="flex items-center gap-2">
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2"
            >
              <img
                className="w-8 h-8 cursor-pointer"
                src={logoImage}
                alt="Hero Hub Logo"
              />
              <p className="font-bold bg-gradient-to-tl from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent cursor-pointer">
                HERO HUB
              </p>
            </Link>
          </div>

          <div className="hidden md:flex">
            <ul className="flex flex-col md:flex-row gap-2 lg:gap-6 font-bold">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive
                    ? 'bg-gradient-to-tl from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent underline transition'
                    : 'text-black hover:text-[#632EE3] transition'
                }
              >
                Home
              </NavLink>

              <NavLink
                to="/apps"
                className={({ isActive }) =>
                  isActive
                    ? 'bg-gradient-to-tl from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent underline transition'
                    : 'text-black hover:text-[#632EE3] transition'
                }
              >
                Apps
              </NavLink>

              <NavLink
                to="/installation"
                className={({ isActive }) =>
                  isActive
                    ? 'bg-gradient-to-tl from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent underline transition'
                    : 'text-black hover:text-[#632EE3] transition'
                }
              >
                Installation
              </NavLink>
            </ul>
          </div>

          <div className="hidden md:block">
            <a
              href="https://github.com/programminghero1"
              target="_blank"
              rel="noref"
            >
              <button className="flex items-center gap-2 btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl bg-gradient-to-tl from-[#632EE3] to-[#9F62F2] text-white rounded-2xl hover:scale-105 transition">
                <FaGithub /> Contribute
              </button>
            </a>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-2xl text-[#632EE3]"
            >
              {isOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>

          {isOpen && (
            <div className="absolute top-16 left-0 w-full bg-white shadow-lg py-4 flex flex-col items-center gap-4 z-20 animate-fadeIn md:hidden">
              <Link to="/" onClick={() => setIsOpen(false)}>
                <p className="font-bold text-[#632EE3]">Home</p>
              </Link>
              <Link to="/apps" onClick={() => setIsOpen(false)}>
                <p className="font-bold hover:text-[#632EE3]">Apps</p>
              </Link>
              <Link to="/my-installation" onClick={() => setIsOpen(false)}>
                <p className="font-bold hover:text-[#632EE3]">Installation</p>
              </Link>

              <a
                href="https://github.com/programminghero1"
                target="_blank"
                rel="noreferrer"
                onClick={() => setIsOpen(false)}
              >
                <button className="flex items-center gap-2 bg-gradient-to-tl from-[#632EE3] to-[#9F62F2] text-white px-6 py-2 rounded-2xl shadow-md hover:scale-105 transition">
                  <FaGithub /> Contribute
                </button>
              </a>
            </div>
          )}
        </nav>
      </Container>
    </div>
  )
}

export default Navbar
