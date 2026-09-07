# Ziptrrip Todo App

A full-stack task management application built with the **MERN stack** — MongoDB, Express, React, and Node.js. The app lets users create, view, edit, filter, sort, and delete todos with support for priorities, due dates, and tags.

**Live Demo**
- Frontend (Vercel):(https://ziptrrip-assignment.vercel.app/)
- Backend API (Render): https://ziptrrip-assignment-1pih.onrender.com

**Repository:** https://github.com/aasthamuskan/ziptrrip_assignment

---

## Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React 18, Vite 5, React Router DOM 6 |
| Backend    | Node.js 18+, Express 4              |
| Database   | MongoDB (via Mongoose 7)            |
| Styling    | Vanilla CSS — custom design system  |
| HTTP Client| Axios                               |
| Hosting    | Vercel (frontend) + Render (backend) |
| Fonts      | DM Serif Display, Geist, DM Mono   |

---

## Project Structure

```
to_do_list/
├── backend/
│   ├── models/
│   │   └── Todo.js          # Mongoose schema & model
│   ├── routes/
│   │   └── todos.js         # All REST API route handlers
│   ├── server.js            # Express app, CORS, MongoDB connection
│   ├── .env                 # Environment variables (not committed)
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── todos.js     # Centralised Axios API calls
│   │   ├── components/
│   │   │   ├── Navbar.jsx       # Top navigation bar
│   │   │   ├── TodoCard.jsx     # Single todo row component
│   │   │   └── AddTodoModal.jsx # New todo form modal
│   │   ├── pages/
│   │   │   ├── TodoList.jsx     # Main list page (route: /)
│   │   │   └── TodoDetail.jsx   # Detail/edit page (route: /todo?id=)
│   │   ├── App.jsx          # Router setup
│   │   ├── main.jsx         # React entry point
│   │   └── index.css        # Full design system (CSS custom properties)
│   ├── index.html           # HTML entry + Google Fonts
│   ├── vite.config.js       # Vite config + dev proxy
│   └── package.json
├── README.md                # Setup and API reference
└── FEATURES.md              # Full feature documentation
```

---

## Local Setup

### Prerequisites
- **Node.js** v18 or later
- A **MongoDB** instance — either local or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)

### 1. Clone the repository

```bash
git clone https://github.com/aasthamuskan/ziptrrip_assignment
cd ziptrrip_assignment
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside `/backend`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ziptrrip_todos
FRONTEND_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev    # hot-reload with nodemon
# or
npm start      # plain node
```

Server runs at `http://localhost:5000`. Visit `/` to confirm:
```json
{ "message": "Ziptrrip Todo API is running 🚀" }
```

### 3. Frontend setup

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

App opens at `http://localhost:5173`.

> Vite is configured to proxy `/api` requests to `http://localhost:5000` in development, so no CORS issues locally.

---

## Environment Variables

### Backend (`backend/.env`)

| Variable       | Example Value                                   | Description                       |
|----------------|-------------------------------------------------|-----------------------------------|
| `PORT`         | `5000`                                          | Port the Express server listens on |
| `MONGO_URI`    | `mongodb+srv://user:pass@cluster.mongodb.net/db`| MongoDB connection string         |
| `FRONTEND_URL` | `https://your-app.vercel.app`                   | Allowed CORS origin in production |

### Frontend (`frontend/.env`)

| Variable        | Example Value                                    | Description                        |
|-----------------|--------------------------------------------------|------------------------------------|
| `VITE_API_URL`  | `https://ziptrrip-assignment-1pih.onrender.com`  | Backend base URL for production API calls |

> In development `VITE_API_URL` is left unset — the Vite proxy handles routing.

---

## API Reference

Base URL (production): `https://ziptrrip-assignment-1pih.onrender.com`

All responses follow this envelope:
```json
{ "success": true, "data": { ... } }
```

### Endpoints

| Method   | Endpoint           | Description                                                  |
|----------|--------------------|--------------------------------------------------------------|
| `GET`    | `/`                | Health check — confirms server is alive                      |
| `GET`    | `/api/todos`       | Fetch all todos (sorted newest first)                        |
| `GET`    | `/api/todos?completed=true` | Filter by completion status                       |
| `GET`    | `/api/todos?priority=high`  | Filter by priority (`low` / `medium` / `high`)   |
| `POST`   | `/api/todos`       | Create a new todo                                            |
| `GET`    | `/api/todos/:id`   | Fetch a single todo by MongoDB `_id`                         |
| `PUT`    | `/api/todos/:id`   | Update any field(s) of an existing todo                      |
| `DELETE` | `/api/todos/:id`   | Permanently delete a todo                                    |

### Todo Object Schema

```json
{
  "_id":         "64abc...",
  "title":       "Finish the project",
  "description": "Complete the MERN todo app",
  "completed":   false,
  "priority":    "high",
  "dueDate":     "2026-09-10T00:00:00.000Z",
  "tags":        ["work", "urgent"],
  "createdAt":   "2026-09-01T10:00:00.000Z",
  "updatedAt":   "2026-09-01T11:00:00.000Z"
}
```

### POST `/api/todos` — Request Body

| Field         | Type     | Required | Default    | Notes                         |
|---------------|----------|----------|------------|-------------------------------|
| `title`       | `string` | ✅ Yes   | —          | Max 120 characters            |
| `description` | `string` | No       | `""`       | Free text notes               |
| `completed`   | `boolean`| No       | `false`    |                               |
| `priority`    | `string` | No       | `"medium"` | One of: `low`, `medium`, `high` |
| `dueDate`     | `Date`   | No       | `null`     | ISO 8601 date string          |
| `tags`        | `string[]`| No      | `[]`       | Array of tag strings          |

### PUT `/api/todos/:id` — Request Body

Send only the fields you want to update — all fields are optional.

---

## Pages & Routes

| Route          | Component        | Description                                      |
|----------------|------------------|--------------------------------------------------|
| `/`            | `TodoList.jsx`   | All todos with filter, sort, stats, and add modal|
| `/todo?id=:id` | `TodoDetail.jsx` | Full detail view with inline editing             |

---

## Deployment

See [FEATURES.md](./FEATURES.md) for the full deployment walkthrough.

**Production URLs:**
- Frontend: Vercel auto-deploys from `master` branch
- Backend: Render auto-deploys from `master` branch

---

## License

MIT
