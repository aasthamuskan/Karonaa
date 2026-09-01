import { useNavigate } from 'react-router-dom';
import { updateTodo, deleteTodo } from '../api/todos';

// format a date string nicely, e.g. "Sep 3, 2026"
function formatDate(dateStr) {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

// check if a due date has already passed
function isOverdue(dateStr, completed) {
  if (!dateStr || completed) return false;
  return new Date(dateStr) < new Date();
}

function TodoCard({ todo, onToggle, onDelete }) {
  const navigate = useNavigate();

  // toggle completion - stop propagation so the card click (navigate) doesn't fire
  const handleToggle = async (e) => {
    e.stopPropagation();
    try {
      await updateTodo(todo._id, { completed: !todo.completed });
      onToggle(todo._id, !todo.completed);
    } catch (err) {
      console.error('Failed to toggle todo:', err);
    }
  };

  // delete - same deal, stop the click from bubbling
  const handleDelete = async (e) => {
    e.stopPropagation();
    if (!window.confirm('Delete this todo?')) return;
    try {
      await deleteTodo(todo._id);
      onDelete(todo._id);
    } catch (err) {
      console.error('Failed to delete todo:', err);
    }
  };

  const overdue = isOverdue(todo.dueDate, todo.completed);

  return (
    <div
      className={`todo-card ${todo.completed ? 'completed' : ''}`}
      onClick={() => navigate(`/todo?id=${todo._id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && navigate(`/todo?id=${todo._id}`)}
    >
      {/* circle checkbox */}
      <button
        className={`todo-check ${todo.completed ? 'checked' : ''}`}
        onClick={handleToggle}
        title={todo.completed ? 'Mark as pending' : 'Mark as done'}
        aria-label="Toggle completion"
      >
        {todo.completed && <span className="check-icon">✓</span>}
      </button>

      {/* main content */}
      <div className="todo-content">
        <div className="todo-title">{todo.title}</div>
        {todo.description && (
          <div className="todo-desc">{todo.description}</div>
        )}
        <div className="todo-meta">
          <span className={`priority-badge ${todo.priority}`}>{todo.priority}</span>
          {todo.dueDate && (
            <span className={`due-date ${overdue ? 'overdue' : ''}`}>
              {overdue ? '⚠ ' : '📅 '}
              {overdue ? 'Overdue · ' : ''}
              {formatDate(todo.dueDate)}
            </span>
          )}
          {todo.tags && todo.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="tag">#{tag}</span>
          ))}
        </div>
      </div>

      {/* delete button - only visible on hover via CSS */}
      <div className="todo-actions">
        <button
          className="btn btn-ghost btn-sm"
          onClick={handleDelete}
          title="Delete todo"
          aria-label="Delete todo"
        >
          🗑
        </button>
      </div>
    </div>
  );
}

export default TodoCard;
