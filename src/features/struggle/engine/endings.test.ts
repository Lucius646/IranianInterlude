import { getAvailableEndings, resolveEnding } from './endings'

test('opens caliphal restoration in resolution with high authority', () => {
  const endings = getAvailableEndings('resolution', {
    caliphalAuthority: 80,
    localDynastyPower: 30,
    religiousFragmentation: 25,
    persianResurgence: 20,
  })

  expect(endings).toContain('caliphal-restoration')
})

test('resolves persian order when dynasty power and resurgence dominate', () => {
  expect(
    resolveEnding('resolution', {
      caliphalAuthority: 20,
      localDynastyPower: 75,
      religiousFragmentation: 35,
      persianResurgence: 80,
    })
  ).toBe('persian-order')
})
