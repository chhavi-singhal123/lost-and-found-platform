import React from 'react';

const Pagination = ({ page, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  return (
    <div className="flex justify-center items-center gap-4 mt-12">
      <button
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
        className={`px-7 py-3 rounded-2xl font-bold transition-all duration-300 shadow-lg ${
          page === 1
            ? 'bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed shadow-none'
            : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 hover:shadow-xl hover:scale-105 active:scale-95'
        }`}
      >
        ← Previous
      </button>
      <span className="px-6 py-3 bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-2xl font-semibold text-gray-700 dark:text-gray-300 border border-white/30 dark:border-gray-700/50">
        Page {page} of {totalPages}
      </span>
      <button
        disabled={page === totalPages}
        onClick={() => onPageChange(page + 1)}
        className={`px-7 py-3 rounded-2xl font-bold transition-all duration-300 shadow-lg ${
          page === totalPages
            ? 'bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed shadow-none'
            : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 hover:shadow-xl hover:scale-105 active:scale-95'
        }`}
      >
        Next →
      </button>
    </div>
  );
};

export default Pagination;
