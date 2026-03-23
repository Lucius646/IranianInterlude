import type { ScenarioDefinition } from '../../struggle/types'
import { iranianIntermezzoEndings } from './endings'
import { iranianIntermezzoFactions } from './factions'
import { iranianIntermezzoPhases } from './phases'
import { iranianIntermezzoRegions } from './regions'

export const iranianIntermezzoScenario: ScenarioDefinition = {
  id: 'iranian-intermezzo',
  name: 'Iranian Intermezzo',
  initialDate: {
    year: 865,
    month: 1,
  },
  initialPhaseId: 'turmoil',
  initialMetrics: {
    caliphalAuthority: 42,
    localDynastyPower: 49,
    religiousFragmentation: 46,
    persianResurgence: 51,
  },
  phases: iranianIntermezzoPhases,
  endings: iranianIntermezzoEndings,
  factions: iranianIntermezzoFactions,
  regions: iranianIntermezzoRegions,
}

export { iranianIntermezzoEndings } from './endings'
export { iranianIntermezzoFactions } from './factions'
export { iranianIntermezzoPhases } from './phases'
export { iranianIntermezzoRegions } from './regions'

export { iranianIntermezzoActions } from './actions'

export { iranianIntermezzoEvents } from './events'

