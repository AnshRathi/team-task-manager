# 🚀 Team Task Manager

A full-stack Team Task Management web application where users can create tasks, manage progress, and collaborate efficiently.

---

## 🌐 Live Application

* **Frontend (Vercel):**
  https://team-task-manager-seven-delta.vercel.app/

* **Backend (Railway):**
  https://team-task-manager-production-a9e6.up.railway.app/

* **GitHub Repository:**
  https://github.com/AnshRathi/team-task-manager

---

## 📌 Features

### 🔐 Authentication

* User Signup (Name, Email, Password)
* Secure Login using JWT
* Session stored in localStorage

### 📁 Project & Task Management

* Create and manage tasks
* Assign tasks
* Track progress

### 📊 Dashboard

* View total tasks
* Tasks by status:

  * To Do
  * In Progress
  * Done

### 🔄 Task Updates

* Update task status in real-time
* Organized UI for better usability

---

## 🛠️ Tech Stack

### Frontend

* React (Vite)
* Axios
* CSS

### Backend

* Node.js
* Express.js

### Database

* MongoDB (Atlas)

### Deployment

* Backend: Railway
* Frontend: Vercel

---

## ⚙️ Environment Variables

### Backend (`server/.env`)

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

### Frontend (`client/.env`)

```
VITE_API_URL=http://localhost:5000/api
```

---

## 🧪 Local Setup

### 1️⃣ Clone the repository

```
git clone https://github.com/AnshRathi/team-task-manager.git
cd team-task-manager
```

---

### 2️⃣ Setup Backend

```
cd server
npm install
npm run dev
```

---

### 3️⃣ Setup Frontend

```
cd client
npm install
npm run dev
```

---

## 📡 API Base URL

```
https://team-task-manager-production-a9e6.up.railway.app/api
```

---

## 📁 Folder Structure

```
team-task-manager/
│
├── client/        # Frontend (React)
├── server/        # Backend (Node + Express)
├── README.md
```

---

## 🎥 Demo Video

👉 [(Demo video link:)](https://www.loom.com/share/959e8e6c80194e47a0c11ada844dad76)

---

## ✅ Deployment Details

* Backend deployed using **Railway**
* Frontend deployed using **Vercel**
* Environment variables configured properly
* Full-stack connection working successfully

---

## ⚠️ Notes

* Make sure MongoDB URI is valid for production
* CORS is configured using CLIENT_URL
* JWT used for authentication

---

## 👨‍💻 Author

**Ansh Rathi**

---

## ⭐ Conclusion

This project demonstrates:

* Full-stack development
* REST API design
* Authentication using JWT
* Deployment on cloud platforms

---

🎯 *Thank you for reviewing this project!*
