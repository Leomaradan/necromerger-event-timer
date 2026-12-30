import { expect, it } from 'vitest'
import { parseRuns } from './storage'

it('round-trips runs', () => {
  const runs = { a: { startedAt: 1, checked: ['x'] } }
  expect(parseRuns(JSON.stringify(runs))).toEqual(runs)
})

it('ignores missing or malformed data', () => {
  expect(parseRuns(null)).toEqual({})
  expect(parseRuns('{oops')).toEqual({})
  expect(parseRuns('null')).toEqual({})
  expect(parseRuns('{"a":{"startedAt":"1"},"b":{"startedAt":2,"checked":[]}}')).toEqual({
    b: { startedAt: 2, checked: [] },
  })
})
