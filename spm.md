# Karonaa (Ziptrrip Todo App) — Software Project Management (SPM) Index

## 1. Project Overview & Scope
**Karonaa** ek full-stack task management web application hai jo MERN stack (MongoDB, Express.js, React, Node.js) par आधारित hai. Is project ka mukhya uddeshya users ko daily tasks ko create, organize, filter, aur track karne ke liye ek fast aur responsive platform dena hai.

* **Live Frontend:** [ziptrrip-assignment.vercel.app](https://ziptrrip-assignment.vercel.app/)
* **Live Backend API:** [ziptrrip-assignment-1pih.onrender.com](https://ziptrrip-assignment-1pih.onrender.com)
* **Repository:** [GitHub - aasthamuskan/Karonaa](https://github.com/aasthamuskan/Karonaa)

### Core Objectives (In-Scope)
* CRUD Operations (Create, Read, Update, Delete) for tasks/todos.
* Task categorization using priorities (`low`, `medium`, `high`), due dates, aur custom tags.
* Status filtering (Completed vs. Pending) aur sorting functionality.
* Dark/Light theme toggle with `localStorage` persistence.

---

## 2. Work Breakdown Structure (WBS)
Project ko 5 mukhya phases aur modules mein baanta gaya hai:

| Phase | Module | Key Deliverables |
| :--- | :--- | :--- |
| **Phase 1: Planning & Design** | Requirement Analysis & UI/UX | Database schema design, API endpoint specification, aur custom CSS design system (`index.css`). |
| **Phase 2: Backend Development** | REST API & Database | Express server setup (`server.js`), MongoDB connection, Mongoose `Todo` model, aur `/api/todos` routes. |
| **Phase 3: Frontend Development** | UI Components & Routing | React components (`Navbar`, `TodoCard`, `AddTodoModal`), pages (`TodoList`, `TodoDetail`), aur Axios integration. |
| **Phase 4: Testing & Integration** | API & UI Testing | Vite proxy configuration, CORS handling, aur cross-device responsiveness testing. |
| **Phase 5: Deployment & Docs** | CI/CD & Documentation | Vercel (Frontend) aur Render (Backend) deployment, `README.md` aur `FEATURES.md` documentation. |

---

## 3. Technology Stack & Architecture

* **Frontend:** React 18, Vite 5, React Router DOM 6, Vanilla CSS
* **Backend:** Node.js 18+, Express 4
* **Database:** MongoDB (Mongoose 7 ODM)
* **Deployment & DevOps:** Vercel (Frontend CI/CD), Render (Backend CI/CD), Git/GitHub

### Project Directory Index
```text
Karonaa/
├── backend/
│   ├── models/Todo.js       # Data schema definition
│   ├── routes/todos.js      # RESTful API endpoints
│   └── server.js            # Entry point & middleware
├── frontend/
│   ├── src/
│   │   ├── api/todos.js     # API service layer
│   │   ├── components/      # Reusable UI components
│   │   └── pages/           # Application views
├── FEATURES.md              # Detailed feature specifications
└── README.md                # Project & SPM documentation