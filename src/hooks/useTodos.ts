import { useEffect, useMemo, useState } from 'react'
import type { Todo, TodoFilter } from '../types/todo'

const STORAGE_KEY = 'todo-list-items'

function isTodo(value: unknown): value is Todo {
  if (typeof value !== 'object' || value === null) return false
  const todo = value as Record<string, unknown>
  return (
    typeof todo.id === 'string' &&
    todo.id.trim().length > 0 &&
    typeof todo.title === 'string' &&
    typeof todo.completed === 'boolean' &&
    typeof todo.createdAt === 'string'
  )
}

export function sanitizeTodos(values: unknown): Todo[] {
  if (!Array.isArray(values)) return []

  const seenIds = new Set<string>()
  const todos: Todo[] = []

  for (const value of values) {
    if (!isTodo(value) || seenIds.has(value.id)) continue
    seenIds.add(value.id)
    todos.push(value)
  }

  return todos
}

function readTodos(): Todo[] {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return []
    const parsed: unknown = JSON.parse(stored)
    return sanitizeTodos(parsed)
  } catch {
    return []
  }
}

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(readTodos)
  const [filter, setFilter] = useState<TodoFilter>('all')

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
    } catch {
      // The app remains usable when storage is disabled or full.
    }
  }, [todos])

  const visibleTodos = useMemo(() => {
    if (filter === 'active') return todos.filter((todo) => !todo.completed)
    if (filter === 'completed') return todos.filter((todo) => todo.completed)
    return todos
  }, [filter, todos])

  const completedCount = todos.filter((todo) => todo.completed).length

  function addTodo(title: string) {
    const normalizedTitle = title.trim()
    if (!normalizedTitle) return
    const todo: Todo = {
      id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      title: normalizedTitle,
      completed: false,
      createdAt: new Date().toISOString(),
    }
    setTodos((current) => [todo, ...current])
  }

  function toggleTodo(id: string) {
    setTodos((current) => current.map((todo) => todo.id === id ? { ...todo, completed: !todo.completed } : todo))
  }

  function deleteTodo(id: string) {
    setTodos((current) => current.filter((todo) => todo.id !== id))
  }

  return { todos, visibleTodos, filter, setFilter, completedCount, addTodo, toggleTodo, deleteTodo }
}
