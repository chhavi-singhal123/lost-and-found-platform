# Campus Lost & Found

A full-stack web application designed to help campus communities report and recover lost items. Built with modern technologies, featuring secure authentication, item posting with images, inbox messaging, and a responsive user interface.

![GitHub repo size](https://img.shields.io/github/repo-size/chhavi-singhal123/lost-and-found-platform?style=flat-square)
![GitHub license](https://img.shields.io/github/license/chhavi-singhal123/lost-and-found-platform?style=flat-square)
![GitHub issues](https://img.shields.io/github/issues/chhavi-singhal123/lost-and-found-platform?style=flat-square)

---
## 🚀 Project Overview

A modern full-stack **Lost & Found Platform** that enables students to report, browse, and recover lost belongings through secure authentication, image uploads, and direct communication between users.

### ✨ Highlights

- 🔐 JWT Authentication
- 📱 Fully Responsive Design
- 🖼️ Image Upload Support
- 💬 Inbox Messaging
- 🌙 Dark Mode
- 🔍 Search & Filter
- ⚡ Built with React, Node.js & Express

---

## 🎯 Features

- **JWT Authentication**: Secure login and registration system with password hashing.
- **Item Posting**: Report lost or found items with details, categories, locations, and images.
- **Search & Filtering**: Find items by keywords, status (lost/found/returned), and sort by date/title.
- **Contact Details**: Add email or phone for direct communication between finders and owners.
- **Inbox Messaging**: Send and receive messages related to specific item listings.
- **User Profiles**: View your posted items and message history.
- **Return Status**: Mark items as returned once recovered.
- **Dark Mode Toggle**: Switch between light and dark themes.
- **Responsive UI**: Works beautifully on mobile, tablet, and desktop.
- **Local Storage**: Images are stored locally with in-memory data for zero-configuration setup.

---

## 🛠️ Tech Stack

### Frontend
- **React 19**: Modern UI framework
- **Vite**: Fast build tool and dev server
- **Tailwind CSS**: Utility-first styling library
- **Axios**: Promise-based HTTP client
- **React Toastify**: Beautiful notification system

### Backend
- **Node.js**: JavaScript runtime environment
- **Express**: Web application framework
- **JWT**: JSON Web Tokens for authentication
- **Multer**: Middleware for handling file uploads
- **bcryptjs**: Password hashing library
- **cors**: Cross-origin resource sharing

---

## 📁 Project Structure

```text
lost-and-found-platform/
├── client/                  # Frontend application
│   ├── public/              # Static assets
│   ├── src/                 # Source code
│   │   ├── components/      # React components
│   │   ├── App.jsx          # Main application component
│   │   ├── api.js           # API configuration
│   │   ├── index.css        # Global styles
│   │   └── main.jsx         # Entry point
│   ├── package.json
│   └── vite.config.js
├── server/                  # Backend application
│   ├── uploads/             # Image storage directory
│   ├── package.json
│   └── server.js            # Main server file
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
  git clone https://github.com/chhavi-singhal123/lost-and-found-platform.git
cd lost-and-found-platform
   ```

2. **Install dependencies:**

   For the backend:
   ```bash
   cd server
   npm install
   ```

   For the frontend:
   ```bash
   cd ../client
   npm install
   ```

3. **Environment Variables (Optional):**

   Create a `.env` file in the server directory if you want to customize settings:
   ```env
   PORT=5000
   JWT_SECRET=your-secret-key-here
   FRONTEND_URL=http://localhost:5173
   ```

4. **Run the application:**

   Start the backend server (from the server directory):
   ```bash
   npm start
   ```

   Start the frontend dev server (from the client directory):
   ```bash
   npm run dev
   ```

5. **Open in browser:**
   Navigate to `http://localhost:5173` to view the application.

---

## 📸 Screenshots

_(Add screenshots of your application here for resume-worthy impact)_

1. Login/Signup Screen
2. Item Feed
3. Post Item Form
4. User Profile & Inbox

---

## 🔮 Future Enhancements

- **MongoDB Integration**: Persistent data storage
- **Cloudinary Integration**: Cloud-based image hosting
- **Email Notifications**: Notify users about messages and item updates
- **Location Services**: GPS-based proximity search for items
- **User Reviews & Ratings**: Build trust in the community
- **Admin Dashboard**: Moderate item listings
- **Real-time Chat**: Socket.io for instant messaging
- **Search History**: Track your searches for better recommendations

---

## 👤 Author

**Chhavi Singhal**

- GitHub: https://github.com/chhavi-singhal123
- Repository: https://github.com/chhavi-singhal123/lost-and-found-platform

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome. If you have ideas to improve the platform, feel free to open an issue or submit a pull request.
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a pull request

---

## 🙏 Acknowledgments

- Built using the React, Node.js, Express, Tailwind CSS, and Vite ecosystems.
- Thanks to the open-source community for providing the tools and libraries that made this project possible.
