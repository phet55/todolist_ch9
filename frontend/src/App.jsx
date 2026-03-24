import { useState, useEffect, useCallback } from 'react';
import { todoApi } from './services/todoApi';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [editTodo, setEditTodo] = useState(null);
  const [notification, setNotification] = useState(null);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const loadTodos = useCallback(async () => {
    try {
      setLoading(true);
      const data = await todoApi.getAll();
      setTodos(data);
    } catch (err) {
      showNotification('Failed to load tasks', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTodos();
  }, [loadTodos]);

  const handleAdd = async (todoData) => {
    const newTodo = await todoApi.create(todoData);
    setTodos(prev => [newTodo, ...prev]);
    showNotification('Task added successfully! ✨');
  };

  const handleUpdate = async (id, todoData) => {
    const updated = await todoApi.update(id, todoData);
    setTodos(prev => prev.map(t => t.id === id ? updated : t));
    showNotification('Task updated successfully! ✏️');
  };

  const handleToggle = async (todo) => {
    const updated = await todoApi.toggleComplete(todo);
    setTodos(prev => prev.map(t => t.id === todo.id ? updated : t));
    showNotification(updated.completed ? 'Task completed! 🎉' : 'Task marked as pending');
  };

  const handleDelete = async (id) => {
    await todoApi.delete(id);
    setTodos(prev => prev.filter(t => t.id !== id));
    showNotification('Task deleted', 'info');
  };

  const handleEdit = (todo) => {
    setEditTodo(todo);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditTodo(null);
  };

  const completedCount = todos.filter(t => t.completed).length;
  const totalCount = todos.length;
  const progress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="app">
      {/* Background decoration */}
      <div className="bg-decoration">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
      </div>

      {/* Notification Toast */}
      {notification && (
        <div className={`notification notification-${notification.type}`}>
          {notification.message}
        </div>
      )}

      <div className="container">
        {/* Header */}
        <header className="app-header">
          <div className="header-content">
            <div className="header-icon">📋</div>
            <div>
              <h1 className="app-title">My Todo List</h1>
              <p className="app-subtitle">Stay organized, stay productive</p>
            </div>
          </div>
          {totalCount > 0 && (
            <div className="progress-section">
              <div className="progress-info">
                <span>{completedCount} of {totalCount} tasks completed</span>
                <span className="progress-percent">{progress}%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${progress}%` }} />
              </div>
            </div>
          )}
        </header>

        {/* Main Content */}
        <main className="main-content">
          <div className="form-section">
            <TodoForm
              onAdd={handleAdd}
              editTodo={editTodo}
              onUpdate={handleUpdate}
              onCancelEdit={handleCancelEdit}
            />
          </div>

          <TodoList
            todos={todos}
            filter={filter}
            onFilterChange={setFilter}
            onToggle={handleToggle}
            onEdit={handleEdit}
            onDelete={handleDelete}
            loading={loading}
          />
        </main>

        <footer className="app-footer">
          <p>Todo List App &copy; {new Date().getFullYear()}</p>
        </footer>
      </div>
    </div>
  );
}
