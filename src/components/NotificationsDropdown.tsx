import { useState, useRef, useEffect } from "react"
import { notifications } from "../data/notifications"

export default function NotificationsDropdown() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <div className="relative" ref={ref}>
      <button
        aria-label="Toggle notifications"
        onClick={() => setOpen(!open)}
        className="relative text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
      >
        {/* Bell icon */}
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
        {/* Red dot */}
        <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-600 ring-2 ring-white" />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded shadow-lg z-40">
          <div className="p-2 font-semibold border-b border-gray-300 dark:border-gray-700">
            Notifications
          </div>
          <ul className="max-h-48 overflow-y-auto">
            {notifications.length === 0 && (
              <li className="p-2 text-center text-gray-500 dark:text-gray-400">
                No notifications
              </li>
            )}
            {notifications.map(({ id, message, time }) => (
              <li key={id} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer">
                <p className="text-sm">{message}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{time}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
