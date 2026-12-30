import { expect, it } from 'vitest'
import { resourceAmounts, resourceNames } from './resources'

const milestones = [
  { id: '1', at: '00:00', action: 'a', resources: [{ name: 'Steel', amount: 25 }] },
  { id: '2', at: '00:05', action: 'b' },
  {
    id: '3',
    at: '00:10',
    action: 'c',
    resources: [
      { name: 'Gun Powder', amount: 30 },
      { name: 'Steel', amount: 0 },
    ],
  },
]

it('lists resources in order of first appearance', () => {
  expect(resourceNames(milestones)).toEqual(['Steel', 'Gun Powder'])
})

it('fills missing amounts with the previous value, or 0', () => {
  expect(resourceAmounts(milestones).map((amounts) => Object.fromEntries(amounts))).toEqual([
    { Steel: 25, 'Gun Powder': 0 },
    { Steel: 25, 'Gun Powder': 0 },
    { Steel: 0, 'Gun Powder': 30 },
  ])
})
