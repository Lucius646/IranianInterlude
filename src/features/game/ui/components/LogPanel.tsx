import { useGameStore } from '../../stores/gameStore'

export default function LogPanel() {
  const log = useGameStore((store) => store.state.log)

  return (
    <section className="panel log-panel" aria-label="日志面板">
      <h2>日志</h2>
      <ul>
        {log.map((entry) => (
          <li key={entry.id}>{entry.message}</li>
        ))}
      </ul>
    </section>
  )
}
