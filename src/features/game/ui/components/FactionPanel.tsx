import { useGameStore } from '../../stores/gameStore'

export default function FactionPanel() {
  const factions = useGameStore((store) => store.state.factions)

  return (
    <section className="panel faction-panel" aria-label="势力面板">
      <h2>势力</h2>
      <ul>
        {factions.map((faction) => (
          <li key={faction.id}>
            {faction.name} · 合法性 {faction.legitimacy}
          </li>
        ))}
      </ul>
    </section>
  )
}
