# Task Manager RBAC API

A scalable REST API for task management with authentication and role-based access control, built as part of a Backend Developer Intern assignment.

## Assignment Overview

This project implements the backend requirements for a Backend Developer Intern position, focusing on secure, scalable API development with basic frontend integration planned.

### Requirements Implemented
- User registration and login with JWT authentication
- Role-based access control (User/Admin roles)
- CRUD operations for tasks
- API versioning, validation, and error handling
- Database schema design
- Scalability considerations

## Features

### Authentication
- User registration with password hashing (bcryptjs)
- JWT token-based authentication
- Secure password storage
- Admin registration requires secret key for security

### Authorization
- Role-based access control system
- User role: Manage own tasks only
- Admin role: Manage all tasks

### Task Management
- Create, read, update, delete tasks
- Ownership-based access control
- Status tracking (pending/completed)

### Security
- Input validation with Zod
- JWT token verification
- Password hashing
- Role-based permissions

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- MongoDB with Mongoose
- JWT for authentication
- Zod for validation
- bcryptjs for password hashing

## Project Structure

```
src/
├── app/api/v1/
│   ├── auth/          # Authentication endpoints
│   └── tasks/         # Task CRUD endpoints
├── lib/               # Database connection
├── middleware/        # Auth and RBAC middleware
├── models/            # Database schemas
├── utils/             # Permission and utility functions
└── validations/       # Input validation schemas
```

## Setup

1. Clone the repository
2. Install dependencies: `npm install`
3. Set up environment variables in `.env.local`
4. Run development server: `npm run dev`

## API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - User login

### Tasks (Protected)
- `GET /api/v1/tasks` - Get tasks (filtered by role)
- `POST /api/v1/tasks` - Create task
- `GET /api/v1/tasks/[id]` - Get single task
- `PUT /api/v1/tasks/[id]` - Update task
- `DELETE /api/v1/tasks/[id]` - Delete task

## Role-Based Access Control

### User Permissions
- Create own tasks
- View own tasks
- Update own tasks
- Delete own tasks

### Admin Permissions
- All user permissions
- View all tasks
- Update any task
- Delete any task

## Database Schema

### User
- name, email, password (hashed), role
- Timestamps

### Task
- title, description, status, user (reference)
- Timestamps

## Scalability Notes

- Modular architecture for microservices
- Stateless API design
- Database relationships
- Ready for horizontal scaling
- API versioning for evolution

## Deployment

- Docker containerization
- Vercel/Netlify hosting
- Environment variable configuration

## Testing

- Manual API testing with Postman
- Automated testing planned

## Author

Sagar Behera - Backend Developer Intern Assignment
