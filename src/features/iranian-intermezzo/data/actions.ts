import type { ActionDefinition } from '../../game/types'

export const iranianIntermezzoActions: ActionDefinition[] = [
  {
    id: 'court-local-nobles',
    name: '争取地方豪族',
    description: '通过让利与承诺争取地方豪族支持，提升地方王朝势力与家族合法性。',
    metricChanges: {
      localDynastyPower: 8,
    },
    legitimacyDelta: 6,
    unrestDelta: -3,
  },
]
