import { iranianIntermezzoActions } from '../iranian-intermezzo/data/actions'
import type { GameActionSelection, RuntimeState } from './types'
import { checkActionAvailability } from './actions/checkActionAvailability'

export function chooseAiAction(state: RuntimeState, actorId: string): GameActionSelection | null {
  const actor = state.factions.find((faction) => faction.id === actorId)

  if (!actor) {
    return null
  }

  for (const action of iranianIntermezzoActions) {
    const selection: GameActionSelection = {
      actorId,
      actionId: action.id,
      targetRegionId: actor.controlledRegionIds[0],
    }

    if (checkActionAvailability(state, selection)) {
      return selection
    }
  }

  return null
}
