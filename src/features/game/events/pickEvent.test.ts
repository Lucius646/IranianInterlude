import { iranianIntermezzoScenario } from '../../iranian-intermezzo/data'
import { createInitialState } from '../../struggle/engine/createInitialState'
import { pickEvent } from './pickEvent'

const initialState = createInitialState(iranianIntermezzoScenario)
const stateWithLowAuthorityAndDefiantPlayer = {
  ...initialState,
  metrics: {
    ...initialState.metrics,
    caliphalAuthority: 20,
  },
}

test('picks caliphal pressure event when authority is low and player is defiant', () => {
  const event = pickEvent(stateWithLowAuthorityAndDefiantPlayer, 'saffarids')

  expect(event?.id).toBe('caliphal-pressure')
})
