import { useState } from 'react'
import { formatClock } from '../lib/time'
import type { EventTemplate } from '../types'
import { MilestoneTable } from './MilestoneTable'

interface Props {
  template: EventTemplate
  now: number
  onStart: (startedAt: number) => void
}

/** Shows when each milestone would happen, for a start now or at a chosen time. */
export function PlanView({ template, now, onStart }: Props) {
  // Value of the datetime-local input; empty means "now".
  const [planned, setPlanned] = useState('')
  const startAt = planned ? new Date(planned).getTime() : now

  return (
    <>
      <div className="toolbar">
        <label>
          Start time{' '}
          <input
            type="datetime-local"
            value={planned}
            onChange={(event) => setPlanned(event.target.value)}
          />
        </label>
        {planned ? (
          <button type="button" onClick={() => setPlanned('')}>
            Use current time
          </button>
        ) : (
          <span className="muted">Empty: current time</span>
        )}
        <button
          type="button"
          className="primary"
          onClick={() => onStart(planned ? startAt : Date.now())}
        >
          {planned ? `Start event at ${formatClock(startAt, now)}` : 'Start event now'}
        </button>
      </div>
      <MilestoneTable template={template} startAt={startAt} now={now} />
    </>
  )
}
