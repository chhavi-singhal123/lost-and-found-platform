import React from 'react';

const StatusBadge = ({ status }) => {
  const statusConfig = {
    lost: { bg: 'bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300', icon: '🔴' },
    found: { bg: 'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300', icon: '🟢' },
    returned: { bg: 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300', icon: '✅' }
  };
  const config = statusConfig[status] || statusConfig.lost;

  return (
    <span className={`px-5 py-2 rounded-full text-base font-bold flex items-center gap-2 shadow-md ${config.bg}`}>
      {config.icon} {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

const ItemDetailModal = ({ item, onClose, onContact, isOwner, onDelete, onMarkReturned }) => {
  if (!item) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4">
      <div className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-2xl rounded-3xl w-full max-w-4xl max-h-[95vh] overflow-y-auto shadow-2xl border border-white/30 dark:border-gray-700/50 animate-fadeIn">
        <div className="relative">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-10 w-12 h-12 bg-white/80 dark:bg-gray-700/80 rounded-full flex items-center justify-center text-gray-700 dark:text-gray-200 hover:bg-white dark:hover:bg-gray-600 transition-all duration-300 shadow-lg hover:scale-110 active:scale-95"
          >
            ✕
          </button>

          {/* Image (if available) */}
          {item.imageUrl && (
            <div className="w-full h-72 md:h-96 overflow-hidden rounded-t-3xl">
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          )}

          <div className="p-8 md:p-10">
            {/* Title & Status */}
            <div className="flex flex-wrap justify-between items-start gap-5 mb-8">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-3">{item.title}</h2>
                <p className="text-gray-500 dark:text-gray-400 text-lg">Posted on {new Date(item.createdAt).toLocaleDateString('en-IN', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric', 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}</p>
              </div>
              <StatusBadge status={item.status} />
            </div>

            {/* Description */}
            <div className="mb-10">
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-3">
                <span className="text-2xl">📝</span> Description
              </h3>
              <div className="bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900/50 dark:to-blue-900/20 rounded-2xl p-6">
                <p className="text-gray-700 dark:text-gray-200 leading-relaxed text-lg">{item.description}</p>
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid md:grid-cols-2 gap-5 mb-10">
              <div className="bg-gradient-to-br from-gray-50 to-purple-50 dark:from-gray-900/50 dark:to-purple-900/20 rounded-2xl p-6 shadow-md">
                <h4 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-3 flex items-center gap-2">
                  <span className="text-xl">📍</span> Location
                </h4>
                <p className="text-xl font-bold text-gray-800 dark:text-white">{item.location}</p>
              </div>
              <div className="bg-gradient-to-br from-gray-50 to-pink-50 dark:from-gray-900/50 dark:to-pink-900/20 rounded-2xl p-6 shadow-md">
                <h4 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-3 flex items-center gap-2">
                  <span className="text-xl">🏷️</span> Category
                </h4>
                <p className="text-xl font-bold text-gray-800 dark:text-white">{item.category}</p>
              </div>
              <div className="bg-gradient-to-br from-gray-50 to-yellow-50 dark:from-gray-900/50 dark:to-yellow-900/20 rounded-2xl p-6 md:col-span-2 shadow-md">
                <h4 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-3 flex items-center gap-2">
                  <span className="text-xl">👤</span> Posted By
                </h4>
                <p className="text-xl font-bold text-gray-800 dark:text-white flex flex-wrap items-center gap-4">
                  {item.postedBy?.name} ({item.postedBy?.email})
                  {item.postedBy?.phone && (
                    <span className="text-lg">📱 {item.postedBy.phone}</span>
                  )}
                </p>
              </div>
              {item.contactEmail && (
                <div className="bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900/50 dark:to-blue-900/20 rounded-2xl p-6 shadow-md">
                  <h4 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-3 flex items-center gap-2">
                    <span className="text-xl">📧</span> Contact Email
                  </h4>
                  <a href={`mailto:${item.contactEmail}`} className="text-xl font-bold text-blue-600 dark:text-blue-400 hover:underline">
                    {item.contactEmail}
                  </a>
                </div>
              )}
              {item.contactPhone && (
                <div className="bg-gradient-to-br from-gray-50 to-green-50 dark:from-gray-900/50 dark:to-green-900/20 rounded-2xl p-6 shadow-md">
                  <h4 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-3 flex items-center gap-2">
                    <span className="text-xl">📞</span> Contact Phone
                  </h4>
                  <a href={`tel:${item.contactPhone}`} className="text-xl font-bold text-green-600 dark:text-green-400 hover:underline">
                    {item.contactPhone}
                  </a>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4">
              {!isOwner && item.status !== 'returned' && (
                <button
                  onClick={() => {
                    onClose();
                    onContact(item._id);
                  }}
                  className="flex-1 min-w-[220px] bg-gradient-to-r from-blue-600 to-purple-600 text-white py-5 rounded-2xl font-bold text-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95"
                >
                  {item.status === 'lost' ? '🔍 I Found This!' : '🙋 I Lost This!'}
                </button>
              )}

              {isOwner && (
                <>
                  {item.status !== 'returned' && (
                    <button
                      onClick={() => {
                        onMarkReturned(item._id);
                        onClose();
                      }}
                      className="flex-1 min-w-[220px] bg-gradient-to-r from-yellow-500 to-orange-500 text-white py-5 rounded-2xl font-bold text-xl hover:from-yellow-600 hover:to-orange-600 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95"
                    >
                      ✅ Mark Returned
                    </button>
                  )}
                  <button
                    onClick={() => {
                      if (window.confirm('Are you sure you want to delete this item?')) {
                        onDelete(item._id);
                        onClose();
                      }
                    }}
                    className="flex-1 min-w-[220px] bg-gradient-to-r from-red-500 to-pink-500 text-white py-5 rounded-2xl font-bold text-xl hover:from-red-600 hover:to-pink-600 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95"
                  >
                    🗑️ Delete
                  </button>
                </>
              )}

              <button
                onClick={onClose}
                className="px-10 py-5 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-2xl font-bold text-xl hover:bg-gray-300 dark:hover:bg-gray-600 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemDetailModal;
