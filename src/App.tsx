import { PlanView } from './components/PlanView'
import { RunView } from './components/RunView'
import { TemplateList } from './components/TemplateList'
import { useHashRoute } from './hooks/useHashRoute'
import { useNow } from './hooks/useNow'
import { useRuns } from './hooks/useRuns'
import { templates } from './templates'

export function App() {
  const templateId = useHashRoute()
  const now = useNow()
  const { runs, start, stop, toggle } = useRuns()

  const template = templates.find((t) => t.id === templateId)
  if (!template) {
    return (
      <main>
        <h1>NecroMerger Event Timer</h1>
        <TemplateList templates={templates} runs={runs} />
      </main>
    )
  }

  const run = runs[template.id]
  return (
    <main>
      <a href="#/">← All events</a>
      <h1>{template.name}</h1>
      {template.description && <p>{template.description}</p>}
      {run ? (
        <RunView
          template={template}
          run={run}
          now={now}
          onToggle={(milestoneId) => toggle(template.id, milestoneId)}
          onStop={() => stop(template.id)}
        />
      ) : (
        <PlanView
          key={template.id}
          template={template}
          now={now}
          onStart={(startedAt) => start(template.id, startedAt)}
        />
      )}
    </main>
  )
}
