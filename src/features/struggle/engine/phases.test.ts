import { resolveNextPhase } from './phases'

test('advances from turmoil to contestation when local dynasty power reaches the threshold', () => {
  const nextPhaseId = resolveNextPhase('turmoil', {
    caliphalAuthority: 42,
    localDynastyPower: 60,
    religiousFragmentation: 46,
    persianResurgence: 51,
  })

  expect(nextPhaseId).toBe('contestation')
})

test('advances from contestation to resolution when caliphal authority falls to the threshold', () => {
  const nextPhaseId = resolveNextPhase('contestation', {
    caliphalAuthority: 35,
    localDynastyPower: 49,
    religiousFragmentation: 46,
    persianResurgence: 51,
  })

  expect(nextPhaseId).toBe('resolution')
})

test('keeps the current phase when no threshold is met', () => {
  expect(
    resolveNextPhase('turmoil', {
      caliphalAuthority: 42,
      localDynastyPower: 59,
      religiousFragmentation: 46,
      persianResurgence: 51,
    })
  ).toBe('turmoil')
})
