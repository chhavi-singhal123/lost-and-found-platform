import React from 'react';

const StatusBadge = ({ status }) => {
  const statusConfig = {
    lost: { bg: 'bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300', icon: '🔴' },
    found: { bg: 'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300', icon: '🟢' },
    returned: { bg: 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300', icon: '✅' }
  };
  const config = statusConfig[status] || statusConfig.lost;

  return (
    <span className={`px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 ${config.bg}`}>
      {config.icon} {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

const ItemCard = ({ item, user, onContact, onDelete, onMarkReturned, onViewDetails }) => {
  const isOwner = String(item.postedBy?._id || item.postedBy) === String(user.id);

  return (
    <div className="group relative overflow-hidden bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-white/30 dark:border-gray-700/50 transition-all duration-500 hover:shadow-2xl hover:scale-[1.02] hover:-translate-y-2 animate-fadeIn">
      {/* Hover gradient border effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-purple-500/0 to-pink-500/0 group-hover:from-blue-500/5 group-hover:via-purple-500/5 group-hover:to-pink-500/5 transition-all duration-500"></div>

      <div className="relative z-10">
        {item.imageUrl && (
          <div className="mb-5 rounded-2xl overflow-hidden shadow-lg">
            <img
              src={item.imageUrl} alt={item.title} className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110" />
          </div>
        )}

        <div className="flex justify-between items-start mb-4">
          <h3 className="text-2xl font-bold text-gray-800 dark:text-white">{item.title}</h3>
          <StatusBadge status={item.status} />
        </div>

        <p className="text-gray-600 dark:text-gray-300 mb-5 leading-relaxed">{item.description}</p>

        <div className="space-y-2 text-sm text-gray-500 dark:text-gray-400 mb-6">
          <p className="flex items-center gap-2">
            <span className="text-lg">📍</span> {item.location}
          </p>
          <p className="flex items-center gap-2">
            <span className="text-lg">🏷️</span> {item.category}
          </p>
          <p className="flex items-center gap-2">
            <span className="text-lg">👤</span> <span className="font-semibold">{item.postedBy?.name}</span> ({item.postedBy?.email})
            {item.postedBy?.phone && (
              <span className="ml-2">📱 {item.postedBy.phone}</span>
            )}
          </p>
          {item.contactEmail && (
            <p className="flex items-center gap-2">
              <span className="text-lg">📧</span> <a href={`mailto:${item.contactEmail}`} className="text-blue-600 dark:text-blue-400 hover:underline">{item.contactEmail}</a>
            </p>
          )}
          {item.contactPhone && (
            <p className="flex items-center gap-2">
              <span className="text-lg">📞</span> <a href={`tel:${item.contactPhone}`} className="text-green-600 dark:text-green-400 hover:underline">{item.contactPhone}</a>
            </p>
          )}
        </div>

        <button
          onClick={() => onViewDetails(item)}
          className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 rounded-2xl font-semibold hover:from-blue-600 hover:to-purple-600 transition-all duration-300 shadow-lg mb-4"
        >
          👁️ View Details
        </button>

        {!isOwner && item.status !== 'returned' && (
          <button
            onClick={() => onContact(item._id)}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-2xl font-bold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-md hover:shadow-xl hover:scale-105 active:scale-95"
          >
            {item.status === 'lost' ? '🔍 I Found This!' : '🙋 I Lost This!'}
          </button>
        )}

        {isOwner && (
          <div className="flex gap-3">
            {item.status !== 'returned' && (
              <button
                onClick={() => onMarkReturned(item._id)}
                className="flex-1 bg-gradient-to-r from-yellow-500 to-orange-500 text-white py-3 rounded-2xl font-bold hover:from-yellow-600 hover:to-orange-600 transition-all duration-300 shadow-md hover:shadow-xl hover:scale-105 active:scale-95"
              >
                ✅ Mark Returned
              </button>
            )}
            <button
              onClick={() => onDelete(item._id)}
              className="flex-1 bg-gradient-to-r from-red-500 to-pink-500 text-white py-3 rounded-2xl font-bold hover:from-red-600 hover:to-pink-600 transition-all duration-300 shadow-md hover:shadow-xl hover:scale-105 active:scale-95"
            >
              🗑️ Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ItemCard;
