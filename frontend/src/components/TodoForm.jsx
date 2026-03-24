import { useState } from 'react';

export default function TodoForm({ onAdd, editTodo, onUpdate, onCancelEdit }) {
  const [title, setTitle] = useState(editTodo ? editTodo.title : '');
  const [description, setDescription] = useState(editTodo ? editTodo.description || '' : '');
  const [loading, setLoading] = useState(false);

  // Sync with editTodo changes
  if (editTodo && editTodo.title !== title && !loading) {
    setTitle(editTodo.title);
    setDescription(editTodo.description || '');
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setLoading(true);
    try {
      if (editTodo) {
        await onUpdate(editTodo.id, { title: title.trim(), description: description.trim(), completed: editTodo.completed });
        onCancelEdit();
      } else {
        await onAdd({ title: title.trim(), description: description.trim(), completed: false });
        setTitle('');
        setDescription('');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="form-header">
        <span className="form-icon">{editTodo ? '✏️' : '✨'}</span>
        <h2>{editTodo ? 'Edit Task' : 'Add New Task'}</h2>
      </div>
      <div className="form-group">
        <input
          id="todo-title"
          type="text"
          className="form-input"
          placeholder="Task title..."
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
        />
      </div>
      <div className="form-group">
        <textarea
          id="todo-description"
          className="form-input form-textarea"
          placeholder="Description (optional)..."
          value={description}
          onChange={e => setDescription(e.target.value)}
          rows={3}
        />
      </div>
      <div className="form-actions">
        {editTodo && (
          <button type="button" className="btn btn-secondary" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
        <button type="submit" className="btn btn-primary" disabled={loading || !title.trim()}>
          {loading ? <span className="spinner" /> : (editTodo ? 'Update Task' : 'Add Task')}
        </button>
      </div>
    </form>
  );
}
