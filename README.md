# Ziptrrip Todo App

A simple, clean todo application built with the **MERN stack** (MongoDB, Express, React, Node.js).

---

## Tech Stack

| Layer     | Technology                    |
|-----------|-------------------------------|
| Frontend  | React 18, Vite, React Router DOM |
| Backend   | Node.js, Express.js           |
| Database  | MongoDB (via Mongoose)        |
| Styling   | Vanilla CSS (dark theme)      |
| HTTP      | Axios                         |

---

## Project Structure

```
to_do_list/
├── backend/
│   ├── models/Todo.js        # Mongoose schema
│   ├── routes/todos.js       # CRUD routes
│   ├── server.js             # Express app + MongoDB connection
│   ├── .env                  # PORT and MONGO_URI
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/todos.js      # All Axios calls in one place
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── TodoCard.jsx
│   │   │   └── AddTodoModal.jsx
│   │   ├── pages/
│   │   │   ├── TodoList.jsx  # Page 1 - list of all todos
│   │   │   └── TodoDetail.jsx# Page 2 - single todo detail
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── README.md
└── FEATURES.md
```

---

## Prerequisites

- **Node.js** v18+
- **MongoDB** running locally OR a MongoDB Atlas URI

---

## Setup & Run

### 1. Clone the repo

```bash
git clone <your-repo-url>
cd to_do_list
```

### 2. Backend setup

```bash
cd backend
npm install
```

Edit `.env` if needed (default values work if MongoDB is running locally):

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ziptrrip_todos
```

Start the backend:

```bash
npm run dev     # uses nodemon for hot-reload
# or
npm start       # plain node
```

The API will be live at `http://localhost:5000`.

### 3. Frontend setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

The app will open at `http://localhost:5173`.

---

## API Endpoints

| Method | Endpoint           | Description                        |
|--------|--------------------|------------------------------------|
| GET    | `/api/todos`       | Get all todos (supports `?completed=true/false&priority=high`) |
| POST   | `/api/todos`       | Create a new todo                  |
| GET    | `/api/todos/:id`   | Get a single todo by ID            |
| PUT    | `/api/todos/:id`   | Update a todo (any fields)         |
| DELETE | `/api/todos/:id`   | Delete a todo                      |

---

## Pages

| URL              | Description                                       |
|------------------|---------------------------------------------------|
| `/`              | Todo list page with all todos, filters, and sort  |
| `/todo?id=<id>`  | Single todo detail page                           |

---

## Environment Variables

| Variable    | Default                                    | Description          |
|-------------|--------------------------------------------|----------------------|
| `PORT`      | `5000`                                     | Backend server port  |
| `MONGO_URI` | `mongodb://localhost:27017/ziptrrip_todos` | MongoDB connection   |

---

## License

MIT
