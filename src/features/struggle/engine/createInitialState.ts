import type { ScenarioDefinition, StruggleState } from '../types'

export function createInitialState(scenario: ScenarioDefinition): StruggleState {
  return {
    scenarioId: scenario.id,
    date: { ...scenario.initialDate },
    phaseId: scenario.initialPhaseId,
    log: [],
    activeEvent: null,
    metrics: { ...scenario.initialMetrics },
    phases: [...scenario.phases],
    endings: [...scenario.endings],
    factions: [...scenario.factions],
    regions: [...scenario.regions],
  }
}
