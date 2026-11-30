// Which cards to show, per APP_HANDOFF section 10's rules for version one:
// verified employers only, a matching skill, a place that fits, nothing already
// answered, nearest first.

import { JOBS, type Job } from '../data/jobs'
import type { Places, Seeker } from './store'

/** How far "my town" reaches, for sample jobs that only carry a distance. */
const TOWN_KM = 15

function fits(job: Job, places: Places): boolean {
  if (job.city) {
    if (places.cities === null) return false
    return places.cities.length === 0 || places.cities.includes(job.city)
  }
  const km = job.distanceKm ?? Infinity
  if (places.near && km <= places.near.radiusKm) return true
  if (places.town && km <= TOWN_KM) return true
  return false
}

export function recommend(seeker: Seeker, decisions: Record<string, string>): Job[] {
  return JOBS.filter((j) => j.badges.includes('verified'))
    .filter((j) => seeker.skills.includes(j.skill))
    .filter((j) => fits(j, seeker.places))
    .filter((j) => !decisions[j.id])
    .sort((a, b) => (a.distanceKm ?? 1000) - (b.distanceKm ?? 1000))
}

export function jobById(id: string | null): Job | undefined {
  return JOBS.find((j) => j.id === id)
}
