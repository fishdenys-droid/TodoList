import type { Todo } from '../types/todo'

interface TodoItemProps {
  todo: Todo
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

export function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <li className={`todo-item${todo.completed ? ' is-completed' : ''}`}>
      <label className="todo-label">
        <input
          className="todo-checkbox"
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          aria-label={`${todo.completed ? 'Вернуть в активные' : 'Отметить выполненной'}: ${todo.title}`}
        />
        <span className="custom-check" aria-hidden="true">✓</span>
        <span className="todo-title">{todo.title}</span>
      </label>
      <button className="delete-button" type="button" onClick={() => onDelete(todo.id)} aria-label={`Удалить: ${todo.title}`} title="Удалить задачу">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 6h12M8 6V4h4v2m2 0-.7 10H6.7L6 6m2.5 2.5v5m3-5v5" /></svg>
      </button>
    </li>
  )
}
