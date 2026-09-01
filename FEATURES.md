# Features & Functionality

Complete documentation of every feature in the Ziptrrip Todo App.

---

## 1. Todo List Page (`/`)

The main page users land on. Shows all todos and the tools to manage them.

### 1.1 View All Todos

- Todos are fetched from the MongoDB backend on page load via `GET /api/todos`.
- Each todo is displayed as a row showing: **title**, **description preview**, **priority indicator**, **due date**, and **tags**.
- The list is sorted newest-first by default.

### 1.2 Skeleton Loading State

- While todos are being fetched, animated skeleton rows are shown instead of a blank screen.
- This gives the user instant visual feedback that the page is loading.

### 1.3 Error State with Retry

- If the backend is unreachable or returns an error, an error message is displayed.
- A **Retry** button lets users re-trigger the fetch without refreshing the page.

### 1.4 Empty States

- Three distinct empty states depending on context:
  - **No todos at all** — "Start fresh. Hit '+ New' to add your first todo."
  - **No active todos** — "No pending tasks."
  - **No completed todos** — "Nothing completed yet."

---

## 2. Create a Todo

### 2.1 Add Todo Modal

- Click the **"+ New"** button (top-right of the list page) to open a modal form.
- The modal has a backdrop — clicking outside the modal box closes it.
- `Escape` key also closes it (browser default behaviour).

### 2.2 Form Fields

| Field        | Type              | Required | Notes                                     |
|--------------|-------------------|----------|-------------------------------------------|
| Title        | Text input        | ✅ Yes   | Max 120 chars. Auto-focused on modal open. |
| Notes        | Textarea          | No       | Free-form description / context.          |
| Priority     | Select (dropdown) | No       | `Low`, `Medium` (default), or `High`.     |
| Due Date     | Date picker       | No       | Leaves field blank if not needed.         |
| Tags         | Text input        | No       | Comma-separated, e.g. `work, urgent`.     |

### 2.3 Validation

- If the **Title** field is empty on submit, an inline error message appears.
- The submit button is disabled while the API call is in progress (prevents double-submit).
- On API error, a user-facing error message is shown inside the modal.

### 2.4 Optimistic UI Update

- Once the todo is created, it is **immediately prepended** to the top of the list without a full page reload.
- No extra GET request needed — the newly created object returned by the API is used directly.

---

## 3. Filter Todos

Three filter tabs are shown above the list:

| Tab         | Shows                                  |
|-------------|----------------------------------------|
| **All**     | Every todo regardless of status        |
| **Active**  | Only todos where `completed = false`   |
| **Completed** | Only todos where `completed = true`  |

- Filtering is done **client-side** (no extra API call) since all todos are already in memory.
- The active tab is underlined with an amber indicator.

---

## 4. Sort Todos

A dropdown to the right of the filter tabs controls ordering:

| Option       | Behaviour                                                     |
|--------------|---------------------------------------------------------------|
| **Newest**   | Most recently created at the top (default)                    |
| **Oldest**   | Oldest created at the top                                     |
| **Due date** | Earliest due date at the top; undated todos go to the bottom  |
| **Priority** | High → Medium → Low                                           |

- Sorting is **client-side** and instant.

---

## 5. Mark a Todo Complete / Pending

- Each todo row has a **square checkbox** on the left.
- Clicking it toggles `completed` between `true` and `false` via `PUT /api/todos/:id`.
- Completed todos are visually dimmed and their title gets a strikethrough.
- The toggle is **independent of navigation** — clicking the checkbox does not open the detail page.

---

## 6. Delete a Todo (List Page)

- Hovering over a todo row reveals a **×** (delete) button on the right.
- Clicking it shows a browser confirmation dialog: _"Delete this todo?"_
- On confirmation, `DELETE /api/todos/:id` is called and the row is removed from the list immediately (optimistic update).
- Clicking the × does not navigate away from the list.

---

## 7. Todo Detail Page (`/todo?id=:id`)

Clicking anywhere on a todo row (except the checkbox or delete button) navigates to the detail page.

### 7.1 Full Todo View

Shows all fields:
- **Title** (serif heading)
- **Status indicator** (pending / overdue / completed) with a coloured dot
- **Notes / description**
- A **metadata grid** with: priority, due date, tags, created date, last updated date, and MongoDB ID

### 7.2 Inline Title Editing

- A pencil (✎) icon next to the title activates inline editing.
- An `<input>` replaces the heading.
- Press **Enter** or click **Save** to confirm, **Escape** or **✕** to cancel.
- Saves via `PUT /api/todos/:id`.

### 7.3 Inline Notes Editing

- A pencil (✎) icon next to the description activates a `<textarea>` for editing.
- **Save** / **Cancel** buttons appear below the textarea.
- Saves via `PUT /api/todos/:id`.

### 7.4 Overdue Indicator

- If a todo has a due date that has already passed and is not yet completed, the status row shows **"Overdue — past due"** in red.
- The due date in the metadata grid is also highlighted red.

### 7.5 Toggle Complete (Detail Page)

- A **"✓ Mark as done"** / **"↩ Mark as pending"** button lets users toggle status from the detail page too.
- A toast notification confirms the action.

### 7.6 Delete (Detail Page)

- A **"Delete"** button with a confirmation dialog permanently removes the todo.
- On success, the user is redirected back to the list (`/`).

### 7.7 Toast Notifications

- A small notification appears at the bottom of the screen after:
  - Marking as done / pending
  - Updating title or description
  - A failed update (shown in red)
- Automatically disappears after 2.5 seconds.

---

## 8. Priority System

Three levels, colour-coded throughout the app:

| Level    | Colour | Use                                      |
|----------|--------|------------------------------------------|
| `high`   | Red    | Urgent tasks that must be done soon      |
| `medium` | Yellow | Default — most tasks                     |
| `low`    | Muted  | Nice-to-do, no deadline pressure         |

Priority is stored in MongoDB and enforced at the schema level (`enum`).

---

## 9. Tags

- Todos can have multiple tags (stored as a `string[]` in MongoDB).
- Tags are entered as comma-separated text in the modal, e.g. `work, personal, urgent`.
- On the list page, up to **2 tags** are shown per row to keep the UI clean.
- On the detail page, **all tags** are shown in the metadata grid.

---

## 10. Due Dates

- Optional ISO date stored in MongoDB.
- On the list page: shown in short format (e.g. `Sep 10, 2026`).
- On the detail page: shown in long format (e.g. `September 10, 2026`).
- **Overdue detection**: if `dueDate < today` and `completed = false`, the date turns red and an overdue indicator is shown.

---

## 11. Stats Bar

The list page shows a quick count above the filters:

| Stat      | Shows                          |
|-----------|--------------------------------|
| Total     | All todos in the database      |
| Pending   | Todos where `completed = false` (amber) |
| Done      | Todos where `completed = true` (green) |

---

## 12. Navigation

- **Navbar** at the top links back to the list page from anywhere.
- The detail page has a **"← All todos"** back link.
- All navigation uses React Router DOM — no full page reloads.

---

## 13. Responsiveness

The UI is fully responsive across breakpoints:

| Breakpoint   | Behaviour                                                |
|--------------|----------------------------------------------------------|
| Desktop      | Full layout, max 680px content width, centered           |
| Tablet       | Same layout, slightly reduced padding                    |
| Mobile (≤600px) | Single-column form grid, reduced font sizes, tighter padding |

---

## 14. Accessibility

- All interactive elements have `aria-label` attributes.
- Keyboard navigation: todo rows respond to `Enter` key, modal closes on `Escape`.
- Focus states are visible (amber `outline` on `:focus-visible`).
- Semantic HTML: `<nav>`, `<h1>`, `<form>`, `<button>`, `role="dialog"`, `aria-modal`, `aria-live` (toast).
- Colour contrast meets WCAG AA for all text/background combinations.

---

## 15. Design System

The entire visual language is defined as CSS custom properties in `frontend/src/index.css`:

| Token            | Value          | Usage                      |
|------------------|----------------|----------------------------|
| `--bg`           | `#161412`      | Page background (warm dark) |
| `--amber`        | `#d4a853`      | Primary accent, CTA buttons |
| `--green`        | `#7db87a`      | Completed state            |
| `--red`          | `#c47a6e`      | Danger / overdue           |
| `--font-serif`   | DM Serif Display | Page titles, todo details  |
| `--font-sans`    | Geist          | Body text, UI labels        |
| `--font-mono`    | DM Mono        | Metadata, counts, tags, timestamps |

No gradients, no glow effects, no large border-radius — intentionally minimal and editorial.

---

## 16. API Layer

All HTTP calls are centralised in `frontend/src/api/todos.js`:

| Function        | HTTP call                    | Used by                     |
|-----------------|------------------------------|-----------------------------|
| `getAllTodos()`  | `GET /api/todos`             | TodoList on mount           |
| `getTodoById(id)` | `GET /api/todos/:id`       | TodoDetail on mount         |
| `createTodo(data)` | `POST /api/todos`         | AddTodoModal on submit      |
| `updateTodo(id, data)` | `PUT /api/todos/:id` | TodoCard toggle, TodoDetail inline edit & toggle |
| `deleteTodo(id)` | `DELETE /api/todos/:id`    | TodoCard delete, TodoDetail delete |

In production, the base URL is set via the `VITE_API_URL` environment variable.

---

## 17. Deployment

### Backend — Render

| Setting          | Value              |
|------------------|--------------------|
| Root Directory   | `backend`          |
| Build Command    | `npm install`      |
| Start Command    | `npm start`        |
| Environment vars | `MONGO_URI`, `PORT`, `FRONTEND_URL` |

### Frontend — Vercel

| Setting          | Value              |
|------------------|--------------------|
| Root Directory   | `frontend`         |
| Framework Preset | Vite               |
| Build Command    | `npm run build`    |
| Output Directory | `dist`             |
| Environment vars | `VITE_API_URL`     |

The two services are connected via environment variables — CORS on the backend only allows requests from the Vercel URL.
