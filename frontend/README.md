# TaskFlow Frontend

## Project Overview

TaskFlow is a web-based To-Do List application that helps users manage tasks efficiently.  
The frontend provides an interactive dashboard where users can create tasks, assign people, organize tasks into categories, and track task progress.

This interface is built using **React with Vite** for fast development and responsive UI.

---

# Features

### Task Management

Users can:

- Create new tasks
- Edit or delete tasks
- Set task status (pending, in progress, completed)
- Set due dates

### Categories

Tasks can be organized into categories such as:

- Study
- Work
- Personal
- Meeting
- Shopping

### Task Assignment

Users can tag other users when creating a task.

Tagged users will receive a **pending invitation** and can:

- Accept the task
- Reject the task

### Search and Filtering

Users can easily find tasks by:

- Searching by keywords
- Filtering by task status
- Sorting by due date or creation time

### Dashboard

The dashboard displays:

- Total number of tasks
- Tasks in progress
- Completed tasks
- Pending invitations
- Tasks due today

---

# Tech Stack

Frontend technologies used in this project:

- React
- Vite
- JavaScript (ES6)
- CSS
- Icons8 icons

---

# Project Structure

src/
├── api.js # API requests to backend
├── styles.js # UI styles
├── App.jsx # Main application component
└── main.jsx # Application entry point

---

# Installation

Install dependencies

```bash
npm install
```

# Run the development server

```bash
npm run dev
```
