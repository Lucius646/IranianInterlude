import { chooseAiAction } from '../ai'
import { applyAction } from '../actions/applyAction'
import { pickEvent } from '../events/pickEvent'
import type { GameActionSelection, RuntimeState } from '../types'

function getNextDate(date: RuntimeState['date']): RuntimeState['date'] {
  if (date.month === 12) {
    return {
      year: date.year + 1,
      month: 1,
    }
  }

  return {
    year: date.year,
    month: date.month + 1,
  }
}

export function advanceTurn(
  state: RuntimeState,
  playerChoices: GameActionSelection[]
): RuntimeState {
  let nextState = state

  for (const selection of playerChoices) {
    nextState = applyAction(nextState, selection)
  }

  const aiActor = nextState.factions.find((faction) => faction.id !== playerChoices[0]?.actorId)
  if (aiActor) {
    const aiChoice = chooseAiAction(nextState, aiActor.id)
    if (aiChoice) {
      nextState = applyAction(nextState, aiChoice)
    }
  }

  const activeEvent = pickEvent(nextState, playerChoices[0]?.actorId ?? 'saffarids')

  return {
    ...nextState,
    date: getNextDate(nextState.date),
    activeEvent,
    log: [
      ...nextState.log,
      {
        id: `turn-${nextState.date.year}-${nextState.date.month}`,
        message: activeEvent
          ? `本月触发事件：${activeEvent.title}`
          : '本月局势继续推进。',
      },
    ],
  }
}
