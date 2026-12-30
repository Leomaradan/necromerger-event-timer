import type { EventTemplate } from '../types'
import { siblingRivalry } from './siblingRivalry'

/** Every template of the app, in display order. Register new ones here. */
export const templates: EventTemplate[] = [...(import.meta.env.DEV ? [siblingRivalry] : [])]
