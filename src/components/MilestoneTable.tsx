import { resourceAmounts, resourceNames } from '../lib/resources'
import { DAY, formatClock, formatDuration, parseOffset } from '../lib/time'
import type { EventTemplate } from '../types'

interface Props {
  template: EventTemplate
  startAt: number
  now: number
  /** The checkbox column is shown only when `onToggle` is given. */
  checked?: string[]
  onToggle?: (milestoneId: string) => void
}

export function MilestoneTable({ template, startAt, now, checked = [], onToggle }: Props) {
  const { milestones, duration } = template
  const nextId = onToggle && milestones.find((m) => !checked.includes(m.id))?.id
  const names = resourceNames(milestones)
  const amounts = resourceAmounts(milestones)

  return (
    <div className="table-scroll">
      <table className="milestones">
        <thead>
          <tr>
            {onToggle && <th scope="col">Done</th>}
            <th scope="col">Milestone</th>
            <th scope="col">Hour</th>
            <th scope="col">Time</th>
            {names.map((name) => (
              <th key={name} scope="col" className="amount">
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {milestones.map(({ id, at, action, resources, description }, index) => {
            const offset = parseOffset(at)
            const time = startAt + offset
            const done = checked.includes(id)
            const late = time <= now
            const checkboxId = `milestone-${id}`
            return (
              <tr key={id} className={done ? 'done' : id === nextId ? 'next' : undefined}>
                {onToggle && (
                  <td>
                    <input
                      id={checkboxId}
                      type="checkbox"
                      checked={done}
                      onChange={() => onToggle(id)}
                    />
                  </td>
                )}
                <th scope="row">
                  {onToggle ? <label htmlFor={checkboxId}>{action}</label> : action}
                  {description && <p className="muted description">{description}</p>}
                </th>
                <td className="numeric">
                  {at}
                  <div className="muted">{formatDuration(duration * DAY - offset)} left</div>
                </td>
                <td className="numeric">
                  <time dateTime={new Date(time).toISOString()}>{formatClock(time, now)}</time>
                  {!done && (
                    <div className={late ? 'countdown late' : 'countdown'}>
                      {late
                        ? `${formatDuration(now - time)} ago`
                        : `in ${formatDuration(time - now)}`}
                    </div>
                  )}
                </td>
                {names.map((name) => {
                  const amount = amounts[index]?.get(name) ?? 0
                  const isSet = resources?.some((r) => r.name === name)
                  return (
                    <td key={name} className={isSet ? 'amount' : 'amount carried'}>
                      {typeof amount === 'number' ? amount.toLocaleString() : amount}
                    </td>
                  )
                })}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
