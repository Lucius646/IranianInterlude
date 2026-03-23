import { iranianIntermezzoScenario } from '../../iranian-intermezzo/data'
import { createInitialState } from './createInitialState'

test('creates initial struggle runtime fields from scenario data', () => {
  const state = createInitialState(iranianIntermezzoScenario)

  expect(iranianIntermezzoScenario.initialDate).toEqual({
    year: 865,
    month: 1,
  })
  expect(state.date).toEqual({
    year: 865,
    month: 1,
  })
  expect(state.log).toEqual([])
  expect(state.activeEvent).toBeNull()
})
