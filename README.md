# School Management System (MERN)

A production-structured School Management System built with the MERN stack using JWT authentication, bcrypt password hashing, role-based authorization, and separate dashboards for **Admin**, **Staff**, and **Student**.

## Features

- JWT auth + bcrypt password hashing
- Role-based route protection (Admin / Staff / Student)
- MVC backend architecture with middleware + REST APIs
- Student attendance tracking with auto-percentage calculation
- Marks upload and exam scheduling
- Messaging + announcement system
- Dashboard analytics cards
- Bonus: chart visualization (student marks), PDF report card generation scaffold, Cloudinary + Nodemailer environment support

## Project Structure

```
schoolmanagementsystem/
  backend/
    src/{config,controllers,middleware,models,routes,utils}
  frontend/
    src/{api,components,context,layouts,pages,routes,utils}
```

## Backend Setup

1. Navigate to backend:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create environment file:
   ```bash
   cp .env.example .env
   ```
4. Update `.env` values (Mongo URI, JWT secret, etc.)
5. Start server:
   ```bash
   npm run dev
   ```

Backend API runs on `http://localhost:5000`.

## Frontend Setup

1. Open a new terminal and navigate to frontend:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create environment file:
   ```bash
   cp .env.example .env
   ```
4. Start frontend:
   ```bash
   npm run dev
   ```

Frontend runs on `http://localhost:3000`.

## Default API Areas

- `/api/auth` - login/register/profile
- `/api/admin` - manage users/students/staff/exams + announcements + analytics
- `/api/staff` - attendance, marks, exams, assigned students, messages
- `/api/student` - profile, attendance summary, marks, exams, inbox

## Production Notes

- Use HTTPS and secure cookies/token strategy in production.
- Add validation layer (`express-validator` / `zod`) and rate limiting.
- Consider refresh tokens + token revocation strategy.
- Add unit/integration tests before go-live.
