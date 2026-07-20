import React from 'react';
import ItemCard from './ItemCard';
import Pagination from './Pagination';
import PostItemForm from './PostItemForm';

const Feed = ({
  items,
  page,
  totalPages,
  user,
  onPageChange,
  newTitle, setNewTitle,
  newDescription, setNewDescription,
  newCategory, setNewCategory,
  newStatus, setNewStatus,
  newLocation, setNewLocation,
  newImage, setNewImage,
  newContactEmail, setNewContactEmail,
  newContactPhone, setNewContactPhone,
  onPostItem,
  onContact,
  onDelete,
  onMarkReturned,
  onViewDetails,
  searchQuery, setSearchQuery,
  filterStatus, setFilterStatus,
  sortBy, setSortBy
}) => {
  return (
    <div>
      <PostItemForm
        newTitle={newTitle} setNewTitle={setNewTitle}
        newDescription={newDescription} setNewDescription={setNewDescription}
        newCategory={newCategory} setNewCategory={setNewCategory}
        newStatus={newStatus} setNewStatus={setNewStatus}
        newLocation={newLocation} setNewLocation={setNewLocation}
        newImage={newImage} setNewImage={setNewImage}
        newContactEmail={newContactEmail} setNewContactEmail={setNewContactEmail}
        newContactPhone={newContactPhone} setNewContactPhone={setNewContactPhone}
        onSubmit={onPostItem}
      />

      {/* Search, Filter, and Sort Controls */}
      <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl p-5 rounded-3xl shadow-xl border border-white/30 dark:border-gray-700/50 mb-8 animate-fadeIn">
        <div className="flex flex-wrap gap-4 items-center">
          {/* Search Input */}
          <div className="flex-1 min-w-[250px]">
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg">🔍</span>
              <input
                type="text"
                placeholder="Search items by title or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-2xl bg-gray-50 dark:bg-gray-900/50 dark:text-white border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300"
              />
            </div>
          </div>

          {/* Status Filter */}
          <div className="min-w-[150px]">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-gray-50 dark:bg-gray-900/50 dark:text-white border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all duration-300"
            >
              <option value="all">All Status</option>
              <option value="lost">Lost</option>
              <option value="found">Found</option>
              <option value="returned">Returned</option>
            </select>
          </div>

          {/* Sort By */}
          <div className="min-w-[180px]">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-gray-50 dark:bg-gray-900/50 dark:text-white border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all duration-300"
            >
              <option value="date-desc">Newest First</option>
              <option value="date-asc">Oldest First</option>
              <option value="title-asc">Title (A-Z)</option>
              <option value="title-desc">Title (Z-A)</option>
            </select>
          </div>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-16 bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-3xl border border-white/30 dark:border-gray-700/50">
          <div className="text-6xl mb-4 animate-float">📦</div>
          <p className="text-gray-500 dark:text-gray-400 text-lg">No items posted yet. Be the first to post!</p>
        </div>
      ) : (
        <>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <ItemCard
                key={item._id}
                item={item}
                user={user}
                onContact={onContact}
                onDelete={onDelete}
                onMarkReturned={onMarkReturned}
                onViewDetails={onViewDetails}
              />
            ))}
          </div>
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={onPageChange}
          />
        </>
      )}
    </div>
  );
};

export default Feed;
