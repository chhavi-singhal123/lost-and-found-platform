import React from 'react';

const UserProfile = ({ user, items, messages, onBack, onLogout, onMarkReturned, onDelete }) => {
  // Calculate stats
  const myItems = items.filter(item => String(item.postedBy?._id || item.postedBy) === String(user?.id));
  const itemsPosted = myItems.length;
  const itemsReturned = myItems.filter(item => item.status === 'returned').length;
  const messagesReceived = messages.filter(msg => {
    const item = items.find(i => i._id === msg.item._id);
    return item && String(item.postedBy?._id || item.postedBy) === String(user?.id);
  }).length;

  return (
    <div className="min-h-screen">
      <button
        onClick={onBack}
        className="mb-8 px-6 py-3 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 text-gray-700 dark:text-gray-200 rounded-2xl font-semibold hover:from-gray-200 hover:to-gray-300 dark:hover:from-gray-600 dark:hover:to-gray-700 transition-all duration-300 shadow-md hover:shadow-lg flex items-center gap-2"
      >
        ← Back to Feed
      </button>

      {/* Profile Header */}
      <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl p-8 md:p-12 rounded-3xl shadow-2xl border border-white/30 dark:border-gray-700/50 animate-fadeIn mb-8">
        <div className="text-center mb-10">
          <div className="w-36 h-36 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full mx-auto flex items-center justify-center text-white text-7xl mb-6 animate-float shadow-2xl">
            {user?.name?.charAt(0)?.toUpperCase() || '👤'}
          </div>
          <h2 className="text-5xl font-bold gradient-text mb-3">{user?.name}</h2>
          <div className="flex flex-wrap justify-center gap-4 text-lg">
            <p className="text-gray-500 dark:text-gray-400 flex items-center gap-2">
              <span className="text-xl">📧</span> {user?.email}
            </p>
            {user?.phone && (
              <p className="text-gray-600 dark:text-gray-300 flex items-center gap-2">
                <span className="text-xl">📱</span> {user?.phone}
              </p>
            )}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/30 dark:to-purple-900/30 p-8 rounded-2xl text-center shadow-xl hover:scale-105 transition-transform duration-300">
            <div className="text-6xl mb-4">📦</div>
            <h3 className="text-4xl font-bold gradient-text mb-2">{itemsPosted}</h3>
            <p className="text-gray-500 dark:text-gray-400 font-semibold">Items Posted</p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/30 dark:to-pink-900/30 p-8 rounded-2xl text-center shadow-xl hover:scale-105 transition-transform duration-300">
            <div className="text-6xl mb-4">💬</div>
            <h3 className="text-4xl font-bold gradient-text mb-2">{messagesReceived}</h3>
            <p className="text-gray-500 dark:text-gray-400 font-semibold">Messages Received</p>
          </div>
          <div className="bg-gradient-to-br from-pink-50 to-yellow-50 dark:from-pink-900/30 dark:to-yellow-900/30 p-8 rounded-2xl text-center shadow-xl hover:scale-105 transition-transform duration-300">
            <div className="text-6xl mb-4">✅</div>
            <h3 className="text-4xl font-bold gradient-text mb-2">{itemsReturned}</h3>
            <p className="text-gray-500 dark:text-gray-400 font-semibold">Items Returned</p>
          </div>
        </div>

        <div className="flex gap-4 justify-center flex-wrap">
          <button
            onClick={onLogout}
            className="px-10 py-4 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-2xl font-bold text-lg hover:from-red-600 hover:to-pink-600 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
          >
            🚪 Logout
          </button>
        </div>
      </div>

      {/* My Items Section */}
      <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl p-8 md:p-10 rounded-3xl shadow-2xl border border-white/30 dark:border-gray-700/50 animate-fadeIn">
        <h3 className="text-3xl font-bold gradient-text mb-8 flex items-center gap-3">
          <span className="text-4xl animate-float">📦</span> My Items
        </h3>

        {myItems.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-8xl mb-6 animate-float">📭</div>
            <h4 className="text-2xl font-bold text-gray-700 dark:text-gray-300 mb-3">No Items Posted Yet!</h4>
            <p className="text-gray-500 dark:text-gray-400">
              Post your first item to get started! ✨
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myItems.map((item, index) => (
              <div
                key={item._id}
                className="group relative overflow-hidden bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-white/30 dark:border-gray-700/50 transition-all duration-500 hover:shadow-2xl hover:scale-[1.02] hover:-translate-y-2 animate-fadeIn"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {item.imageUrl && (
                  <div className="mb-5 rounded-2xl overflow-hidden shadow-lg">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                )}
                <div className="flex justify-between items-start mb-3">
                  <h4 className="text-xl font-bold text-gray-800 dark:text-white">{item.title}</h4>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    item.status === 'lost' ? 'bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300' :
                    item.status === 'found' ? 'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300' :
                    'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300'
                  }`}>
                    {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                  </span>
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">{item.description}</p>
                <div className="space-y-1 text-xs text-gray-500 dark:text-gray-400 mb-5">
                  <p className="flex items-center gap-1"><span>📍</span> {item.location}</p>
                  <p className="flex items-center gap-1"><span>🏷️</span> {item.category}</p>
                </div>
                <div className="flex gap-2">
                  {item.status !== 'returned' && (
                    <button
                      onClick={() => onMarkReturned(item._id)}
                      className="flex-1 bg-gradient-to-r from-yellow-500 to-orange-500 text-white py-2 rounded-xl font-bold text-sm hover:from-yellow-600 hover:to-orange-600 transition-all duration-300"
                    >
                      ✅ Mark Returned
                    </button>
                  )}
                  <button
                    onClick={() => onDelete(item._id)}
                    className="flex-1 bg-gradient-to-r from-red-500 to-pink-500 text-white py-2 rounded-xl font-bold text-sm hover:from-red-600 hover:to-pink-600 transition-all duration-300"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserProfile;
