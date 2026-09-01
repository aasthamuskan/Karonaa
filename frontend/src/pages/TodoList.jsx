import { useState, useEffect, useMemo } from 'react';
import { getAllTodos } from '../api/todos';
import TodoCard from '../components/TodoCard';
import AddTodoModal from '../components/AddTodoModal';

// ── TodoList page (/index route) ──────────────────────────────
// Shows all todos with filter and sort controls
// ─────────────────────────────────────────────────────────────
function TodoList() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState('all'); // 'all' | 'active' | 'completed'
  const [sortBy, setSortBy] = useState('newest'); // 'newest' | 'oldest' | 'dueDate' | 'priority'

  // fetch all todos on mount
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const data = await getAllTodos();
      setTodos(data);
    } catch (err) {
      console.error('Error loading todos:', err);
      setError('Could not load todos. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  // ── Derived state ─────────────────────────────────────────

  // filter first, then sort - both are done client-side since the list is small
  const filteredAndSorted = useMemo(() => {
    let list = [...todos];

    // apply filter
    if (filter === 'active')    list = list.filter((t) => !t.completed);
    if (filter === 'completed') list = list.filter((t) => t.completed);

    // apply sort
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

  // ── Event handlers ────────────────────────────────────────

  // called when a card's toggle button is clicked
  const handleToggle = (id, newStatus) => {
    setTodos((prev) =>
      prev.map((t) => (t._id === id ? { ...t, completed: newStatus } : t))
    );
  };

  // called when a card's delete button is clicked
  const handleDelete = (id) => {
    setTodos((prev) => prev.filter((t) => t._id !== id));
  };

  // called after the modal successfully creates a new todo
  const handleAdd = (newTodo) => {
    setTodos((prev) => [newTodo, ...prev]);
  };

  // ── Render ────────────────────────────────────────────────

  if (loading) {
    return (
      <div className="page-wrapper">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading your todos…</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-wrapper">
        <div className="error-msg">
          <p style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>⚠️</p>
          <p>{error}</p>
          <button className="btn btn-secondary" style={{ marginTop: '1rem' }} onClick={fetchTodos}>
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      {/* page heading */}
      <div className="page-header">
        <h1 className="page-title">
          My <span>Todos</span>
        </h1>
        <p className="page-subtitle">Click any todo to see its full details.</p>
      </div>

      {/* quick stats */}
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

      {/* filter + sort toolbar */}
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

        <select
          className="sort-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label="Sort todos"
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="dueDate">Due date</option>
          <option value="priority">Priority</option>
        </select>

        <div className="toolbar-spacer" />

        <button
          id="add-todo-btn"
          className="btn btn-primary"
          onClick={() => setShowModal(true)}
        >
          + Add Todo
        </button>
      </div>

      {/* todo list or empty state */}
      {filteredAndSorted.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            {filter === 'completed' ? '🎉' : filter === 'active' ? '🌟' : '📭'}
          </div>
          <h3>
            {filter === 'completed' && 'No completed todos yet'}
            {filter === 'active'    && 'No pending todos!'}
            {filter === 'all'       && 'No todos yet'}
          </h3>
          <p>
            {filter === 'all'
              ? 'Hit "Add Todo" to get started.'
              : 'Switch the filter to see other todos.'}
          </p>
        </div>
      ) : (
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

      {/* add todo modal */}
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
