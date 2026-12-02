import { TodoFilters } from './components/TodoFilters'
import { TodoForm } from './components/TodoForm'
import { TodoList } from './components/TodoList'
import { TodoStats } from './components/TodoStats'
import { useTodos } from './hooks/useTodos'

function App() {
  const { todos, visibleTodos, filter, setFilter, completedCount, addTodo, toggleTodo, deleteTodo } = useTodos()

  return (
    <main className="page-shell">
      <header className="page-heading">
        <div className="brand-mark" aria-hidden="true"><span>✓</span></div>
        <p className="eyebrow">ТВОЁ ПРОСТРАНСТВО ДЛЯ ПЛАНОВ</p>
        <h1>Список дел<span>.</span></h1>
        <p className="subtitle">Маленькие шаги приводят к большим результатам.</p>
      </header>

      <section className="todo-card" aria-label="Управление задачами">
        <TodoForm onAdd={addTodo} />
        <div className="list-toolbar">
          <TodoStats total={todos.length} completed={completedCount} />
          <TodoFilters value={filter} onChange={setFilter} />
        </div>
        <TodoList todos={visibleTodos} hasTodos={todos.length > 0} filter={filter} onToggle={toggleTodo} onDelete={deleteTodo} />
      </section>

      <footer className="page-footer">Сохраняется автоматически на этом устройстве</footer>
    </main>
  )
}

export default App
