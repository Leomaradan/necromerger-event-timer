import type { Milestone, Resource } from '../types'

/** Names of all resources used by the milestones, in order of first appearance. */
export function resourceNames(milestones: Milestone[]): string[] {
  return [...new Set(milestones.flatMap((m) => m.resources?.map((r) => r.name) ?? []))]
}

/**
 * Amount of every resource at each milestone. A resource that a milestone does
 * not mention keeps its previous amount, or 0 if it has none yet.
 */
export function resourceAmounts(milestones: Milestone[]): Map<string, Resource['amount']>[] {
  let current = new Map<string, Resource['amount']>(resourceNames(milestones).map((n) => [n, 0]))
  return milestones.map(({ resources = [] }) => {
    current = new Map(current)
    for (const { name, amount } of resources) current.set(name, amount)
    return current
  })
}
