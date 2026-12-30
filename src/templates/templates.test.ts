import { describe, expect, it } from 'vitest'
import { DAY, parseOffset } from '../lib/time'
import { templates } from '.'

it('has unique template ids', () => {
  const ids = templates.map((t) => t.id)
  expect(new Set(ids).size).toBe(ids.length)
})

describe.each(templates)('template $id', ({ milestones, duration }) => {
  it('has milestones with unique ids', () => {
    const ids = milestones.map((m) => m.id)
    expect(ids).not.toHaveLength(0)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('has valid times in chronological order', () => {
    const offsets = milestones.map((m) => parseOffset(m.at))
    expect(offsets).toEqual([...offsets].sort((a, b) => a - b))
  })

  it('has no milestone after the end of the event', () => {
    for (const { at } of milestones) expect(parseOffset(at)).toBeLessThanOrEqual(duration * DAY)
  })
})
