import React from 'react';

const PostItemForm = ({
  newTitle, setNewTitle,
  newDescription, setNewDescription,
  newCategory, setNewCategory,
  newStatus, setNewStatus,
  newLocation, setNewLocation,
  newImage, setNewImage,
  newContactEmail, setNewContactEmail,
  newContactPhone, setNewContactPhone,
  onSubmit
}) => {
  return (
    <form onSubmit={onSubmit} className="mb-12 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/30 dark:border-gray-700/50 animate-fadeIn">
      <h2 className="text-2xl font-bold gradient-text mb-6 flex items-center gap-3">
        <span className="text-4xl animate-float">📝</span>
        Post a New Item
      </h2>

      <div className="grid md:grid-cols-2 gap-5 mb-5">
        <div className="group">
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 ml-1">
            Item Title
          </label>
          <input
            type="text" placeholder="e.g. Blue Water Bottle" value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-gray-900/50 dark:text-white border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300 group-hover:bg-gray-100 dark:group-hover:bg-gray-800/50"
            required
          />
        </div>

        <div className="group">
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 ml-1">
            Category
          </label>
          <input
            type="text" placeholder="e.g. Electronics, Books, Clothing" value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-gray-900/50 dark:text-white border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300 group-hover:bg-gray-100 dark:group-hover:bg-gray-800/50"
            required
          />
        </div>

        <div className="group">
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 ml-1">
            Location
          </label>
          <input
            type="text" placeholder="e.g. Library, Cafeteria" value={newLocation}
            onChange={(e) => setNewLocation(e.target.value)}
            className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-gray-900/50 dark:text-white border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300 group-hover:bg-gray-100 dark:group-hover:bg-gray-800/50"
            required
          />
        </div>

        <div className="group">
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 ml-1">
            Status
          </label>
          <select
            value={newStatus}
            onChange={(e) => setNewStatus(e.target.value)}
            className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-gray-900/50 dark:text-white border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300"
          >
            <option value="lost">🔴 Lost</option>
            <option value="found">🟢 Found</option>
          </select>
        </div>
      </div>

      <div className="group mb-5">
        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 ml-1">
          Description
        </label>
        <textarea
          placeholder="Describe the item in detail..."
          value={newDescription}
          onChange={(e) => setNewDescription(e.target.value)}
          className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-gray-900/50 dark:text-white border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300 group-hover:bg-gray-100 dark:group-hover:bg-gray-800/50 resize-vertical"
          rows={4}
          required
        />
      </div>

      <div className="group mb-7">
        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 ml-1">
          Image (Optional)
        </label>
        <div className="relative mb-4">
          <input
            type="file" accept="image/*"
            onChange={(e) => setNewImage(e.target.files[0])}
            className="w-full text-sm text-gray-500 file:mr-4 file:py-3 file:px-6 file:rounded-2xl file:border-0 file:text-sm file:font-semibold file:bg-gradient-to-r file:from-blue-500 file:to-purple-500 file:text-white hover:file:from-blue-600 hover:file:to-purple-600 transition-all duration-300 cursor-pointer"
          />
        </div>
        {/* Image Preview */}
        {newImage && (
          <div className="mb-4 rounded-2xl overflow-hidden shadow-lg">
            <img
              src={URL.createObjectURL(newImage)}
              alt="Preview"
              className="w-full h-64 object-cover"
            />
            <button
              onClick={() => setNewImage(null)}
              className="mt-2 px-4 py-2 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-xl font-semibold hover:from-red-600 hover:to-pink-600 transition-all duration-300"
            >
              Remove Image
            </button>
          </div>
        )}

        {/* Contact Details */}
        <div className="grid md:grid-cols-2 gap-5 mb-5">
          <div className="group">
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 ml-1">
              Contact Email (Optional)
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-gray-900/50 dark:text-white border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300 group-hover:bg-gray-100 dark:group-hover:bg-gray-800/50"
              value={newContactEmail}
              onChange={(e) => setNewContactEmail(e.target.value)}
            />
          </div>
          <div className="group">
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 ml-1">
              Contact Phone (Optional)
            </label>
            <input
              type="tel"
              placeholder="+1234567890"
              className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-gray-900/50 dark:text-white border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300 group-hover:bg-gray-100 dark:group-hover:bg-gray-800/50"
              value={newContactPhone}
              onChange={(e) => setNewContactPhone(e.target.value)}
            />
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 text-white py-4 rounded-2xl font-bold text-lg hover:from-green-600 hover:via-emerald-600 hover:to-teal-600 transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-[1.01] active:scale-[0.99]"
      >
        ✨ Post Item Now!
      </button>
    </form>
  );
};

export default PostItemForm;
