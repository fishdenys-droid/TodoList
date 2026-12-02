import type { TodoFilter } from '../types/todo'

interface TodoFiltersProps {
  value: TodoFilter
  onChange: (filter: TodoFilter) => void
}

const filters: { value: TodoFilter; label: string }[] = [
  { value: 'all', label: 'Все' },
  { value: 'active', label: 'Активные' },
  { value: 'completed', label: 'Выполненные' },
]

export function TodoFilters({ value, onChange }: TodoFiltersProps) {
  return (
    <nav className="filters" aria-label="Фильтр задач">
      {filters.map((filter) => (
        <button
          key={filter.value}
          type="button"
          className={`filter-button${value === filter.value ? ' is-selected' : ''}`}
          aria-pressed={value === filter.value}
          onClick={() => onChange(filter.value)}
        >
          {filter.label}
        </button>
      ))}
    </nav>
  )
}
