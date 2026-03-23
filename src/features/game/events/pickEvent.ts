import { iranianIntermezzoEvents } from '../../iranian-intermezzo/data/events'
import type { EventDefinition, RuntimeState } from '../types'

export function pickEvent(
  state: RuntimeState,
  actorId: string
): EventDefinition | null {
  const actor = state.factions.find((faction) => faction.id === actorId)

  if (!actor) {
    return null
  }

  for (const event of iranianIntermezzoEvents) {
    const stanceMatches =
      !event.actorStances || event.actorStances.includes(actor.stance)
    const authorityMatches =
      event.maxCaliphalAuthority === undefined ||
      state.metrics.caliphalAuthority <= event.maxCaliphalAuthority

    if (stanceMatches && authorityMatches) {
      return event
    }
  }

  return null
}
