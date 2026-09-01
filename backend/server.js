const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const todoRoutes = require('./routes/todos');

const app = express();

// allow the React dev server in dev, and the Vercel URL in production
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}));

// parse incoming JSON request bodies
app.use(express.json());

// all todo endpoints live under /api/todos
app.use('/api/todos', todoRoutes);

// simple health-check so you can confirm the server is alive
app.get('/', (req, res) => {
  res.json({ message: 'Ziptrrip Todo API is running 🚀' });
});

// ──────────────────────────────────────────
// Connect to MongoDB then start listening
// ──────────────────────────────────────────
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`✅ Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1);
  });
