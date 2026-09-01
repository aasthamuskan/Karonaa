import { useState, useEffect, useMemo } from 'react';
import { getAllTodos } from '../api/todos';
import TodoCard from '../components/TodoCard';
import AddTodoModal from '../components/AddTodoModal';

// Skeleton placeholder rows shown while loading
function SkeletonList() {
  return (
    <div className="skeleton-list">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="skeleton-row">
          <div className="skeleton-box sk-check" />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div className="skeleton-box sk-title" style={{ width: `${55 + i * 8}%` }} />
            <div className="skeleton-box sk-meta" />
          </div>
        </div>
      ))}
    </div>
  );
}

// ── TodoList page (/index route) ──────────────────────────────
function TodoList() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState('all');     // 'all' | 'active' | 'completed'
  const [sortBy, setSortBy] = useState('newest');  // 'newest' | 'oldest' | 'dueDate' | 'priority'

  useEffect(() => { fetchTodos(); }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const data = await getAllTodos();
      setTodos(data);
    } catch (err) {
      console.error('Error loading todos:', err);
      setError('Could not reach the server. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  const filteredAndSorted = useMemo(() => {
    let list = [...todos];
    if (filter === 'active')    list = list.filter((t) => !t.completed);
    if (filter === 'completed') list = list.filter((t) => t.completed);

    const priorityOrder = { high: 0, medium: 1, low: 2 };
    list.sort((a, b) => {
      if (sortBy === 'newest')   return new Date(b.createdAt) - new Date(a.createdAt);
      if (sortBy === 'oldest')   return new Date(a.createdAt) - new Date(b.createdAt);
      if (sortBy === 'dueDate')  return new Date(a.dueDate || '9999') - new Date(b.dueDate || '9999');
      if (sortBy === 'priority') return priorityOrder[a.priority] - priorityOrder[b.priority];
      return 0;
    });
    return list;
  }, [todos, filter, sortBy]);

  const totalCount     = todos.length;
  const completedCount = todos.filter((t) => t.completed).length;
  const pendingCount   = totalCount - completedCount;

  const handleToggle = (id, newStatus) => {
    setTodos((prev) => prev.map((t) => (t._id === id ? { ...t, completed: newStatus } : t)));
  };

  const handleDelete = (id) => {
    setTodos((prev) => prev.filter((t) => t._id !== id));
  };

  const handleAdd = (newTodo) => {
    setTodos((prev) => [newTodo, ...prev]);
  };

  // ── Render ──────────────────────────────────────────────────

  return (
    <div className="page-wrapper">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">
            My <em>todos</em>
          </h1>
          <p className="page-subtitle">Click any item to view details.</p>
        </div>
        <button
          id="add-todo-btn"
          className="btn btn-compose"
          onClick={() => setShowModal(true)}
        >
          + New
        </button>
      </div>

      {/* Stats */}
      <div className="stats-bar">
        <div className="stat-chip">
          <span className="count">{totalCount}</span> total
        </div>
        <div className="stat-chip pending">
          <span className="count">{pendingCount}</span> pending
        </div>
        <div className="stat-chip done">
          <span className="count">{completedCount}</span> done
        </div>
      </div>

      {/* Toolbar */}
      <div className="toolbar">
        <div className="filter-group" role="group" aria-label="Filter todos">
          {['all', 'active', 'completed'].map((f) => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <div className="toolbar-spacer" />

        <select
          className="sort-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label="Sort todos"
        >
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="dueDate">Due date</option>
          <option value="priority">Priority</option>
        </select>
      </div>

      {/* Loading skeleton */}
      {loading && (
        <div className="loading">
          <div className="loading-label">Loading</div>
          <SkeletonList />
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="error-msg">
          <div className="error-code">Connection error</div>
          <p>{error}</p>
          <button className="btn btn-secondary btn-sm" onClick={fetchTodos}>
            Retry
          </button>
        </div>
      )}

      {/* Empty state */}
      {!loading && !error && filteredAndSorted.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">
            {filter === 'completed' ? '— No completed todos' :
             filter === 'active'    ? '— All caught up' :
                                      '— Nothing here yet'}
          </div>
          <h3>
            {filter === 'completed' && 'Nothing completed yet'}
            {filter === 'active'    && 'No pending tasks'}
            {filter === 'all'       && 'Start fresh'}
          </h3>
          <p>
            {filter === 'all'
              ? 'Hit "+ New" to add your first todo.'
              : 'Switch the filter above to see other todos.'}
          </p>
        </div>
      )}

      {/* Todo list */}
      {!loading && !error && filteredAndSorted.length > 0 && (
        <div className="todo-list">
          {filteredAndSorted.map((todo) => (
            <TodoCard
              key={todo._id}
              todo={todo}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {/* Add modal */}
      {showModal && (
        <AddTodoModal
          onClose={() => setShowModal(false)}
          onAdd={handleAdd}
        />
      )}
    </div>
  );
}

export default TodoList;
