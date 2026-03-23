const PHASE_LABELS: Record<string, string> = {
  turmoil: '动荡',
  contestation: '争锋',
  resolution: '定局',
}

function getPhaseLabel(phaseId: string): string {
  return PHASE_LABELS[phaseId] ?? phaseId
}

export function describePhaseChange(fromPhaseId: string, toPhaseId: string): string {
  return `阶段切换：${getPhaseLabel(fromPhaseId)} -> ${getPhaseLabel(toPhaseId)}`
}
