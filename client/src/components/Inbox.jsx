import React from 'react';

const Inbox = ({ messages, onBack }) => {
  return (
    <div className="min-h-screen">
      <button
        onClick={onBack}
        className="mb-8 px-6 py-3 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 text-gray-700 dark:text-gray-200 rounded-2xl font-semibold hover:from-gray-200 hover:to-gray-300 dark:hover:from-gray-600 dark:hover:to-gray-700 transition-all duration-300 shadow-md hover:shadow-lg flex items-center gap-2"
      >
        ← Back to Feed
      </button>

      <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl p-8 md:p-10 rounded-3xl shadow-2xl border border-white/30 dark:border-gray-700/50 animate-fadeIn mb-8">
        <div className="flex items-center gap-4">
          <div className="text-7xl animate-float">📥</div>
          <div>
            <h2 className="text-4xl font-bold gradient-text">My Messages</h2>
            <p className="text-gray-500 dark:text-gray-400 mt-2 text-lg">
              {messages.length} message{messages.length !== 1 ? 's' : ''} received!
            </p>
          </div>
        </div>
      </div>

      {messages.length === 0 ? (
        <div className="text-center py-20 bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-3xl border border-white/30 dark:border-gray-700/50">
          <div className="text-9xl mb-6 animate-float">📭</div>
          <h3 className="text-3xl font-bold text-gray-700 dark:text-gray-300 mb-4">No Messages Yet!</h3>
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            Keep checking back for messages about your items! ✨
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {messages.map((msg, index) => (
            <div
              key={msg._id}
              className="group bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl p-8 rounded-3xl shadow-xl border border-white/30 dark:border-gray-700/50 transition-all duration-500 hover:shadow-2xl hover:scale-[1.01] animate-fadeIn"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex justify-between items-start mb-6 flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                    {msg.sender?.name?.charAt(0)?.toUpperCase() || '👤'}
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-800 dark:text-white">
                      {msg.sender?.name}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-2">
                      <span>📧</span> {msg.sender?.email}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-gray-400 bg-gray-100 dark:bg-gray-700 px-4 py-2 rounded-full font-medium">
                  {new Date(msg.createdAt).toLocaleString()}
                </p>
              </div>

              <div className="bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900/50 dark:to-blue-900/20 p-6 rounded-2xl">
                <p className="text-sm font-semibold text-gray-600 dark:text-gray-300 mb-3 flex items-center gap-2">
                  <span className="text-lg">📦</span>
                  Regarding: <span className="gradient-text text-lg">{msg.item?.title}</span>
                </p>
                <p className="text-gray-700 dark:text-gray-200 leading-relaxed text-lg">
                  {msg.message}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Inbox;
