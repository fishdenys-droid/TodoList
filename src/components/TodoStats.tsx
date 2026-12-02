interface TodoStatsProps {
  total: number
  completed: number
}

export function TodoStats({ total, completed }: TodoStatsProps) {
  const remaining = total - completed
  return (
    <div className="stats" aria-live="polite">
      <span><strong>{total}</strong> {total === 1 ? 'задача' : total > 1 && total < 5 ? 'задачи' : 'задач'}</span>
      <span className="stats-divider" aria-hidden="true">·</span>
      <span><strong>{completed}</strong> выполнено</span>
      {total > 0 && <span className="remaining">Осталось: {remaining}</span>}
    </div>
  )
}
