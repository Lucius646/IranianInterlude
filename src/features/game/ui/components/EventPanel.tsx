import { useGameStore } from '../../stores/gameStore'

export default function EventPanel() {
  const activeEvent = useGameStore((store) => store.state.activeEvent)

  return (
    <section className="panel event-panel" aria-label="事件面板">
      <h2>事件</h2>
      <p>{activeEvent ? activeEvent.id : '当前没有激活事件。'}</p>
    </section>
  )
}
