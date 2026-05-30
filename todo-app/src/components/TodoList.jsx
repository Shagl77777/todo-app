import { useState, useEffect, useCallback } from 'react';
import TodoItem from './TodoItem';

const FILTER_ALL = 'all';
const FILTER_ACTIVE = 'active';
const FILTER_COMPLETED = 'completed';

function TodoList() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });
  const [newTask, setNewTask] = useState('');
  const [filter, setFilter] = useState(FILTER_ALL);

  // Сохранение в localStorage
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = useCallback((e) => {
    e.preventDefault();
    if (!newTask.trim()) return;

    setTasks(prev => [...prev, {
      id: crypto.randomUUID(),
      text: newTask.trim(),
      completed: false
    }]);
    setNewTask('');
  }, [newTask]);

  const toggleTask = useCallback((id) => {
    setTasks(prev => prev.map(t => 
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  }, []);

  const editTask = useCallback((id, newText) => {
    setTasks(prev => prev.map(t => 
      t.id === id ? { ...t, text: newText } : t
    ));
  }, []);

  const clearCompleted = useCallback(() => {
    setTasks(prev => prev.filter(t => !t.completed));
  }, []);

  const filteredTasks = tasks.filter(t => {
    if (filter === FILTER_ACTIVE) return !t.completed;
    if (filter === FILTER_COMPLETED) return t.completed;
    return true;
  });

  const activeCount = tasks.filter(t => !t.completed).length;
  const completedCount = tasks.length - activeCount;

  return (
    <div className="todo-app">
      <h1>📝 Todo List</h1>
      
      <form onSubmit={addTask} className="todo-form">
        <input
          type="text"
          placeholder="Что нужно сделать?"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button type="submit">Добавить</button>
      </form>

      <div className="filters">
        {[
          { key: FILTER_ALL, label: 'Все' },
          { key: FILTER_ACTIVE, label: 'Активные' },
          { key: FILTER_COMPLETED, label: 'Выполненные' }
        ].map(({ key, label }) => (
          <button
            key={key}
            className={filter === key ? 'active' : ''}
            onClick={() => setFilter(key)}
          >
            {label}
          </button>
        ))}
      </div>

      <ul className="todo-list">
        {filteredTasks.map(task => (
          <TodoItem
            key={task.id}
            task={task}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onEdit={editTask}
          />
        ))}
      </ul>

      {tasks.length > 0 && (
        <div className="footer">
          <span>{activeCount} осталось</span>
          {completedCount > 0 && (
            <button onClick={clearCompleted}>
              Очистить выполненные ({completedCount})
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default TodoList;