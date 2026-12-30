const MINUTE = 60_000
export const DAY = 24 * 60 * MINUTE

/** Converts a "HH:MM" milestone time to milliseconds. */
export function parseOffset(at: string): number {
  const match = /^(\d+):([0-5]\d)$/.exec(at)
  if (!match) throw new Error(`Invalid milestone time "${at}", expected "HH:MM"`)
  return (Number(match[1]) * 60 + Number(match[2])) * MINUTE
}

/** Formats a duration as "1d 2h 05m", or "4m 09s" under an hour. The sign is ignored. */
export function formatDuration(ms: number): string {
  const total = Math.floor(Math.abs(ms) / 1000)
  const days = Math.floor(total / 86_400)
  const hours = Math.floor((total % 86_400) / 3600)
  const minutes = Math.floor((total % 3600) / 60)
  const pad = (n: number) => String(n).padStart(2, '0')
  if (days) return `${days}d ${hours}h ${pad(minutes)}m`
  if (hours) return `${hours}h ${pad(minutes)}m`
  return `${minutes}m ${pad(total % 60)}s`
}

/** Formats a local time, with the date when it is not the same day as `now`. */
export function formatClock(timestamp: number, now: number): string {
  const date = new Date(timestamp)
  const time = date.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })
  if (date.toDateString() === new Date(now).toDateString()) return time
  const day = date.toLocaleDateString(undefined, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  })
  return `${day}, ${time}`
}
