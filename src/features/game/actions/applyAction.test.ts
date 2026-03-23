import { iranianIntermezzoScenario } from '../../iranian-intermezzo/data'
import { createInitialState } from '../../struggle/engine/createInitialState'
import { applyAction } from './applyAction'

const baseState = createInitialState(iranianIntermezzoScenario)

test('support local nobles raises dynasty power and legitimacy', () => {
  const saffaridLegitimacy =
    baseState.factions.find((f) => f.id === 'saffarids')?.legitimacy ?? 0

  const next = applyAction(baseState, {
    actorId: 'saffarids',
    actionId: 'court-local-nobles',
    targetRegionId: 'sistan',
  })

  expect(next.metrics.localDynastyPower).toBeGreaterThan(
    baseState.metrics.localDynastyPower
  )
  expect(
    next.factions.find((f) => f.id === 'saffarids')?.legitimacy
  ).toBeGreaterThan(saffaridLegitimacy)
})
