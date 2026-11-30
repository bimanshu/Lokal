import { createContext, useContext, useEffect, useRef, type Dispatch } from 'react'
import { say, type LineId, type Said } from '../data/script'
import type { Action, AppState, Screen } from './store'
import { speak, useVoice } from './voice'

export type App = {
  state: AppState
  dispatch: Dispatch<Action>
  go: (screen: Screen) => void
  back: () => void
  openMenu: () => void
}

export const AppContext = createContext<App | null>(null)

export function useApp(): App {
  const app = useContext(AppContext)
  if (!app) throw new Error('useApp outside the app')
  return app
}

/** The current guide's version of a line. */
export function useLine() {
  const { state } = useApp()
  return (id: LineId) => say(id, state.seeker.guide)
}

/**
 * Speak a screen's opening lines when it appears, unless they're already
 * playing (the Start tap begins the first screen's lines itself, so the audio
 * is unlocked inside that tap).
 */
export function useIntro(lines: Said[], key: string = '') {
  const voice = useVoice()
  const said = useRef('')
  useEffect(() => {
    const sig = lines.map((l) => l.audio).join('|') + key
    if (said.current === sig) return
    said.current = sig
    const alreadyPlaying = voice.speaking && lines.some((l) => l.audio === voice.caption?.audio)
    if (!alreadyPlaying && lines.length) void speak(lines)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])
}
