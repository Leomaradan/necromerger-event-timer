import type { EventRun, Runs } from '../types'

export const STORAGE_KEY = 'necromerger-event-timer:runs'

function isRun(value: unknown): value is EventRun {
  if (typeof value !== 'object' || value === null) return false
  const run = value as Partial<EventRun>
  return (
    Number.isFinite(run.startedAt) &&
    Array.isArray(run.checked) &&
    run.checked.every((id) => typeof id === 'string')
  )
}

/** Reads saved runs, ignoring anything missing or malformed. */
export function parseRuns(json: string | null): Runs {
  try {
    const data: unknown = JSON.parse(json ?? '{}')
    if (typeof data !== 'object' || data === null) return {}
    return Object.fromEntries(Object.entries(data).filter(([, run]) => isRun(run)))
  } catch {
    return {}
  }
}

export function loadRuns(): Runs {
  try {
    return parseRuns(localStorage.getItem(STORAGE_KEY))
  } catch {
    return {} // Storage blocked by the browser.
  }
}

export function saveRuns(runs: Runs): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(runs))
  } catch (error) {
    console.error('Could not save progress', error)
  }
}
