# 🎒 Campus Lost & Found Platform

A modern full-stack web application that helps students report, search, and recover lost or found belongings within a campus community. The platform provides secure user authentication, image uploads, direct messaging, and an intuitive interface to simplify the lost-and-found process.

![GitHub repo size](https://img.shields.io/github/repo-size/chhavi-singhal123/lost-and-found-platform?style=flat-square)
![GitHub license](https://img.shields.io/github/license/chhavi-singhal123/lost-and-found-platform?style=flat-square)
![GitHub issues](https://img.shields.io/github/issues/chhavi-singhal123/lost-and-found-platform?style=flat-square)

---

# 🚀 Project Overview

Campus Lost & Found is designed to provide a centralized platform where students can report lost or found items and communicate with each other securely. Instead of relying on social media posts or notice boards, users can quickly browse listings, upload images, and contact item owners through an integrated messaging system.

---

# ✨ Key Highlights

- 🔐 Secure JWT Authentication
- 🖼️ Image Upload Support
- 💬 Direct Inbox Messaging
- 🔍 Search & Filter Functionality
- 📱 Fully Responsive Design
- 🌙 Dark Mode Support
- 📦 Item Status Management (Lost / Found / Returned)
- ⚡ Fast React + Vite Frontend
- 🚀 REST API built with Node.js & Express

---

# 🎯 Features

### 👤 User Authentication
- Secure registration and login
- Password hashing using bcryptjs
- JWT-based authentication

### 📦 Lost & Found Listings
- Create lost or found item posts
- Upload images with every listing
- Add title, description, category, and location
- Mark recovered items as returned

### 🔎 Search & Discovery
- Search items using keywords
- Filter by Lost, Found, or Returned
- Sort items by title or latest date

### 💬 Messaging System
- Contact item owners directly
- Dedicated inbox for conversations
- Manage messages related to item listings

### 👤 User Dashboard
- View your posted items
- Track message history
- Manage your profile

### 🎨 User Experience
- Responsive layout for all devices
- Dark Mode support
- Toast notifications
- Clean and intuitive interface

---

# 🛠️ Tech Stack

## Frontend

- React 19
- Vite
- Tailwind CSS
- Axios
- React Toastify

## Backend

- Node.js
- Express.js
- JWT Authentication
- Multer
- bcryptjs
- CORS

---

# 📂 Project Structure

```text
lost-and-found-platform/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── uploads/
│   ├── package.json
│   └── server.js
│
├── .gitignore
└── README.md
```

---

# 🚀 Getting Started

## Prerequisites

Before running this project, make sure you have:

- Node.js (v16 or above)
- npm

---

## Installation

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/chhavi-singhal123/lost-and-found-platform.git

cd lost-and-found-platform
```

### 2️⃣ Install Backend Dependencies

```bash
cd server
npm install
```

### 3️⃣ Install Frontend Dependencies

```bash
cd ../client
npm install
```

### 4️⃣ Configure Environment Variables (Optional)

Create a `.env` file inside the **server** folder.

```env
PORT=5000
JWT_SECRET=your-secret-key
FRONTEND_URL=http://localhost:5173
```

---

## ▶️ Run the Application

### Start Backend

```bash
cd server
npm start
```

### Start Frontend

```bash
cd client
npm run dev
```

Visit:

```
http://localhost:5173
```

---

# 📸 Screenshots

> Screenshots will be added soon.

Suggested screenshots:

- Login Page
- Home Feed
- Lost Item Form
- Found Item Form
- User Dashboard
- Inbox
- Dark Mode

---

# 💡 Why This Project?

Students frequently lose personal belongings on campus, making it difficult to reconnect items with their owners. This application provides a centralized platform that simplifies the process of reporting, discovering, and recovering lost items while improving communication between users.

---

# 🔮 Future Enhancements

- MongoDB Database Integration
- Cloudinary Image Storage
- Email Notifications
- GPS-based Location Search
- AI-powered Image Matching
- Real-time Chat using Socket.io
- Admin Dashboard
- User Ratings & Reviews
- Mobile Application

---

# 🌐 Live Demo

Coming Soon...

---

# 👨‍💻 Author

**Chhavi Singhal**

GitHub:
https://github.com/chhavi-singhal123

Repository:
https://github.com/chhavi-singhal123/lost-and-found-platform

---

# 🤝 Contributing

Contributions are welcome.

If you'd like to improve this project:

1. Fork the repository
2. Create a new feature branch

```bash
git checkout -b feature/your-feature
```

3. Commit your changes

```bash
git commit -m "Add your feature"
```

4. Push your branch

```bash
git push origin feature/your-feature
```

5. Open a Pull Request

---

# 📄 License

This project is licensed under the MIT License.

---

# 🙏 Acknowledgments

- React Community
- Node.js Community
- Express.js
- Tailwind CSS
- Vite
- All open-source contributors whose libraries made this project possible.
