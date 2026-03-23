import { describePhaseChange } from './log'

test('describes phase changes in a stable readable form', () => {
  expect(describePhaseChange('turmoil', 'contestation')).toBe(
    '阶段切换：动荡 -> 争锋'
  )
})
