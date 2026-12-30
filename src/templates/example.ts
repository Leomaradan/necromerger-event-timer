import type { EventTemplate } from '../types'

/** Placeholder data, only listed by the dev server. Copy this file to add a template. */
export const example: EventTemplate = {
  id: 'example',
  name: 'Example event',
  duration: 3,
  description: 'Placeholder data showing the template format.',
  milestones: [
    {
      id: 'buy-x',
      at: '00:30',
      action: 'Buy X',
      resources: [{ name: 'Resource A', amount: 100 }],
    },
    {
      id: 'collect',
      at: '12:25',
      action: 'Collect resources',
      resources: [
        { name: 'Resource A', amount: 2500 },
        { name: 'Resource B', amount: '10-12' },
      ],
      description: 'Optional description of this step.',
    },
    { id: 'finish', at: '36:00', action: 'Claim the final reward' },
  ],
}
