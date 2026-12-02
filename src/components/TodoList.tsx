import type { Todo } from '../types/todo'
import { TodoItem } from './TodoItem'

interface TodoListProps {
  todos: Todo[]
  hasTodos: boolean
  filter: 'all' | 'active' | 'completed'
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

export function TodoList({ todos, hasTodos, filter, onToggle, onDelete }: TodoListProps) {
  if (todos.length === 0) {
    const message = !hasTodos
      ? 'Здесь пока пусто. Добавьте первую задачу — и начнём!'
      : filter === 'active'
        ? 'Все задачи выполнены. Отличная работа!'
        : 'Выполненных задач пока нет. Всё впереди!'

    return (
      <div className="empty-state" role="status">
        <span className="empty-icon" aria-hidden="true">{!hasTodos ? '✳' : '✓'}</span>
        <p>{message}</p>
      </div>
    )
  }

  return (
    <ul className="todo-list" aria-label="Список задач">
      {todos.map((todo) => <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />)}
    </ul>
  )
}
