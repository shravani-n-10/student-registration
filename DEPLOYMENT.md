# 🚀 Deployment Guide - MERN Student Registration

Follow these steps to take your application from your local computer to the live web!

---

## 1. Prepare your Atlas Database
1. Log in to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Go to **Network Access** (left sidebar).
3. Ensure your current IP is added, or click **"Allow Access from Anywhere"** (0.0.0.0/0) for testing.
4. Go to **Database** -> **Connect** -> **Drivers**.
5. Copy your connection string (e.g., `mongodb+srv://...`). **Keep this ready.**

---

## 2. Deploy the Backend (Render.com)
1. Sign up/Log in to [Render.com](https://render.com) using your **GitHub** account.
2. Click **"New +"** -> **"Web Service"**.
3. Select your `student-registration` repository.
4. **Settings:**
   - **Name:** `student-registration-api`
   - **Root Directory:** `backend`
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. **Environment Variables (Click "Advanced"):**
   Add the following:
   - `MONGO_URI`: (Paste your Atlas connection string)
   - `JWT_SECRET`: (Any long random string, e.g., `MySecretKey123!`)
   - `NODE_ENV`: `production`
6. Click **"Create Web Service"**.
7. **Wait for deployment.** Once finished, Render will give you a URL like `https://student-registration-api.onrender.com`. **Copy this URL.**

---

## 3. Deploy the Frontend (Vercel.com)
1. Sign up/Log in to [Vercel.com](https://vercel.com) using your **GitHub** account.
2. Click **"Add New"** -> **"Project"**.
3. Import your `student-registration` repository.
4. **Settings:**
   - **Framework Preset:** `Vite`
   - **Root Directory:** `frontend`
5. **Environment Variables:**
   Add the following:
   - `VITE_API_BASE_URL`: (Paste your Render Backend URL, e.g., `https://student-api.onrender.com`)
6. Click **"Deploy"**.
7. Vercel will give you a live URL (e.g., `https://student-registration-frontend.vercel.app`).

---

## ✅ Final Check
1. Visit your Vercel URL.
2. Try to **Register** a new account.
3. If it works, your Backend (Render) is successfully talking to your Database (Atlas) and your Frontend (Vercel) is talking to your Backend!

---

### Troubleshooting
- **CORS Error:** If you see a CORS error, check that your Render backend is running and that the URL in Vercel is exactly correct (no trailing slash).
- **Server Error:** Check the **Logs** tab in Render to see if there are database connection errors.
