# 🎓 Student Registration System

![MERN Stack](https://img.shields.io/badge/Stack-MERN-blue?style=for-the-badge&logo=react)
![Security](https://img.shields.io/badge/Auth-JWT-brightgreen?style=for-the-badge)
![UI](https://img.shields.io/badge/UI-Glassmorphism-red?style=for-the-badge)
![Responsive](https://img.shields.io/badge/Responsive-Yes-orange?style=for-the-badge)

A fully responsive, secure full-stack web application built on the MERN stack (MongoDB, Express, React, Node.js) for managing student data. Designed with a custom glassmorphism aesthetic and a dynamic, pure-CSS cosmic space background.

---

## ✨ Features
- **Secure Authentication**: JWT-based user registration and login with fully encrypted passwords using `bcrypt`. Route protection blocks unauthorized access.
- **CRUD Operations**: Complete functionality to seamlessly Create, Read, and Delete student records. Includes a safety "Are you sure?" confirmation popup.
- **Modern UI/UX**: Dynamic responsive background with a vibrant dark-ruby glassmorphism aesthetic. Works perfectly on Desktop, Tablets, and Mobile.
- **Robust Database**: Features MongoDB Atlas cloud integration.

## 🛠️ Technologies Used
**Frontend:**
- React (Vite)
- React Router (Protected Traversal)
- Vanilla CSS3 (Custom Responsive Layout & SVGs)

**Backend:**
- Node.js & Express.js
- MongoDB & Mongoose
- JSON Web Tokens (JWT) for secure authentication
- Bcrypt for hashing passwords

---

## 🚀 Installation & Local Setup

### 1. Clone the repository
```bash
git clone https://github.com/shravani-n-10/student-registration.git
cd student-registration
```

### 2. Set up the Backend
```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory and add your credentials:
```env
MONGO_URI=mongodb+srv://<username>:<password>@cluster0...
PORT=3000
JWT_SECRET=your_super_secret_jwt_key
```

### 3. Set up the Frontend
```bash
cd ../frontend
npm install
```

### 4. Run the Application
You will need two terminal tabs open.
**Terminal 1 (Backend - Port 3000):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend - Port 5173):**
```bash
cd frontend
npm run dev
```

Visit `http://localhost:5173` in your browser to view the application!

---

## 👨‍💻 Author
**Shravani**  
[GitHub Profile](https://github.com/shravani-n-10)
