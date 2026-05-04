# Team Task Manager

A simple, interview-ready MERN stack application for team projects, task assignment, dashboard metrics, and JWT authentication.

## Folder Structure

```txt
team-task-manager/
  client/
    src/
      api/
      components/
      context/
      App.jsx
      main.jsx
      styles.css
    .env.example
    index.html
    package.json
    vite.config.js
  server/
    config/
    middleware/
    models/
    routes/
    .env.example
    package.json
    server.js
  README.md
```

## Features

- Signup and login with JWT authentication
- Password hashing with bcrypt
- Protected Express routes
- Create projects with the creator as Admin
- Add and remove project members by email
- Admin task creation and assignment
- Member access limited to assigned tasks
- Task status updates: `todo`, `in-progress`, `done`
- Dashboard metrics for total tasks, task status, tasks per user, and overdue tasks

## Backend API

Base URL: `http://localhost:5000/api`

### Auth

- `POST /auth/signup`
- `POST /auth/login`
- `GET /auth/me`

### Projects

- `GET /projects`
- `POST /projects`
- `GET /projects/:id`
- `POST /projects/:id/members`
- `DELETE /projects/:id/members/:userId`
- `DELETE /projects/:id`

### Tasks

- `POST /tasks`
- `PATCH /tasks/:id/status`
- `DELETE /tasks/:id`

### Dashboard

- `GET /dashboard/:projectId`

## Environment Variables

Create `server/.env`:

```env
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/team-task-manager
JWT_SECRET=replace_with_a_long_random_secret
CLIENT_URL=https://team-task-manager-production-a9e6.up.railway.app/
```

Create `client/.env`:

```env
VITE_API_URL=https://team-task-manager-production-a9e6.up.railway.app/
```

## Local Setup

### Server

```bash
cd server
npm install
npm run dev
```

### Client

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173`.

## Deployment

### Backend on Railway

1. Push the project to GitHub.
2. Create a new Railway project from the GitHub repository.
3. Set the service root directory to `server`.
4. Add environment variables:
   - `MONGO_URI`
   - `JWT_SECRET`
   - `CLIENT_URL` with your Vercel frontend URL
5. Railway should run `npm install` and `npm start`.
6. Copy the deployed backend URL.

### Frontend on Vercel

1. Import the GitHub repository into Vercel.
2. Set the root directory to `client`.
3. Add:
   - `VITE_API_URL=https://your-railway-backend-url/api`
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy.

## Notes

- Admins can manage members and assign tasks.
- Members can view and update only tasks assigned to them.
- When a member is removed from a project, their existing tasks are reassigned to the project admin.
