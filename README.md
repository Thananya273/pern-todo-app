# Full-Stack Todo App (PERN Stack)

A complete full-stack Todo web application built using **PostgreSQL**, **Express**, **React**, and **Node.js**. This project implements full CRUD functionality with a RESTful backend API, parameterized SQL queries for security, and a responsive React frontend featuring optimistic UI updates.

## Tech Stack
* **Frontend:** React (Vite), Tailwind CSS, Axios, React Icons
* **Backend:** Node.js, Express.js, CORS, Nodemon
* **Database:** PostgreSQL (`pg` connection pool)

## Key Features
* **Full CRUD Operations:** Create, read, update, toggle completion status, and delete tasks.
* **Optimistic UI Updates:** Instant frontend state updates for adding, editing, toggling, and deleting todos without unnecessary API refetches.
* **SQL Injection Protection:** Uses parameterized queries (`$1`, `$2`, `$3`) in PostgreSQL for all database operations.
* **Loading & Error Handling:** Graceful UI feedback for network states and input validation.
* **Responsive Design:** Clean, modern interface built with Tailwind CSS.

## Project Structure
```text
pern-todo-app/
├── backend/
│   ├── routes/
│   │   └── todos.js       # RESTful CRUD API endpoints (/todos)
│   ├── db.js              # PostgreSQL connection pool configuration
│   ├── index.js           # Express server entry point & middleware
│   └── package.json
└── frontend/
    ├── src/
    │   ├── App.jsx        # Main UI, state management, & Axios API calls
    │   └── index.css      # Tailwind CSS imports
    └── package.json
```

## Database Setup
1. Open **pgAdmin** (or `psql`) and create a database named `todo_db`.
2. Run the following SQL query to create the `todo` table:

```sql
CREATE TABLE todo (
    todo_id SERIAL PRIMARY KEY,
    description VARCHAR(255) NOT NULL,
    completed BOOLEAN DEFAULT FALSE
);
```

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/todos` | Retrieve all todos |
| `POST` | `/todos` | Create a new todo |
| `PUT` | `/todos/:id` | Update a todo's description or completion status |
| `DELETE` | `/todos/:id` | Delete a specific todo |

## Getting Started

### 1. Backend Setup
```bash
cd backend
npm install
```
Update your PostgreSQL credentials in `backend/db.js` (or move them to a `.env` file), then start the server:
```bash
npm run dev
```
*The backend server runs on `http://localhost:5000`.*

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
*The React app runs on `http://localhost:5173`.*

## Acknowledgments
Built as a full-stack practice project following [BekzatKaliCreates' PERN Stack Tutorial](https://www.youtube.com/watch?v=JvrenJBnjnQ).
