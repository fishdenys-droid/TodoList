import { useState, type FormEvent } from 'react'

interface TodoFormProps {
  onAdd: (title: string) => void
}

export function TodoForm({ onAdd }: TodoFormProps) {
  const [title, setTitle] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!title.trim()) return
    onAdd(title)
    setTitle('')
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="new-todo">Новая задача</label>
      <input
        id="new-todo"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Например, позвонить маме"
        autoComplete="off"
        maxLength={180}
      />
      <button className="add-button" type="submit" disabled={!title.trim()} aria-label="Добавить задачу">
        <span aria-hidden="true">＋</span> Добавить
      </button>
    </form>
  )
}
