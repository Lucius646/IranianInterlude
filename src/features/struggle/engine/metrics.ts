import type { StruggleMetricKey, StruggleState } from '../types'

type StruggleMetrics = StruggleState['metrics']

export type MetricChanges = Partial<Record<StruggleMetricKey, number>>

function clampMetric(value: number): number {
  return Math.max(0, Math.min(100, value))
}

export function applyMetricChanges(
  baseMetrics: StruggleMetrics,
  changes: MetricChanges
): StruggleMetrics {
  return {
    caliphalAuthority: clampMetric(
      baseMetrics.caliphalAuthority + (changes.caliphalAuthority ?? 0)
    ),
    localDynastyPower: clampMetric(
      baseMetrics.localDynastyPower + (changes.localDynastyPower ?? 0)
    ),
    religiousFragmentation: clampMetric(
      baseMetrics.religiousFragmentation + (changes.religiousFragmentation ?? 0)
    ),
    persianResurgence: clampMetric(
      baseMetrics.persianResurgence + (changes.persianResurgence ?? 0)
    ),
  }
}
