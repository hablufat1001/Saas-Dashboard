interface DarkModeToggleProps {
  darkMode: boolean;
  setDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function DarkModeToggle({ darkMode, setDarkMode }: DarkModeToggleProps) {
  return (
    <button
      type="button"
      onClick={() => setDarkMode(d => !d)}
      aria-label="Toggle dark mode"
      aria-pressed={darkMode}
      title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
      className="focus:outline-none focus:ring-2 focus:ring-blue-500 rounded text-gray-700 dark:text-yellow-400"
    >
      {darkMode ? (
        // Sun (shown when dark mode is ON)
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3v1m0 16v1m8.66-8.66h-1M4.34 12h-1m15.36 6.35l-.7-.7M6.34 6.34l-.7-.7M15.36 15.36l-.7-.7M6.34 17.66l-.7-.7M12 7a5 5 0 100 10 5 5 0 000-10z"/>
        </svg>
      ) : (
        // Moon (shown when dark mode is OFF)
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z"/>
        </svg>
      )}
    </button>
  );
}
