// The person's answers and decisions, kept on the phone so a reload carries on
// where they left off. Nothing leaves the phone in this prototype.

import { useEffect, useReducer } from 'react'
import type { ContactId, SkillId } from '../data/choices'
import type { Gender, GuideId } from '../data/script'
import { defaultLang, type Lang } from './i18n'
import { forgetAccounts } from './accounts'

export type Screen =
  | 'welcome'
  | 'gender'
  | 'pickGuide'
  | 'name'
  | 'age'
  | 'under18'
  | 'skills'
  | 'places'
  /** The shelf of matching jobs (iteration 04). */
  | 'jobs'
  /** One job, full screen, opened from the shelf. */
  | 'job'
  | 'phone'
  /** Sign in or create an account: a 4-digit PIN after the phone number (iterations 12 and 14). */
  | 'pin'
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
  /** The language the guide speaks and the screens show (iteration 05). */
  lang: Lang
  gender: Gender | null
  guide: GuideId
  guideChosenBy: 'default' | 'person'
  /**
   * The person turned the guide off (iteration 13): she waits as a face in the
   * top bar until they tap it. Remembered until it's changed; starting again
   * brings her back.
   */
  guideOff: boolean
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
  /** The job being applied for, from Haan until the optional proof is done. */
  applyingFor: string | null
  /** The jobs on the shelf for this round, fixed when the round starts. */
  round: string[]
  /** The job open as a full-screen card. */
  openJob: string | null
  /** Where a returning person left off; the welcome screen offers to carry on. */
  resume: Screen | null
  reports: string[]
  /** The number given at the first Haan, until its PIN is made or entered. */
  pendingPhone: string
}

export const EMPTY: AppState = {
  screen: 'welcome',
  seeker: {
    lang: defaultLang(),
    gender: null,
    guide: 'lakshmi',
    guideChosenBy: 'default',
    guideOff: false,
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
  openJob: null,
  resume: null,
  reports: [],
  pendingPhone: '',
}

export type Action =
  | { type: 'go'; screen: Screen }
  | { type: 'seeker'; patch: Partial<Seeker> }
  | { type: 'round'; jobs: string[] }
  | { type: 'open'; jobId: string | null }
  | { type: 'decide'; jobId: string; answer: 'haan' | 'na' }
  /** Haan plus a phone number: the application is complete (iteration 01). */
  | { type: 'apply' }
  /** Optional proof of skill, added to the application afterwards. */
  | { type: 'proof'; proof: Proof }
  | { type: 'report'; jobId: string }
  | { type: 'pendingPhone'; phone: string }
  | { type: 'reset' }

function reducer(s: AppState, a: Action): AppState {
  switch (a.type) {
    case 'go':
      return { ...s, screen: a.screen }
    case 'seeker':
      return { ...s, seeker: { ...s.seeker, ...a.patch } }
    case 'round':
      return { ...s, round: a.jobs }
    case 'open':
      return { ...s, openJob: a.jobId }
    case 'decide':
      return {
        ...s,
        decisions: { ...s.decisions, [a.jobId]: a.answer },
        applyingFor: a.answer === 'haan' ? a.jobId : s.applyingFor,
      }
    case 'apply':
      if (!s.applyingFor || s.applications.some((x) => x.jobId === s.applyingFor)) return s
      return {
        ...s,
        applications: [...s.applications, { jobId: s.applyingFor, proof: null, at: Date.now() }],
      }
    case 'proof':
      return {
        ...s,
        applications: s.applications.map((x) => (x.jobId === s.applyingFor ? { ...x, proof: a.proof } : x)),
      }
    case 'report':
      return {
        ...s,
        reports: [...s.reports, a.jobId],
        decisions: { ...s.decisions, [a.jobId]: 'na' },
      }
    case 'pendingPhone':
      return { ...s, pendingPhone: a.phone }
    case 'reset':
      // The language is a preference, not personal data, so it stays.
      return { ...EMPTY, seeker: { ...EMPTY.seeker, lang: s.seeker.lang } }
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
  forgetAccounts()
}
