import { useGameStore } from '../../stores/gameStore'

export default function RegionMap() {
  const regions = useGameStore((store) => store.state.regions)

  return (
    <section className="panel region-map" aria-label="区域面板">
      <h2>区域</h2>
      <ul>
        {regions.map((region) => (
          <li key={region.id}>
            {region.name} · 控制者 {region.controllerId}
          </li>
        ))}
      </ul>
    </section>
  )
}
