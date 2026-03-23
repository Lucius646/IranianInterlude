export type StruggleMetricKey =
  | 'caliphalAuthority'
  | 'localDynastyPower'
  | 'religiousFragmentation'
  | 'persianResurgence'

export interface StruggleDate {
  year: number
  month: number
}

export interface StruggleLogEntry {
  id: string
  message: string
}

export interface StruggleActiveEvent {
  id: string
}

export interface PhaseDefinition {
  id: string
  name: string
  description: string
}

export interface EndingDefinition {
  id: string
  name: string
  description: string
}

export interface FactionDefinition {
  id: string
  name: string
  familyName: string
  culture: string
  faith: string
  stance: string
  military: number
  treasury: number
  legitimacy: number
  controlledRegionIds: string[]
}

export interface RegionDefinition {
  id: string
  name: string
  taxValue: number
  militaryValue: number
  unrest: number
  culture: string
  faith: string
  caliphalInfluence: number
  persianIdentity: number
  controllerId: string
  adjacentRegionIds: string[]
}

export interface ScenarioDefinition {
  id: string
  name: string
  initialDate: StruggleDate
  initialPhaseId: string
  initialMetrics: Record<StruggleMetricKey, number>
  phases: PhaseDefinition[]
  endings: EndingDefinition[]
  factions: FactionDefinition[]
  regions: RegionDefinition[]
}

export interface StruggleState {
  scenarioId: string
  date: StruggleDate
  phaseId: string
  log: StruggleLogEntry[]
  activeEvent: StruggleActiveEvent | null
  metrics: Record<StruggleMetricKey, number>
  phases: PhaseDefinition[]
  endings: EndingDefinition[]
  factions: FactionDefinition[]
  regions: RegionDefinition[]
}
