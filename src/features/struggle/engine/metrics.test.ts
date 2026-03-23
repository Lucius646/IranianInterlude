import { applyMetricChanges } from './metrics'

test('applies metric changes and clamps values to the 0..100 range', () => {
  const result = applyMetricChanges(
    {
      caliphalAuthority: 42,
      localDynastyPower: 49,
      religiousFragmentation: 46,
      persianResurgence: 51,
    },
    {
      caliphalAuthority: -50,
      localDynastyPower: 10,
      religiousFragmentation: 70,
      persianResurgence: 60,
    }
  )

  expect(result).toEqual({
    caliphalAuthority: 0,
    localDynastyPower: 59,
    religiousFragmentation: 100,
    persianResurgence: 100,
  })
})
