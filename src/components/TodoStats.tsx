interface TodoStatsProps {
  total: number
  completed: number
}

export function getTaskNoun(count: number): string {
  const lastTwoDigits = Math.abs(count) % 100
  if (lastTwoDigits >= 11 && lastTwoDigits <= 14) return 'задач'

  const lastDigit = lastTwoDigits % 10
  if (lastDigit === 1) return 'задача'
  if (lastDigit >= 2 && lastDigit <= 4) return 'задачи'
  return 'задач'
}

export function TodoStats({ total, completed }: TodoStatsProps) {
  const remaining = total - completed
  return (
    <div className="stats" aria-live="polite">
      <span><strong>{total}</strong> {getTaskNoun(total)}</span>
      <span className="stats-divider" aria-hidden="true">·</span>
      <span><strong>{completed}</strong> выполнено</span>
      {total > 0 && <span className="remaining">Осталось: {remaining}</span>}
    </div>
  )
}
