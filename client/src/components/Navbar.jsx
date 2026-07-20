import React from 'react';

const Navbar = ({ user, darkMode, setDarkMode, handleLogout, setView }) => {
  return (
    <div className="flex flex-wrap items-center justify-between mb-10 p-6 bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-3xl shadow-xl border border-white/30 dark:border-gray-700/50 animate-fadeIn">
      <div className="flex items-center gap-4">
        <div className="text-5xl animate-float">🎓</div>
        <div>
          <h1 className="text-3xl md:text-4xl font-bold gradient-text">Campus Lost & Found</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Reuniting students with their belongings! ✨
          </p>
        </div>
      </div>

      <div className="flex gap-3 flex-wrap items-center">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-5 py-3 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 text-gray-700 dark:text-gray-200 rounded-2xl font-semibold hover:from-gray-200 hover:to-gray-300 dark:hover:from-gray-600 dark:hover:to-gray-700 transition-all duration-300 shadow-md hover:shadow-lg"
        >
          {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>

        <button
          onClick={() => setView('profile')}
          className="px-5 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-2xl font-semibold hover:from-blue-600 hover:to-purple-600 transition-all duration-300 shadow-md hover:shadow-xl hover:scale-105 active:scale-95"
        >
          👤 Profile
        </button>

        <button
          onClick={() => setView('inbox')}
          className="px-5 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 shadow-md hover:shadow-xl hover:scale-105 active:scale-95"
        >
          📥 Inbox
        </button>

        <button
          onClick={handleLogout}
          className="px-5 py-3 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-2xl font-semibold hover:from-red-600 hover:to-orange-600 transition-all duration-300 shadow-md hover:shadow-xl hover:scale-105 active:scale-95"
        >
          🚪 Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;
