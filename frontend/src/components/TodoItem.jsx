export default function TodoItem({ todo, onToggle, onEdit, onDelete }) {
  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('th-TH', {
      year: 'numeric', month: 'short', day: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  };

  return (
    <div className={`todo-item ${todo.completed ? 'todo-completed' : ''}`}>
      <button
        id={`toggle-${todo.id}`}
        className={`todo-checkbox ${todo.completed ? 'checked' : ''}`}
        onClick={() => onToggle(todo)}
        aria-label={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
      >
        {todo.completed && <span className="checkmark">✓</span>}
      </button>

      <div className="todo-content">
        <h3 className="todo-title">{todo.title}</h3>
        {todo.description && (
          <p className="todo-description">{todo.description}</p>
        )}
        <div className="todo-meta">
          <span className={`todo-badge ${todo.completed ? 'badge-success' : 'badge-pending'}`}>
            {todo.completed ? 'Completed' : 'Pending'}
          </span>
          {todo.createdAt && (
            <span className="todo-date">📅 {formatDate(todo.createdAt)}</span>
          )}
        </div>
      </div>

      <div className="todo-actions">
        <button
          id={`edit-${todo.id}`}
          className="action-btn edit-btn"
          onClick={() => onEdit(todo)}
          aria-label="Edit task"
          title="Edit"
        >
          ✏️
        </button>
        <button
          id={`delete-${todo.id}`}
          className="action-btn delete-btn"
          onClick={() => onDelete(todo.id)}
          aria-label="Delete task"
          title="Delete"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}
