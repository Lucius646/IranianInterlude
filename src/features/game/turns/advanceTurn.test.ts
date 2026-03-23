import { iranianIntermezzoScenario } from '../../iranian-intermezzo/data'
import { createInitialState } from '../../struggle/engine/createInitialState'
import { advanceTurn } from './advanceTurn'

const baseState = createInitialState(iranianIntermezzoScenario)

test('advances one month through action, ai, event, and log updates', () => {
  const next = advanceTurn(baseState, [
    {
      actorId: 'saffarids',
      actionId: 'court-local-nobles',
      targetRegionId: 'sistan',
    },
  ])

  expect(next.date).toEqual({ year: 865, month: 2 })
  expect(next.log.length).toBeGreaterThan(baseState.log.length)
})
