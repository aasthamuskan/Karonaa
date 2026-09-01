import axios from 'axios';

// base URL - the Vite proxy handles /api -> localhost:5000 in dev
const BASE = '/api/todos';

// fetch all todos - optional filters: { completed, priority }
export const getAllTodos = (params = {}) =>
  axios.get(BASE, { params }).then((r) => r.data.data);

// fetch a single todo by ID
export const getTodoById = (id) =>
  axios.get(`${BASE}/${id}`).then((r) => r.data.data);

// create a new todo
export const createTodo = (data) =>
  axios.post(BASE, data).then((r) => r.data.data);

// update any fields on a todo
export const updateTodo = (id, data) =>
  axios.put(`${BASE}/${id}`, data).then((r) => r.data.data);

// delete a todo permanently
export const deleteTodo = (id) =>
  axios.delete(`${BASE}/${id}`).then((r) => r.data);
