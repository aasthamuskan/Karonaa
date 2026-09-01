import { useState, useEffect } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import { getTodoById, updateTodo, deleteTodo } from '../api/todos';

// helper - turns a JS Date into a readable string
function formatDate(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function formatDueDate(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

// ── TodoDetail page (/todo?id=<id>) ───────────────────────────
// Displays the full details of a single todo.
// The todo ID comes in via query parameter ?id=...
// ─────────────────────────────────────────────────────────────
function TodoDetail() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const todoId = searchParams.get('id');

  const [todo, setTodo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // inline edit state
  const [editingTitle, setEditingTitle] = useState(false);
  const [editingDesc, setEditingDesc] = useState(false);
  const [titleValue, setTitleValue] = useState('');
  const [descValue, setDescValue] = useState('');

  // toast notification state
  const [toast, setToast] = useState(null);

  // fetch the todo when the page loads (or when the id changes)
  useEffect(() => {
    if (!todoId) {
      setError('No todo ID provided in the URL.');
      setLoading(false);
      return;
    }
    fetchTodo();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [todoId]);

  const fetchTodo = async () => {
    try {
      setLoading(true);
      const data = await getTodoById(todoId);
      setTodo(data);
      setTitleValue(data.title);
      setDescValue(data.description || '');
    } catch (err) {
      console.error('Error loading todo:', err);
      setError('Todo not found or could not be loaded.');
    } finally {
      setLoading(false);
    }
  };

  // show a small toast message for 2.5 seconds
  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2500);
  };

  // toggle completion
  const handleToggleComplete = async () => {
    try {
      const updated = await updateTodo(todo._id, { completed: !todo.completed });
      setTodo(updated);
      showToast(updated.completed ? 'Marked as done ✓' : 'Marked as pending');
    } catch (err) {
      showToast('Update failed', 'error');
    }
  };

  // save inline title edit
  const handleSaveTitle = async () => {
    if (!titleValue.trim()) return;
    try {
      const updated = await updateTodo(todo._id, { title: titleValue.trim() });
      setTodo(updated);
      setEditingTitle(false);
      showToast('Title updated');
    } catch (err) {
      showToast('Update failed', 'error');
    }
  };

  // save inline description edit
  const handleSaveDesc = async () => {
    try {
      const updated = await updateTodo(todo._id, { description: descValue });
      setTodo(updated);
      setEditingDesc(false);
      showToast('Description updated');
    } catch (err) {
      showToast('Update failed', 'error');
    }
  };

  // delete and go back to list
  const handleDelete = async () => {
    if (!window.confirm('Permanently delete this todo?')) return;
    try {
      await deleteTodo(todo._id);
      navigate('/');
    } catch (err) {
      showToast('Delete failed', 'error');
    }
  };

  // ── Render states ─────────────────────────────────────────

  if (loading) {
    return (
      <div className="page-wrapper">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading todo…</p>
        </div>
      </div>
    );
  }

  if (error || !todo) {
    return (
      <div className="page-wrapper">
        <Link to="/" className="detail-back">← Back to todos</Link>
        <div className="error-msg">
          <p style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🔍</p>
          <p>{error || 'Todo not found.'}</p>
        </div>
      </div>
    );
  }

  const overdueCheck = todo.dueDate && !todo.completed && new Date(todo.dueDate) < new Date();

  return (
    <div className="page-wrapper">
      {/* breadcrumb back link */}
      <Link to="/" className="detail-back">← Back to all todos</Link>

      {/* main detail card */}
      <div className="detail-card">
        {/* title row - click the pencil icon to edit inline */}
        <div className="detail-title-row">
          {editingTitle ? (
            <div className="editable-field">
              <input
                className="inline-input"
                value={titleValue}
                onChange={(e) => setTitleValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSaveTitle();
                  if (e.key === 'Escape') setEditingTitle(false);
                }}
                autoFocus
                maxLength={120}
              />
              <button className="btn btn-primary btn-sm" onClick={handleSaveTitle}>Save</button>
              <button className="btn btn-secondary btn-sm" onClick={() => setEditingTitle(false)}>✕</button>
            </div>
          ) : (
            <>
              <h1 className={`detail-title ${todo.completed ? 'completed' : ''}`}>
                {todo.title}
              </h1>
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => setEditingTitle(true)}
                title="Edit title"
                aria-label="Edit title"
              >
                ✏️
              </button>
            </>
          )}
        </div>

        {/* description - click pencil to edit */}
        {editingDesc ? (
          <div style={{ marginBottom: '1.5rem' }}>
            <textarea
              className="inline-textarea"
              value={descValue}
              onChange={(e) => setDescValue(e.target.value)}
              rows={4}
              autoFocus
            />
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
              <button className="btn btn-primary btn-sm" onClick={handleSaveDesc}>Save</button>
              <button className="btn btn-secondary btn-sm" onClick={() => setEditingDesc(false)}>Cancel</button>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
            <p className="detail-desc" style={{ flex: 1 }}>
              {todo.description || <em style={{ color: 'var(--text-muted)' }}>No description.</em>}
            </p>
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => setEditingDesc(true)}
              title="Edit description"
              aria-label="Edit description"
            >
              ✏️
            </button>
          </div>
        )}

        {/* metadata grid */}
        <div className="detail-meta-grid">
          <div className="meta-item">
            <label>Status</label>
            <span className="meta-value">
              {todo.completed ? '✅ Completed' : '🕐 Pending'}
            </span>
          </div>

          <div className="meta-item">
            <label>Priority</label>
            <span className={`priority-badge ${todo.priority}`} style={{ display: 'inline-block' }}>
              {todo.priority}
            </span>
          </div>

          <div className="meta-item">
            <label>Due Date</label>
            <span className={`meta-value ${overdueCheck ? '' : ''}`} style={{ color: overdueCheck ? 'var(--danger)' : 'inherit' }}>
              {overdueCheck ? '⚠ Overdue · ' : ''}
              {formatDueDate(todo.dueDate)}
            </span>
          </div>

          <div className="meta-item">
            <label>Tags</label>
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginTop: '0.1rem' }}>
              {todo.tags && todo.tags.length > 0
                ? todo.tags.map((tag) => <span key={tag} className="tag">#{tag}</span>)
                : <span className="meta-value">—</span>
              }
            </div>
          </div>

          <div className="meta-item">
            <label>Created At</label>
            <span className="meta-value">{formatDate(todo.createdAt)}</span>
          </div>

          <div className="meta-item">
            <label>Last Updated</label>
            <span className="meta-value">{formatDate(todo.updatedAt)}</span>
          </div>

          <div className="meta-item">
            <label>Todo ID</label>
            <span className="meta-value" style={{ fontSize: '0.75rem', color: 'var(--text-muted)', wordBreak: 'break-all' }}>
              {todo._id}
            </span>
          </div>
        </div>
      </div>

      {/* action buttons */}
      <div className="detail-actions">
        <button
          id="toggle-complete-btn"
          className={`btn ${todo.completed ? 'btn-secondary' : 'btn-primary'}`}
          onClick={handleToggleComplete}
        >
          {todo.completed ? '↩ Mark as Pending' : '✓ Mark as Done'}
        </button>

        <button
          id="delete-todo-btn"
          className="btn btn-danger"
          onClick={handleDelete}
        >
          🗑 Delete
        </button>
      </div>

      {/* toast */}
      {toast && (
        <div className={`toast ${toast.type}`}>
          {toast.msg}
        </div>
      )}
    </div>
  );
}

export default TodoDetail;
