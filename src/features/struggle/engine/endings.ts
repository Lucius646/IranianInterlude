import type { StruggleState } from '../types'

type StruggleMetrics = StruggleState['metrics']

type EndingId =
  | 'caliphal-restoration'
  | 'persian-order'
  | 'new-legitimacy-center'
  | 'fragmentation-failure'

export function getAvailableEndings(
  phaseId: string,
  metrics: StruggleMetrics
): EndingId[] {
  if (phaseId !== 'resolution') {
    return []
  }

  const endings: EndingId[] = []

  if (metrics.caliphalAuthority >= 70) {
    endings.push('caliphal-restoration')
  }

  if (metrics.localDynastyPower >= 70 && metrics.persianResurgence >= 70) {
    endings.push('persian-order')
  }

  if (
    metrics.religiousFragmentation >= 65 &&
    metrics.persianResurgence >= 55
  ) {
    endings.push('new-legitimacy-center')
  }

  if (endings.length === 0) {
    endings.push('fragmentation-failure')
  }

  return endings
}

export function resolveEnding(
  phaseId: string,
  metrics: StruggleMetrics
): EndingId | null {
  const endings = getAvailableEndings(phaseId, metrics)

  if (endings.includes('persian-order')) {
    return 'persian-order'
  }

  if (endings.includes('caliphal-restoration')) {
    return 'caliphal-restoration'
  }

  if (endings.includes('new-legitimacy-center')) {
    return 'new-legitimacy-center'
  }

  return endings[0] ?? null
}
