import { useState } from 'react'

export default function UserAvatar() {
  const [showMenu, setShowMenu] = useState(false)

  return (
    <div className="relative">
      <button
        onClick={() => setShowMenu(!showMenu)}
        className="w-8 h-8 rounded-full overflow-hidden border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        aria-label="User menu"
      >
        <img
          src="https://i.pravatar.cc/40"
          alt="User avatar"
          className="w-full h-full object-cover"
        />
      </button>

      {showMenu && (
        <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-gray-800 rounded-md shadow-lg py-2 z-50">
          <button
            className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 w-full text-left"
            onClick={() => {
              setShowMenu(false)
              alert('Logout clicked (implement auth next!)')
            }}
          >
            Logout
          </button>
        </div>
      )}
    </div>
  )
}
