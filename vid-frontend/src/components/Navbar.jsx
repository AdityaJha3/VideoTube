import { useState, useEffect, useRef } from 'react'
import { Home, Upload } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar({ user, setUser }) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)

  // useEffect(() => {
  //   if (location.pathname === '/login' || location.pathname === '/register') return

  //   const fetchCurrentUser = async () => {
  //     try {
  //       const res = await fetch('/api/v1/users/current-user', {
  //         credentials: 'include',
  //       })
  //       if (!res.ok) throw new Error('Not logged in')
  //       const data = await res.json()
  //       setUser(data.user)
  //     } catch {
  //       setUser(null)
  //     }
  //   }

  //   fetchCurrentUser()
  // }, [])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const logout = async () => {
    await fetch('/api/v1/users/logout', {
      method: 'POST',
      credentials: 'include',
    })
    setUser(null)
    window.location = '/login'
  }

  const toggleDropdown = () => {
    setIsDropdownOpen((prev) => !prev)
  }

  return (
    <nav className="bg-gray-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 justify-between items-center">
          <div className="flex items-center space-x-4">
            <img
              className="h-8 w-auto"
              src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
              alt="Logo"
            />
            <Link to="/" className="text-white text-sm font-medium hover:bg-gray-700 px-3 py-2 rounded-md flex items-center gap-1">
              <Home className="w-4 h-4" />
              Home
            </Link>
            {user && (
              <>
                <Link to="/upload" className="text-gray-300 hover:text-white text-sm font-medium hover:bg-gray-700 px-3 py-2 rounded-md flex items-center gap-1">
                  <Upload className="w-4 h-4" />
                  Upload
                </Link>
                <Link to={`/user-video/${user._id}`} className="text-gray-300 hover:text-white text-sm font-medium hover:bg-gray-700 px-3 py-2 rounded-md flex items-center gap-1">
                  <Upload className="w-4 h-4" />
                  User-video
                </Link>
              </>
            )}
            {!user && (
              <Link to="/register" className="text-gray-300 hover:text-white text-sm font-medium hover:bg-gray-700 px-3 py-2 rounded-md">
                Register
              </Link>
            )}
          </div>

          <div className="flex items-center">
            {user ? (
              <div className="relative" ref={dropdownRef}>
                <button onClick={toggleDropdown} className="flex rounded-full bg-gray-800 text-sm focus:outline-none">
                  <img
                    className="w-8 h-8 rounded-full"
                    src={user.avatar || 'https://via.placeholder.com/32'}
                    alt="User avatar"
                  />
                </button>

                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                    <span className="block text-gray-500 text-m font-medium px-3 py-2 rounded-md">
                      Signed in as <strong>{user.username}</strong>
                    </span>
                    <button onClick={logout}>
                      <span className="block text-gray-500 text-m font-medium px-3 py-2 rounded-md">Sign out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="text-sm font-medium text-gray-300 hover:text-white px-4 py-2 rounded-md hover:bg-gray-700">
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
