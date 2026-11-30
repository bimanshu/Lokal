import { createContext, useContext, useEffect, useRef, type Dispatch } from 'react'
import { say, type LineId, type Said } from '../data/script'
import { pick, type Lang } from './i18n'
import type { Action, AppState, Screen } from './store'
import { speak, useVoice } from './voice'

export type App = {
  state: AppState
  dispatch: Dispatch<Action>
  go: (screen: Screen) => void
  back: () => void
  /** Go back through history to the last visit of a screen, e.g. the shelf after applying. */
  backTo: (screen: Screen) => void
  openMenu: () => void
}

export const AppContext = createContext<App | null>(null)

export function useApp(): App {
  const app = useContext(AppContext)
  if (!app) throw new Error('useApp outside the app')
  return app
}

/** The person's language. */
export function useLang(): Lang {
  return useApp().state.seeker.lang
}

/** Pick the words for the person's language: t('हिंदी', 'ગુજરાતી', 'English'). */
export function useT() {
  const lang = useLang()
  return (hi: string, gu: string, en: string) => pick(lang, hi, gu, en)
}

/** The current guide's version of a line, in the person's language. */
export function useLine() {
  const { state } = useApp()
  return (id: LineId) => say(id, state.seeker.guide, state.seeker.lang)
}

/**
 * Speak a screen's opening lines when it appears, unless they're already
 * playing (the Start tap begins the first screen's lines itself, so the audio
 * is unlocked inside that tap). They're said again when the language changes,
 * so switching language is heard straight away.
 */
export function useIntro(lines: Said[], key: string = '') {
  const voice = useVoice()
  const lang = useLang()
  const said = useRef('')
  useEffect(() => {
    const sig = lines.map((l) => l.audio).join('|') + key
    if (said.current === sig) return
    said.current = sig
    const alreadyPlaying = voice.speaking && lines.some((l) => l.audio === voice.caption?.audio)
    if (!alreadyPlaying && lines.length) void speak(lines)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, lang])
}
