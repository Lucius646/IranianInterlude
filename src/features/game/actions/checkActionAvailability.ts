import { iranianIntermezzoActions } from '../../iranian-intermezzo/data/actions'
import type { GameActionSelection, RuntimeState } from '../types'

export function checkActionAvailability(
  state: RuntimeState,
  selection: GameActionSelection
): boolean {
  const actor = state.factions.find((f) => f.id === selection.actorId)
  const action = iranianIntermezzoActions.find((item) => item.id === selection.actionId)

  if (!actor || !action) {
    return false
  }

  if (!selection.targetRegionId) {
    return true
  }

  const targetRegion = state.regions.find((region) => region.id === selection.targetRegionId)

  if (!targetRegion) {
    return false
  }

  return actor.controlledRegionIds.includes(targetRegion.id)
}
