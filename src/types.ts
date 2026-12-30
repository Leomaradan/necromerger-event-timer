export interface Resource {
  name: string
  /** A number, or free text such as "2-3" or "max". */
  amount: number | string
}

export interface Milestone {
  /** Unique within the template. Saved progress refers to it, so keep it stable. */
  id: string
  /** Time since the start of the event, as "HH:MM". Hours may exceed 23 ("36:00"). */
  at: string
  /** What to do, e.g. "Buy X". */
  action: string
  /**
   * Resources the player should have at this point. Any resource left out keeps
   * its amount from the previous milestones, or 0.
   */
  resources?: Resource[]
  /** Extra details, shown in small text under the action. */
  description?: string
}

export interface EventTemplate {
  /** Unique. Used in the URL and in saved progress, so keep it stable. */
  id: string
  name: string
  /** Length of the event, in days. */
  duration: number
  description?: string
  milestones: Milestone[]
}

export interface EventRun {
  /** Epoch milliseconds. May be in the future for a scheduled start. */
  startedAt: number
  /** Ids of the checked milestones. */
  checked: string[]
}

/** The current run of each template, by template id. */
export type Runs = Record<string, EventRun>
