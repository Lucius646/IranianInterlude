import type { StruggleState } from '../types'

type StruggleMetrics = StruggleState['metrics']

export function resolveNextPhase(
  currentPhaseId: string,
  metrics: StruggleMetrics
): string {
  if (currentPhaseId === 'turmoil') {
    if (
      metrics.localDynastyPower >= 60 ||
      metrics.religiousFragmentation >= 60 ||
      metrics.persianResurgence >= 60
    ) {
      return 'contestation'
    }

    return currentPhaseId
  }

  if (currentPhaseId === 'contestation') {
    if (
      metrics.caliphalAuthority <= 35 ||
      metrics.localDynastyPower >= 75 ||
      metrics.persianResurgence >= 75
    ) {
      return 'resolution'
    }
  }

  return currentPhaseId
}
