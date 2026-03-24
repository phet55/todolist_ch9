// API Service for Todo List
const API_BASE = '/api/todos';

export const todoApi = {
  // Get all todos
  getAll: async () => {
    const res = await fetch(API_BASE);
    if (!res.ok) throw new Error('Failed to fetch todos');
    return res.json();
  },

  // Get todos by completion status
  getByStatus: async (completed) => {
    const res = await fetch(`${API_BASE}/status/${completed}`);
    if (!res.ok) throw new Error('Failed to fetch todos by status');
    return res.json();
  },

  // Get todo by ID
  getById: async (id) => {
    const res = await fetch(`${API_BASE}/${id}`);
    if (!res.ok) throw new Error('Failed to fetch todo');
    return res.json();
  },

  // Create new todo
  create: async (todoData) => {
    const res = await fetch(API_BASE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(todoData),
    });
    if (!res.ok) throw new Error('Failed to create todo');
    return res.json();
  },

  // Update todo
  update: async (id, todoData) => {
    const res = await fetch(`${API_BASE}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(todoData),
    });
    if (!res.ok) throw new Error('Failed to update todo');
    return res.json();
  },

  // Delete todo
  delete: async (id) => {
    const res = await fetch(`${API_BASE}/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete todo');
  },

  // Toggle completion
  toggleComplete: async (todo) => {
    return todoApi.update(todo.id, {
      title: todo.title,
      description: todo.description,
      completed: !todo.completed,
    });
  },
};
