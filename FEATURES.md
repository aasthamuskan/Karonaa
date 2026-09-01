# Features & Functionalities

This document describes every feature of the Ziptrrip Todo App.

---

## Page 1 — Todo List (`/`)

### Create a Todo
- Click **"+ Add Todo"** button in the top-right of the toolbar.
- A modal opens with the following fields:
  - **Title** *(required)* — short label for the task
  - **Description** *(optional)* — extra details or notes
  - **Priority** — `Low`, `Medium`, or `High` (defaults to Medium)
  - **Due Date** *(optional)* — date picker for deadline
  - **Tags** *(optional)* — comma-separated labels, e.g. `work, urgent`
- Click **"+ Add Todo"** in the modal to save.

### View All Todos
- All todos are displayed as cards in a list, newest first by default.
- Each card shows:
  - Title (strikethrough if completed)
  - Description preview (truncated)
  - Priority badge (color-coded: green/yellow/red)
  - Due date (turns red with ⚠ if overdue)
  - Tags

### Mark Complete / Incomplete
- Click the **circle checkbox** on the left of any card to toggle its completion status.
- Completed todos are dimmed and the title gets a strikethrough.

### Delete a Todo
- Hover over any card to reveal the 🗑 **delete button** on the right.
- Click it and confirm the prompt to permanently delete the todo.

### Filter Todos
- Three filter buttons in the toolbar: **All**, **Active**, **Completed**.
- Filters are applied instantly, client-side.

### Sort Todos
- Dropdown with four sort options:
  - **Newest first** — by `createdAt` descending (default)
  - **Oldest first** — by `createdAt` ascending
  - **Due date** — soonest due date first
  - **Priority** — High → Medium → Low

### Stats Bar
- Shows three chips at the top: **total**, **pending**, and **done** counts.
- Updates in real-time as you create/toggle/delete todos.

### Click to Open Detail
- Clicking anywhere on a todo card (except the checkbox or delete button) navigates to the detail page for that todo.

---

## Page 2 — Todo Detail (`/todo?id=<todoId>`)

### URL Parameter
- The page reads the `id` query parameter from the URL.
- Direct URL access works: `/todo?id=<mongoId>`

### Display Fields
- **Title**
- **Description**
- **Status** (Completed / Pending)
- **Priority** (badge)
- **Due Date** (highlighted red if overdue)
- **Tags**
- **Created At** (full date + time)
- **Last Updated** (full date + time)
- **Todo ID** (the MongoDB `_id`)

### Inline Title Editing
- Click the ✏️ pencil icon next to the title.
- An input field appears with the current title pre-filled.
- Press **Enter** or click **Save** to update.
- Press **Escape** or click **✕** to cancel.

### Inline Description Editing
- Click the ✏️ pencil icon next to the description.
- A textarea appears with the current description pre-filled.
- Click **Save** to update, **Cancel** to discard changes.

### Toggle Completion
- Click the **"✓ Mark as Done"** button to complete the todo.
- Click **"↩ Mark as Pending"** to revert it.

### Delete
- Click the **🗑 Delete** button.
- Confirm the prompt — the todo is deleted and the app redirects to the list page.

### Toast Notifications
- After any action (save title, save description, toggle status), a small notification appears in the bottom-right corner confirming success or failure.
- Auto-disappears after 2.5 seconds.

### Back Navigation
- "← Back to all todos" link at the top returns to the list page.

---

## API Features (Backend)

| Feature                      | Details                                              |
|------------------------------|------------------------------------------------------|
| CRUD operations              | Create, Read, Update, Delete via REST API            |
| Input validation             | Title is required; Mongoose validates enum fields    |
| Query filtering              | `?completed=true/false` and `?priority=high/medium/low` |
| Timestamps                   | `createdAt` and `updatedAt` auto-managed by Mongoose |
| Error handling               | All routes catch errors and return JSON error messages |
| CORS                         | Configured to allow the React dev server             |

---

## Data Model

```js
{
  _id:         ObjectId,          // MongoDB auto-generated
  title:       String,            // required
  description: String,            // optional
  completed:   Boolean,           // default: false
  priority:    'low'|'medium'|'high', // default: 'medium'
  dueDate:     Date | null,       // optional
  tags:        [String],          // default: []
  createdAt:   Date,              // auto by Mongoose
  updatedAt:   Date               // auto by Mongoose
}
```
