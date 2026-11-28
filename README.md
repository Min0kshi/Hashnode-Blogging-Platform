# 🚀 Hashnode – Developer Blogging Platform

A full-stack developer blogging and publishing platform built using the MERN Stack. It allows developers to create, publish, manage and share technical articles with the developer community.

## 🌐 Live Demo

- **Frontend:** https://hashnode-blogging-project.netlify.app
- **Backend:** https://hshnode-backend.onrender.com
- **GitHub:** https://github.com/Min0kshi/Hashnode-Blogging-Platform

## 📌 About The Project

Hashnode is a developer-focused blogging platform inspired by modern technical publishing websites.

Users can register, log in, write technical articles using Markdown, save drafts, publish posts, explore articles, interact with content and manage their profiles.

This project was developed as a Full Stack Development project using the MERN technology stack.

## ✨ Features

### Authentication
- User registration and login.
- JWT-based authentication.
- Password hashing using bcryptjs.
- Protected routes.
- Logout functionality.

### Article Management
- Create, edit and delete articles.
- Save articles as drafts.
- Publish articles.
- Markdown editor.
- Live Markdown preview.
- Syntax highlighting for code blocks.
- Cover image URL support.

### Explore & Discover
- Public article feed.
- Search articles.
- Technology tags.
- Filter articles by tags.
- Published article counts for tags.
- Pagination.

### User Features
- User profiles.
- Profile editing.
- Like and comment functionality.
- Reading-time estimation.
- Dashboard for managing articles.

### UI/UX
- Responsive interface.
- Modern design.
- Clean navigation.
- Developer-friendly reading experience.

## 🛠️ Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- Tailwind CSS
- React Router DOM
- Axios
- React Markdown
- Remark GFM
- React Syntax Highlighter
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- CORS
- dotenv

### Deployment
- Netlify – Frontend Hosting
- Render – Backend Hosting
- MongoDB Atlas – Database

## 📂 Project Structure

```text
Hashnode/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── .env
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Min0kshi/Hashnode-Blogging-Platform.git
```

### 2. Open Project

```bash
cd Hashnode-Blogging-Platform
```

### 3. Install Backend Dependencies

```bash
cd server
npm install
```

### 4. Configure Backend Environment Variables

Create a `.env` file inside the server folder.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_private_jwt_secret
```

### 5. Start Backend

```bash
npm run dev
```

### 6. Install Frontend Dependencies

Open another terminal:

```bash
cd client
npm install
```

### 7. Configure Frontend Environment Variables

Create a `.env` file inside the client folder.

```env
VITE_API_URL=http://localhost:5000
```

### 8. Start Frontend

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## 🔐 Security

- Passwords are hashed using bcryptjs.
- JWT is used for authentication.
- Protected API routes require authentication.
- Environment variables are used for sensitive configuration.
- Never commit `.env` files or expose database credentials.

## 🎯 Project Objectives

- Understand full-stack application development.
- Implement RESTful APIs.
- Work with MongoDB and Mongoose.
- Implement authentication and authorization.
- Build responsive React interfaces.
- Integrate frontend and backend.
- Deploy a full-stack application.

## 👩‍💻 Developer

**Minakshi**

Full Stack Developer | MERN Stack Developer

- GitHub: https://github.com/Min0kshi
- LinkedIn: www.linkedin.com/in/minakshi-8a2b85219https://www.linkedin.com/in/minakshi-chhetri-8a2b85219

## 📄 License

This project was developed for educational and learning purposes.
