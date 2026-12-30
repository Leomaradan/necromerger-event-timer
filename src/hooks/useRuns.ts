import { useEffect, useState } from 'react'
import { loadRuns, parseRuns, saveRuns, STORAGE_KEY } from '../lib/storage'
import type { Runs } from '../types'

/** Started events, saved to local storage and synced between tabs. */
export function useRuns() {
  const [runs, setRuns] = useState(loadRuns)

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      // The key is null when the whole storage is cleared.
      if (event.key === STORAGE_KEY || event.key === null) setRuns(parseRuns(event.newValue))
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  function update(next: Runs) {
    saveRuns(next)
    setRuns(next)
  }

  function start(templateId: string, startedAt: number) {
    update({ ...runs, [templateId]: { startedAt, checked: [] } })
  }

  function stop(templateId: string) {
    const { [templateId]: _, ...rest } = runs
    update(rest)
  }

  function toggle(templateId: string, milestoneId: string) {
    const run = runs[templateId]
    if (!run) return
    const checked = run.checked.includes(milestoneId)
      ? run.checked.filter((id) => id !== milestoneId)
      : [...run.checked, milestoneId]
    update({ ...runs, [templateId]: { ...run, checked } })
  }

  return { runs, start, stop, toggle }
}
