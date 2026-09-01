import { useNavigate } from 'react-router-dom';
import { updateTodo, deleteTodo } from '../api/todos';

function formatDate(dateStr) {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function isOverdue(dateStr, completed) {
  if (!dateStr || completed) return false;
  return new Date(dateStr) < new Date();
}

function TodoCard({ todo, onToggle, onDelete }) {
  const navigate = useNavigate();

  const handleToggle = async (e) => {
    e.stopPropagation();
    try {
      await updateTodo(todo._id, { completed: !todo.completed });
      onToggle(todo._id, !todo.completed);
    } catch (err) {
      console.error('Failed to toggle todo:', err);
    }
  };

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
      aria-label={`Todo: ${todo.title}`}
    >
      {/* Square checkbox — not a circle */}
      <button
        className={`todo-check ${todo.completed ? 'checked' : ''}`}
        onClick={handleToggle}
        title={todo.completed ? 'Mark as pending' : 'Mark as done'}
        aria-label={todo.completed ? 'Mark as pending' : 'Mark as done'}
      >
        {todo.completed && <span className="check-icon">✓</span>}
      </button>

      {/* Content */}
      <div className="todo-content">
        <div className="todo-title">{todo.title}</div>
        {todo.description && (
          <div className="todo-desc">{todo.description}</div>
        )}
        <div className="todo-meta">
          <span className={`priority-badge ${todo.priority}`}>{todo.priority}</span>
          {todo.dueDate && (
            <span className={`due-date ${overdue ? 'overdue' : ''}`}>
              {overdue ? '! ' : ''}{formatDate(todo.dueDate)}
            </span>
          )}
          {todo.tags && todo.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>
      </div>

      {/* Delete — only on hover */}
      <div className="todo-actions">
        <button
          className="btn btn-ghost btn-sm"
          onClick={handleDelete}
          title="Delete"
          aria-label="Delete todo"
        >
          ×
        </button>
      </div>
    </div>
  );
}

export default TodoCard;
