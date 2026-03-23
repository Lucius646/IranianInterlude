import type { StruggleMetricKey, StruggleState } from '../struggle/types'

export interface GameActionSelection {
  actorId: string
  actionId: string
  targetRegionId?: string
}

export interface ActionDefinition {
  id: string
  name: string
  description: string
  metricChanges: Partial<Record<StruggleMetricKey, number>>
  legitimacyDelta: number
  unrestDelta: number
}

export interface EventOptionDefinition {
  id: string
  text: string
  metricChanges?: Partial<Record<StruggleMetricKey, number>>
  legitimacyDelta?: number
}

export interface EventDefinition {
  id: string
  title: string
  description: string
  actorStances?: string[]
  maxCaliphalAuthority?: number
  options: EventOptionDefinition[]
}

export type RuntimeState = StruggleState
