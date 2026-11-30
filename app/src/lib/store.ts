// The person's answers and decisions, kept on the phone so a reload carries on
// where they left off. Nothing leaves the phone in this prototype.

import { useEffect, useReducer } from 'react'
import type { ContactId, SkillId } from '../data/choices'
import type { Gender, GuideId } from '../data/script'

export type Screen =
  | 'welcome'
  | 'gender'
  | 'pickGuide'
  | 'name'
  | 'age'
  | 'under18'
  | 'skills'
  | 'places'
  | 'jobs'
  | 'phone'
  | 'proof'
  | 'congrats'
  | 'contact'
  | 'done'

export type Places = {
  near: { radiusKm: number } | null
  town: boolean
  /** null: not chosen. []: any city. */
  cities: string[] | null
}

export type Proof = {
  workedBefore: boolean
  kind: 'photo' | 'video' | 'voice' | 'none'
  where?: string
  howLearned?: string
  fileName?: string
}

export type Application = { jobId: string; proof: Proof | null; at: number }

export type Seeker = {
  gender: Gender | null
  guide: GuideId
  guideChosenBy: 'default' | 'person'
  name: string
  age: number | null
  skills: SkillId[]
  otherSkill: string
  places: Places
  phone: string
  contact: ContactId | null
}

export type AppState = {
  screen: Screen
  seeker: Seeker
  decisions: Record<string, 'haan' | 'na'>
  applications: Application[]
  /** The job being applied for, between Haan and congratulations. */
  applyingFor: string | null
  /** The cards for this round, fixed when the round starts so "1 of 3" holds. */
  round: string[]
  /** Where a returning person left off; the welcome screen offers to carry on. */
  resume: Screen | null
  reports: string[]
}

export const EMPTY: AppState = {
  screen: 'welcome',
  seeker: {
    gender: null,
    guide: 'lakshmi',
    guideChosenBy: 'default',
    name: '',
    age: null,
    skills: [],
    otherSkill: '',
    places: { near: null, town: false, cities: null },
    phone: '',
    contact: null,
  },
  decisions: {},
  applications: [],
  applyingFor: null,
  round: [],
  resume: null,
  reports: [],
}

export type Action =
  | { type: 'go'; screen: Screen }
  | { type: 'seeker'; patch: Partial<Seeker> }
  | { type: 'round'; jobs: string[] }
  | { type: 'decide'; jobId: string; answer: 'haan' | 'na' }
  | { type: 'apply'; proof: Proof | null }
  | { type: 'report'; jobId: string }
  | { type: 'reset' }

function reducer(s: AppState, a: Action): AppState {
  switch (a.type) {
    case 'go':
      return { ...s, screen: a.screen }
    case 'seeker':
      return { ...s, seeker: { ...s.seeker, ...a.patch } }
    case 'round':
      return { ...s, round: a.jobs }
    case 'decide':
      return {
        ...s,
        decisions: { ...s.decisions, [a.jobId]: a.answer },
        applyingFor: a.answer === 'haan' ? a.jobId : s.applyingFor,
      }
    case 'apply':
      if (!s.applyingFor) return s
      return {
        ...s,
        applications: [...s.applications, { jobId: s.applyingFor, proof: a.proof, at: Date.now() }],
      }
    case 'report':
      return {
        ...s,
        reports: [...s.reports, a.jobId],
        decisions: { ...s.decisions, [a.jobId]: 'na' },
      }
    case 'reset':
      return EMPTY
  }
}

const KEY = 'saathi:v1'

function load(): AppState {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return EMPTY
    const saved = JSON.parse(raw) as AppState
    // Audio can't play until the person taps, so a reload always starts on the
    // welcome screen, which offers to carry on from where they were.
    const resume: Screen | null = saved.seeker?.name && saved.screen !== 'welcome' ? saved.screen : null
    return { ...EMPTY, ...saved, seeker: { ...EMPTY.seeker, ...saved.seeker }, screen: 'welcome', resume }
  } catch {
    return EMPTY
  }
}

export function useStore() {
  const [state, dispatch] = useReducer(reducer, undefined, load)
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      // private mode or storage full: the session still works, it just won't survive a reload
    }
  }, [state])
  return [state, dispatch] as const
}

export function forget() {
  try {
    localStorage.removeItem(KEY)
  } catch {
    // nothing stored
  }
}
