import { formatClock, formatDuration } from '../lib/time'
import type { EventRun, EventTemplate } from '../types'
import { MilestoneTable } from './MilestoneTable'

interface Props {
  template: EventTemplate
  run: EventRun
  now: number
  onToggle: (milestoneId: string) => void
  onStop: () => void
}

/** Checklist of a started event. */
export function RunView({ template, run, now, onToggle, onStop }: Props) {
  const elapsed = now - run.startedAt
  const allDone = template.milestones.every((m) => run.checked.includes(m.id))

  function stop() {
    if (allDone || confirm('End this event? Its progress will be erased.')) onStop()
  }

  return (
    <>
      <div className="toolbar">
        <span>
          {elapsed < 0 ? 'Starts' : 'Started'} {formatClock(run.startedAt, now)} (
          {elapsed < 0 ? `in ${formatDuration(elapsed)}` : `${formatDuration(elapsed)} ago`})
        </span>
        {allDone && <strong>All milestones done!</strong>}
        <button type="button" onClick={stop}>
          End event
        </button>
      </div>
      <MilestoneTable
        template={template}
        startAt={run.startedAt}
        now={now}
        checked={run.checked}
        onToggle={onToggle}
      />
    </>
  )
}
