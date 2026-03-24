import TodoItem from './TodoItem';

const FILTERS = [
  { key: 'all', label: '📋 All' },
  { key: 'pending', label: '⏳ Pending' },
  { key: 'completed', label: '✅ Completed' },
];

export default function TodoList({ todos, filter, onFilterChange, onToggle, onEdit, onDelete, loading }) {
  const filtered = todos.filter(t => {
    if (filter === 'pending') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const counts = {
    all: todos.length,
    pending: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length,
  };

  return (
    <div className="todo-list-section">
      <div className="filter-tabs">
        {FILTERS.map(f => (
          <button
            id={`filter-${f.key}`}
            key={f.key}
            className={`filter-tab ${filter === f.key ? 'active' : ''}`}
            onClick={() => onFilterChange(f.key)}
          >
            {f.label}
            <span className="filter-count">{counts[f.key]}</span>
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="loading-spinner" />
          <p>Loading tasks...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            {filter === 'completed' ? '🎉' : filter === 'pending' ? '🌟' : '📝'}
          </div>
          <p className="empty-text">
            {filter === 'completed'
              ? 'No completed tasks yet'
              : filter === 'pending'
              ? 'No pending tasks — great job!'
              : 'No tasks yet. Add your first task!'}
          </p>
        </div>
      ) : (
        <div className="todo-items">
          {filtered.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={onToggle}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
