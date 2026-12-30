import type { EventTemplate, Runs } from '../types'

interface Props {
  templates: EventTemplate[]
  runs: Runs
}

export function TemplateList({ templates, runs }: Props) {
  if (templates.length === 0) return <p className="muted">No event templates yet.</p>

  return (
    <ul className="cards">
      {templates.map((template) => {
        const run = runs[template.id]
        const total = template.milestones.length
        const done = template.milestones.filter((m) => run?.checked.includes(m.id)).length
        return (
          <li key={template.id}>
            <a className="card" href={`#/${template.id}`}>
              <h2>{template.name}</h2>
              {template.description && <p>{template.description}</p>}
              <p className="muted">
                {run ? `In progress: ${done} of ${total} done` : `${total} milestones`}
              </p>
            </a>
          </li>
        )
      })}
    </ul>
  )
}
