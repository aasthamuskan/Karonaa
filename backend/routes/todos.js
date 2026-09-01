const express = require('express');
const router = express.Router();
const Todo = require('../models/Todo');

// ──────────────────────────────────────────
// GET /api/todos
// Returns all todos, newest first
// Supports filtering by ?completed=true/false
// ──────────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const filter = {};

    // if the caller passes ?completed=true we filter by that
    if (req.query.completed !== undefined) {
      filter.completed = req.query.completed === 'true';
    }

    // optionally filter by priority  ?priority=high
    if (req.query.priority) {
      filter.priority = req.query.priority;
    }

    const todos = await Todo.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, data: todos });
  } catch (err) {
    console.error('Error fetching todos:', err.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// ──────────────────────────────────────────
// GET /api/todos/:id
// Returns a single todo by its ID
// ──────────────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({ success: false, message: 'Todo not found' });
    }

    res.json({ success: true, data: todo });
  } catch (err) {
    console.error('Error fetching todo:', err.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// ──────────────────────────────────────────
// POST /api/todos
// Creates a new todo
// Body: { title, description, priority, dueDate, tags }
// ──────────────────────────────────────────
router.post('/', async (req, res) => {
  try {
    const { title, description, priority, dueDate, tags } = req.body;

    // title is the only required field
    if (!title || title.trim() === '') {
      return res.status(400).json({ success: false, message: 'Title is required' });
    }

    const todo = await Todo.create({ title, description, priority, dueDate, tags });
    res.status(201).json({ success: true, data: todo });
  } catch (err) {
    console.error('Error creating todo:', err.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// ──────────────────────────────────────────
// PUT /api/todos/:id
// Updates a todo - can update any field
// ──────────────────────────────────────────
router.put('/:id', async (req, res) => {
  try {
    const updates = req.body;

    // run validators on the updated data too
    const todo = await Todo.findByIdAndUpdate(req.params.id, updates, {
      new: true,       // return the updated doc instead of the old one
      runValidators: true,
    });

    if (!todo) {
      return res.status(404).json({ success: false, message: 'Todo not found' });
    }

    res.json({ success: true, data: todo });
  } catch (err) {
    console.error('Error updating todo:', err.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// ──────────────────────────────────────────
// DELETE /api/todos/:id
// Permanently removes a todo
// ──────────────────────────────────────────
router.delete('/:id', async (req, res) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);

    if (!todo) {
      return res.status(404).json({ success: false, message: 'Todo not found' });
    }

    res.json({ success: true, message: 'Todo deleted successfully' });
  } catch (err) {
    console.error('Error deleting todo:', err.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
