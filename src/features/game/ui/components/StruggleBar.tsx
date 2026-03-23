import { useGameStore } from '../../stores/gameStore'

export default function StruggleBar() {
  const { phaseId, metrics } = useGameStore((store) => store.state)

  return (
    <section className="panel struggle-bar" aria-label="阶段面板">
      <h2>阶段</h2>
      <p>当前局势：{phaseId}</p>
      <ul>
        <li>哈里发权威：{metrics.caliphalAuthority}</li>
        <li>地方王朝强度：{metrics.localDynastyPower}</li>
        <li>宗教分裂度：{metrics.religiousFragmentation}</li>
        <li>波斯复兴势头：{metrics.persianResurgence}</li>
      </ul>
    </section>
  )
}


