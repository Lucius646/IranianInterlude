import ActionPanel from '../components/ActionPanel'
import EventPanel from '../components/EventPanel'
import FactionPanel from '../components/FactionPanel'
import LogPanel from '../components/LogPanel'
import RegionMap from '../components/RegionMap'
import StruggleBar from '../components/StruggleBar'

export default function GameLayout() {
  return (
    <main className="game-layout">
      <header className="layout-header">
        <h1>Iranian Intermezzo</h1>
        <p>Struggle-first MVP</p>
      </header>
      <StruggleBar />
      <div className="layout-grid">
        <FactionPanel />
        <RegionMap />
        <div className="side-column">
          <ActionPanel />
          <EventPanel />
          <LogPanel />
        </div>
      </div>
    </main>
  )
}
