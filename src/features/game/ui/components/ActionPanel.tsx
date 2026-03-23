import { useGameStore } from '../../stores/gameStore'

export default function ActionPanel() {
  const advance = useGameStore((store) => store.advance)

  return (
    <section className="panel action-panel" aria-label="行动面板">
      <h2>行动</h2>
      <button
        type="button"
        onClick={() =>
          advance([
            {
              actorId: 'saffarids',
              actionId: 'court-local-nobles',
              targetRegionId: 'sistan',
            },
          ])
        }
      >
        推进本月
      </button>
    </section>
  )
}

