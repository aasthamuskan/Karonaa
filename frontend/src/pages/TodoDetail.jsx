import { useState, useEffect } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import { getTodoById, updateTodo, deleteTodo } from '../api/todos';

function formatDateTime(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

function formatDueDate(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'long', day: 'numeric', year: 'numeric',
  });
}

// ── TodoDetail page (/todo?id=<id>) ──────────────────────────
function TodoDetail() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const todoId = searchParams.get('id');

  const [todo, setTodo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [editingTitle, setEditingTitle] = useState(false);
  const [editingDesc,  setEditingDesc]  = useState(false);
  const [titleValue, setTitleValue] = useState('');
  const [descValue,  setDescValue]  = useState('');

  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!todoId) { setError('No todo ID in URL.'); setLoading(false); return; }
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

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2500);
  };

  const handleToggleComplete = async () => {
    try {
      const updated = await updateTodo(todo._id, { completed: !todo.completed });
      setTodo(updated);
      showToast(updated.completed ? 'Marked as done' : 'Marked as pending');
    } catch {
      showToast('Update failed', 'error');
    }
  };

  const handleSaveTitle = async () => {
    if (!titleValue.trim()) return;
    try {
      const updated = await updateTodo(todo._id, { title: titleValue.trim() });
      setTodo(updated);
      setEditingTitle(false);
      showToast('Title updated');
    } catch {
      showToast('Update failed', 'error');
    }
  };

  const handleSaveDesc = async () => {
    try {
      const updated = await updateTodo(todo._id, { description: descValue });
      setTodo(updated);
      setEditingDesc(false);
      showToast('Notes updated');
    } catch {
      showToast('Update failed', 'error');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Permanently delete this todo?')) return;
    try {
      await deleteTodo(todo._id);
      navigate('/');
    } catch {
      showToast('Delete failed', 'error');
    }
  };

  // ── Loading ────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="page-wrapper">
        <div className="loading">
          <div className="loading-label">Loading</div>
          <div className="skeleton-list">
            {[1, 2].map((i) => (
              <div key={i} className="skeleton-row">
                <div className="skeleton-box sk-check" />
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <div className="skeleton-box sk-title" style={{ width: `${50 + i * 15}%` }} />
                  <div className="skeleton-box sk-meta" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ── Error ──────────────────────────────────────────────────
  if (error || !todo) {
    return (
      <div className="page-wrapper">
        <Link to="/" className="detail-back">← All todos</Link>
        <div className="error-msg">
          <div className="error-code">Not found</div>
          <p>{error || 'This todo does not exist.'}</p>
          <Link to="/" className="btn btn-secondary btn-sm">Go back</Link>
        </div>
      </div>
    );
  }

  const overdueCheck = todo.dueDate && !todo.completed && new Date(todo.dueDate) < new Date();

  return (
    <div className="page-wrapper">
      {/* Back link */}
      <Link to="/" className="detail-back">← All todos</Link>

      {/* Status indicator */}
      <div className="detail-status-row">
        <span className={`status-dot ${todo.completed ? 'done' : ''}`} />
        <span className="status-label">
          {todo.completed ? 'Completed' : overdueCheck ? 'Overdue' : 'Pending'}
        </span>
        {overdueCheck && (
          <span className="status-label" style={{ color: 'var(--red)', marginLeft: 4 }}>
            — past due
          </span>
        )}
      </div>

      <div className="detail-card">
        {/* Title — click pencil to edit inline */}
        <div className="detail-title-row">
          {editingTitle ? (
            <div className="editable-field">
              <input
                className="inline-input"
                value={titleValue}
                onChange={(e) => setTitleValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter')  handleSaveTitle();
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
                ✎
              </button>
            </>
          )}
        </div>

        {/* Description */}
        <div className="detail-desc-row">
          {editingDesc ? (
            <div>
              <textarea
                className="inline-textarea"
                value={descValue}
                onChange={(e) => setDescValue(e.target.value)}
                rows={4}
                autoFocus
              />
              <div style={{ display: 'flex', gap: 'var(--s2)', marginTop: 'var(--s2)' }}>
                <button className="btn btn-primary btn-sm" onClick={handleSaveDesc}>Save</button>
                <button className="btn btn-secondary btn-sm" onClick={() => setEditingDesc(false)}>Cancel</button>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', gap: 'var(--s3)', alignItems: 'flex-start' }}>
              <p className="detail-desc" style={{ flex: 1 }}>
                {todo.description || (
                  <em style={{ color: 'var(--ink-3)', fontStyle: 'normal' }}>No notes.</em>
                )}
              </p>
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => setEditingDesc(true)}
                title="Edit notes"
                aria-label="Edit notes"
              >
                ✎
              </button>
            </div>
          )}
        </div>

        {/* Metadata — ruled two-column table */}
        <div className="detail-meta-grid">
          <div className="meta-item">
            <label>Priority</label>
            <span className={`priority-badge ${todo.priority} meta-value`}>{todo.priority}</span>
          </div>

          <div className="meta-item">
            <label>Due date</label>
            <span className="meta-value" style={{ color: overdueCheck ? 'var(--red)' : undefined }}>
              {formatDueDate(todo.dueDate)}
            </span>
          </div>

          <div className="meta-item">
            <label>Tags</label>
            <div style={{ display: 'flex', gap: 'var(--s2)', flexWrap: 'wrap', marginTop: 2 }}>
              {todo.tags && todo.tags.length > 0
                ? todo.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)
                : <span className="meta-value" style={{ color: 'var(--ink-3)' }}>—</span>
              }
            </div>
          </div>

          <div className="meta-item">
            <label>Created</label>
            <span className="meta-value">{formatDateTime(todo.createdAt)}</span>
          </div>

          <div className="meta-item">
            <label>Last updated</label>
            <span className="meta-value">{formatDateTime(todo.updatedAt)}</span>
          </div>

          <div className="meta-item">
            <label>ID</label>
            <span className="meta-value" style={{ fontSize: '0.7rem', color: 'var(--ink-3)', wordBreak: 'break-all', fontFamily: 'var(--font-mono)' }}>
              {todo._id}
            </span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="detail-actions">
        <button
          id="toggle-complete-btn"
          className={`btn ${todo.completed ? 'btn-secondary' : 'btn-primary'}`}
          onClick={handleToggleComplete}
        >
          {todo.completed ? '↩ Mark as pending' : '✓ Mark as done'}
        </button>

        <button
          id="delete-todo-btn"
          className="btn btn-danger"
          onClick={handleDelete}
        >
          Delete
        </button>
      </div>

      {/* Toast */}
      {toast && (
        <div className={`toast ${toast.type}`} role="status" aria-live="polite">
          {toast.msg}
        </div>
      )}
    </div>
  );
}

export default TodoDetail;
