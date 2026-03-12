<<<<<<< HEAD
# Backend Intern Task – Project Management API

## Overview
A RESTful API for managing **users, projects, and daily progress reports (DPR)** with authentication and role-based access control.

Roles supported:
- Admin
- Manager
- Worker

---

## Tech Stack

- Node.js
- Express.js
- MySQL
- Sequelize
- JWT Authentication
- bcryptjs

---

## Project Structure

```
backend-intern-task
│
├── config
├── controllers
├── middleware
├── models
├── routes
├── utils
│
├── server.js
├── package.json
└── .env
```

---

## Installation

1. Clone repository

```
git clone <repo-link>
cd backend-intern-task
```

2. Install dependencies

```
npm install
```

3. Setup `.env`

```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=backend_intern_db
JWT_SECRET=secretkey
```

4. Run server

```
npm run dev
```

Server runs on:

```
http://localhost:5000
```

---

## API Endpoints

### Auth
```
POST /auth/register
POST /auth/login
```

### Projects
```
POST /projects
GET /projects
GET /projects/:id
PUT /projects/:id
DELETE /projects/:id
```

### Daily Reports
```
POST /projects/:projectId/dpr
GET /projects/:projectId/dpr
```

---

## Authentication
Use JWT token in header:

```
Authorization: Bearer <token>
```

---

## Author
Backend Intern Task  
Developer: Hemant vaidya
=======
# backend-task
>>>>>>> 5a1d4331cb2e1cfdc61144da1e77d1175bbe06c9
