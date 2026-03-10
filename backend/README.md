# TaskFlow Backend

## Project Overview

TaskFlow Backend provides the API and database logic for the TaskFlow To-Do List application.

The backend handles:

- Task creation and management
- User search
- Task assignment and invitations
- Task status updates
- Category management
- Database operations

It communicates with the frontend using REST APIs.

---

# Tech Stack

Backend technologies used in this project:

- Node.js
- Express.js
- PostgreSQL
- Supabase
- dotenv
- nodemon

---

# Project Structure

```
backend/
 ├── routes/
 │    ├── tasks.js
 │    ├── categories.js
 │    ├── users.js
 │    └── assignees.js
 ├── db.js
 ├── server.js
 ├── package.json
 └── .env
```

---

# Installation

Install dependencies:

```bash
npm install
```

---

# Run the Development Server

Start the backend server:

```bash
npm run dev
```

The backend will run on:

```
http://localhost:5001
```

---

# Environment Variables

Create a `.env` file in the backend folder.

Example:

```
DATABASE_URL=your_database_connection
PORT=5001
```

---

# API Endpoints

## Tasks

```
GET    /tasks
POST   /tasks
PATCH  /tasks/:id
DELETE /tasks/:id
```

---

## Categories

```
GET    /categories
POST   /categories
DELETE /categories/:id
```

---

## Users

```
GET /users
GET /users/:id
```

---

## Task Assignees

```
GET    /assignees
GET    /assignees/pending
POST   /assignees
PATCH  /assignees/accept
PATCH  /assignees/reject
DELETE /assignees/:task_id/:user_id
```

---

# Database Tables

The backend uses the following tables:

- users
- categories
- tasks
- task_assignees

These tables manage task data, user information, categories, and task assignments.

---

# Author

Hathaichanok Suriyathong  
Information Systems and Network Engineering  
Chiang Mai University
