import { applyMetricChanges } from '../../struggle/engine/metrics'
import type { EventOptionDefinition, RuntimeState } from '../types'

export function applyEventOption(
  state: RuntimeState,
  actorId: string,
  option: EventOptionDefinition
): RuntimeState {
  return {
    ...state,
    activeEvent: null,
    metrics: applyMetricChanges(state.metrics, option.metricChanges ?? {}),
    factions: state.factions.map((faction) => {
      if (faction.id !== actorId || option.legitimacyDelta === undefined) {
        return faction
      }

      return {
        ...faction,
        legitimacy: faction.legitimacy + option.legitimacyDelta,
      }
    }),
  }
}
