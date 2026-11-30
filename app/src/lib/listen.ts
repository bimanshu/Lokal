// Listening, through the browser's speech recognition in the person's language
// (hi-IN or gu-IN). Chrome on Android supports both. Where it isn't available, or the mic is refused,
// every screen falls back to tapping and typing (APP_HANDOFF section 9).

import { useCallback, useEffect, useRef, useState } from 'react'
import { SPEECH_LANG, type Lang } from './i18n'
import { hush } from './voice'

type Rec = {
  lang: string
  interimResults: boolean
  maxAlternatives: number
  continuous: boolean
  start(): void
  stop(): void
  abort(): void
  onresult: ((e: RecEvent) => void) | null
  onerror: ((e: { error: string }) => void) | null
  onend: (() => void) | null
}
type RecEvent = {
  resultIndex: number
  results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }>
}

function getCtor(): (new () => Rec) | null {
  if (typeof window === 'undefined') return null
  const w = window as unknown as { SpeechRecognition?: new () => Rec; webkitSpeechRecognition?: new () => Rec }
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null
}

export const canListen = getCtor() !== null

export type ListenState = 'idle' | 'listening' | 'thinking'
export type Miss = 'nothing' | 'denied' | 'error'

let micDenied = false
/** Network errors in a row. Brave, for one, has the API but blocks the speech service, so every try fails this way. */
let networkFails = 0
let speechLang = SPEECH_LANG.hi

/** Called when the person's language changes. */
export function setListenLang(lang: Lang) {
  speechLang = SPEECH_LANG[lang]
}

export function useListen() {
  const [state, setState] = useState<ListenState>('idle')
  const [interim, setInterim] = useState('')
  const rec = useRef<Rec | null>(null)

  useEffect(
    () => () => {
      rec.current?.abort()
    },
    [],
  )

  const stop = useCallback(() => {
    rec.current?.stop()
  }, [])

  const start = useCallback((onHeard: (alternatives: string[]) => void, onMiss: (why: Miss) => void) => {
    const Ctor = getCtor()
    if (!Ctor || micDenied) {
      onMiss('denied')
      return
    }
    hush()
    rec.current?.abort()
    const r = new Ctor()
    rec.current = r
    r.lang = speechLang
    r.interimResults = true
    r.maxAlternatives = 3
    r.continuous = false

    let finals: string[] = []
    // What was heard most recently, final or not. Safari on iPhone often ends
    // without marking anything final, and Chrome does too when the person taps
    // to stop, so this is used when no final result came.
    let lastHeard = ''
    let failed: Miss | null = null

    r.onresult = (e) => {
      let live = ''
      for (let i = 0; i < e.results.length; i++) {
        const res = e.results[i]
        if (res.isFinal) {
          finals = Array.from({ length: res.length }, (_, k) => res[k].transcript.trim()).filter(Boolean)
          live = finals[0] ?? ''
        } else {
          live += res[0].transcript
        }
      }
      if (live.trim()) lastHeard = live.trim()
      setInterim(live)
    }
    r.onerror = (e) => {
      // Speech can't work here at all: the mic is refused, the browser blocks
      // the service, or it can't hear this language. Hide the mic and let the
      // screen fall back to tapping and typing, instead of "say it again".
      if (['not-allowed', 'service-not-allowed', 'language-not-supported', 'audio-capture'].includes(e.error)) {
        micDenied = true
        failed = 'denied'
      } else if (e.error === 'network') {
        // Patchy data gets one retry; a second network failure in a row means
        // the service is blocked (as in Brave), so stop offering the mic.
        networkFails += 1
        if (networkFails >= 2) micDenied = true
        failed = micDenied ? 'denied' : 'error'
      } else if (e.error === 'no-speech' || e.error === 'aborted') {
        failed = 'nothing'
      } else {
        failed = 'error'
      }
    }
    r.onend = () => {
      rec.current = null
      if (!finals.length && lastHeard && !failed) finals = [lastHeard]
      if (finals.length) networkFails = 0
      if (finals.length) {
        setState('thinking')
        // A short pause so the person sees what was heard before the guide answers.
        setTimeout(() => {
          setState('idle')
          setInterim('')
          onHeard(finals)
        }, 450)
      } else {
        setState('idle')
        setInterim('')
        onMiss(failed ?? 'nothing')
      }
    }

    setInterim('')
    setState('listening')
    try {
      r.start()
    } catch {
      setState('idle')
      onMiss('error')
    }
  }, [])

  return { state, interim, start, stop, supported: canListen && !micDenied }
}
