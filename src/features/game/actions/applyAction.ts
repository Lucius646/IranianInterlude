import { iranianIntermezzoActions } from '../../iranian-intermezzo/data/actions'
import { applyMetricChanges } from '../../struggle/engine/metrics'
import type { GameActionSelection, RuntimeState } from '../types'
import { checkActionAvailability } from './checkActionAvailability'

export function applyAction(
  state: RuntimeState,
  selection: GameActionSelection
): RuntimeState {
  const action = iranianIntermezzoActions.find((item) => item.id === selection.actionId)

  if (!action || !checkActionAvailability(state, selection)) {
    return state
  }

  return {
    ...state,
    metrics: applyMetricChanges(state.metrics, action.metricChanges),
    factions: state.factions.map((faction) => {
      if (faction.id !== selection.actorId) {
        return faction
      }

      return {
        ...faction,
        legitimacy: faction.legitimacy + action.legitimacyDelta,
      }
    }),
    regions: state.regions.map((region) => {
      if (region.id !== selection.targetRegionId) {
        return region
      }

      return {
        ...region,
        unrest: Math.max(0, region.unrest + action.unrestDelta),
      }
    }),
  }
}
