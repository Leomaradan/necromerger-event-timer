import { expect, it } from 'vitest'
import { formatDuration, parseOffset } from './time'

it('parses milestone times', () => {
  expect(parseOffset('00:30')).toBe(30 * 60_000)
  expect(parseOffset('12:25')).toBe(745 * 60_000)
  expect(parseOffset('36:00')).toBe(36 * 3_600_000)
})

it.each(['', '12', '1:5', '00:60', '-1:00'])('rejects "%s"', (value) => {
  expect(() => parseOffset(value)).toThrow('Invalid milestone time')
})

it('formats durations', () => {
  expect(formatDuration(249_000)).toBe('4m 09s')
  expect(formatDuration(-3_900_000)).toBe('1h 05m')
  expect(formatDuration(93_900_000)).toBe('1d 2h 05m')
})
