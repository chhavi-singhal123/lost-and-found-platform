import React from 'react';

const MessageModal = ({ activeItem, messageText, setMessageText, onSend, onClose }) => {
  if (!activeItem) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl p-8 rounded-3xl w-full max-w-lg shadow-2xl border border-white/30 dark:border-gray-700/50 animate-fadeIn">
        <div className="text-center mb-6">
          <div className="text-5xl mb-3 animate-float">💬</div>
          <h2 className="text-2xl font-bold gradient-text">Send a Message</h2>
        </div>

        <textarea
          value={messageText}
          onChange={(e) => setMessageText(e.target.value)}
          className="w-full px-5 py-4 rounded-2xl bg-gray-50 dark:bg-gray-900/50 dark:text-white border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300 mb-6 resize-vertical"
          placeholder="Write your message here... Include how you can be contacted!"
          rows={5}
        />

        <div className="flex gap-4">
          <button
            onClick={onClose}
            className="flex-1 px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-2xl font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-all duration-300"
          >
            Cancel
          </button>
          <button
            onClick={onSend}
            className="flex-1 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-2xl font-semibold hover:from-green-600 hover:to-emerald-600 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
          >
            Send ✨
          </button>
        </div>
      </div>
    </div>
  );
};

export default MessageModal;
