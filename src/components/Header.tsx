import { useLocation, useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function Header() {
  const location = useLocation()
  const navigate = useNavigate()
  const [showMenu, setShowMenu] = useState(false)

  const titles: Record<string, string> = {
    '/': 'Overview',
    '/analytics': 'Analytics',
    '/settings': 'Settings',
  }

  const pageTitle = titles[location.pathname] || 'Dashboard'

  function handleLogout() {
    localStorage.removeItem('loggedIn')
    setShowMenu(false)
    navigate('/login')
  }

  return (
    <header className="hidden md:flex items-center justify-between bg-white dark:bg-gray-800 p-4 shadow-md">
      <h1 className="text-xl font-semibold text-gray-900 dark:text-gray-100">{pageTitle}</h1>

      <div className="flex items-center space-x-4">
        {/* Notification Bell */}
        <button
          aria-label="Notifications"
          className="relative text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
          >
            <path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-600 ring-2 ring-white" />
        </button>

        {/* User avatar and menu */}
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="w-8 h-8 rounded-full overflow-hidden border-2 border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="User menu"
          >
            <img
              src="https://i.pravatar.cc/40"
              alt="User avatar"
              className="w-full h-full object-cover"
            />
          </button>

          {showMenu && (
            <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-gray-700 rounded-md shadow-lg py-2 z-50">
              <button
                onClick={handleLogout}
                className="block px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600 w-full text-left"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
