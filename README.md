# School Management System (MERN)

Production-ready MERN stack school management system with role-based authentication for **Admin**, **Staff**, and **Student**.

## Features

- JWT auth + bcrypt password hashing
- Role-based authorization middleware
- MVC backend architecture with Express + Mongoose
- React frontend with hooks, Axios, React Router, Bootstrap
- Separate dashboards by role
- Attendance percentage auto-calculation
- Exam/marks/message management
- Dashboard statistics cards
- Bonus: Chart.js student marks chart, email announcements via Nodemailer hooks

## Project Structure

- `backend/` - Express + MongoDB API
- `frontend/` - React (Vite) app

## Environment Setup

### Backend (`backend/.env`)

Copy `backend/.env.example` to `backend/.env` and update values.

### Frontend (`frontend/.env`)

Copy `frontend/.env.example` to `frontend/.env`.

## Install & Run

### 1) Backend

```bash
cd backend
npm install
npm run dev
```

### 2) Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend: `http://localhost:5173`
Backend: `http://localhost:5000`

## Core API Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/admin/analytics`
- `POST /api/staff/attendance`
- `POST /api/staff/marks`
- `GET /api/student/dashboard`

## Security Notes

- JWT must be sent as `Authorization: Bearer <token>`
- Passwords are hashed using bcrypt before save
- Route-level role checks prevent unauthorized resource access

## Optional Integrations

- Cloudinary and Multer dependencies are included for image upload extension.
- Nodemailer util is wired for announcement emails when SMTP env vars are configured.

## Production Readiness Checklist

- Configure strong JWT secret
- Use managed MongoDB with IP restrictions
- Add HTTPS reverse proxy (Nginx/Caddy)
- Enable frontend build deployment (`npm run build`)
- Add request rate limiting & security headers before go-live
