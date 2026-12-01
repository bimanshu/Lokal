// The guide's voice. One shared <audio> element plays every line, so once the
// first tap has unlocked it, later lines play without another tap on Android
// and iOS. The line being spoken is also the caption on screen (rule 2).

import { useEffect, useState, useSyncExternalStore } from 'react'
import type { Said } from '../data/script'

type State = {
  /** What the guide is saying, or last said. Shown as the caption. */
  caption: Said | null
  speaking: boolean
  muted: boolean
  /**
   * The guide is off (iteration 13): she says nothing, but her lines still
   * change, so the screen can show the question as a plain heading.
   */
  away: boolean
  /** Her one line as she goes up to the top bar, shown by her face there. */
  parting: Said | null
}

let state: State = { caption: null, speaking: false, muted: false, away: false, parting: null }
/** The lines of the latest speak(), so turning her off mid-sentence leaves the question on screen. */
let queue: Said[] = []
const listeners = new Set<() => void>()
const audio = typeof Audio !== 'undefined' ? new Audio() : null
let token = 0

/**
 * iPhones only play sound on a page once a tap has started some. "Start" does
 * that, but "Carry on" after a reload doesn't, so the lines after it could stay
 * silent. So the first tap anywhere plays 50ms of silence on the shared player,
 * which unlocks it for every line after. Once any line has played, it's done.
 */
const SILENCE = 'data:audio/wav;base64,UklGRrQBAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YZABAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA'
let unlocked = false
function unlock() {
  if (unlocked || !audio || !audio.paused) return
  unlocked = true
  audio.src = SILENCE
  audio.play().then(
    () => {
      // A line may have started in this same tap; only stop the silence.
      if (audio.currentSrc.startsWith('data:')) audio.pause()
    },
    (e: unknown) => {
      // Replaced by a real line in the same tap is fine; refused means try the next tap.
      if ((e as Error)?.name === 'NotAllowedError') unlocked = false
    },
  )
}
if (typeof window !== 'undefined') {
  // The events that count as a tap for sound: touchend and pointerup on phones,
  // mousedown and keydown on a laptop.
  for (const type of ['touchend', 'pointerup', 'mousedown', 'keydown']) {
    window.addEventListener(type, unlock, { capture: true, passive: true })
  }
}

function set(next: Partial<State>) {
  state = { ...state, ...next }
  listeners.forEach((l) => l())
}

function playOne(src: string, my: number, evenIfAway = false): Promise<void> {
  return new Promise((resolve) => {
    if (!audio || state.muted || (state.away && !evenIfAway) || my !== token) return resolve()
    const done = () => {
      audio.removeEventListener('ended', done)
      audio.removeEventListener('error', done)
      audio.removeEventListener('pause', onPause)
      resolve()
    }
    const onPause = () => {
      if (!audio.ended) done()
    }
    audio.addEventListener('ended', done)
    audio.addEventListener('error', done)
    audio.addEventListener('pause', onPause)
    audio.src = src
    audio.currentTime = 0
    // A refused play (no tap yet, or the file is missing) just moves on: the
    // caption is still on screen, so nothing depends on the audio working.
    audio.play().then(() => {
      unlocked = true
    }, done)
  })
}

/**
 * Say one or more lines in order. Resolves when the last one ends, or at once
 * if something else interrupts.
 */
export async function speak(lines: Said | Said[]): Promise<boolean> {
  const list = Array.isArray(lines) ? lines : [lines]
  queue = list
  if (state.away) {
    // She's off: show where the screen has got to, silently, and leave her
    // goodbye playing if it still is.
    if (list.length) set({ caption: list[list.length - 1], speaking: false })
    return true
  }
  const my = ++token
  audio?.pause()
  for (const line of list) {
    if (my !== token) return false
    set({ caption: line, speaking: !state.muted })
    await playOne(line.audio, my)
  }
  if (my === token) set({ speaking: false })
  return my === token
}

/** Show a caption without speaking, e.g. when a line was already heard. */
export function showCaption(line: Said) {
  queue = [line]
  token++
  audio?.pause()
  set({ caption: line, speaking: false })
}

/** Play a short clip (a picture's label) without changing the caption. */
export function playClip(src: string): Promise<void> {
  if (state.away) return Promise.resolve()
  const my = ++token
  audio?.pause()
  set({ speaking: false })
  return playOne(src, my)
}

export function hush() {
  token++
  audio?.pause()
  if (state.speaking) set({ speaking: false })
}

export function replay() {
  if (state.caption) speak(state.caption)
}

export function setMuted(muted: boolean) {
  if (muted) hush()
  set({ muted })
}

/**
 * Turn the guide off or back on (iteration 13). Off, she stops at once, and
 * the question she was asking stays on screen. The sound setting is kept for
 * when she's back.
 */
export function setAway(away: boolean) {
  if (away === state.away) return
  if (away) {
    token++
    audio?.pause()
    set({ away, speaking: false, caption: queue[queue.length - 1] ?? state.caption })
  } else {
    set({ away, parting: null })
  }
}

/**
 * Her one line as she goes (iteration 13): it plays even though she's off, and
 * shows by her face in the top bar, so the screen's heading keeps the question.
 * It stays long enough to read whether or not there's a recording yet.
 */
export async function goodbye(line: Said) {
  const my = ++token
  audio?.pause()
  set({ speaking: false, parting: line })
  const started = Date.now()
  await playOne(line.audio, my, true)
  const left = Math.max(1500, 5000 - (Date.now() - started))
  setTimeout(() => {
    if (state.parting === line) set({ parting: null })
  }, left)
}

export function useVoice(): State {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    () => state,
    () => state,
  )
}

/**
 * How far through a line the voice is, 0 to 1, for the subtitles' fill
 * (iteration 17). Follows the shared <audio> on every animation frame while
 * `src` is the one playing; null whenever it isn't, so the caller shows the
 * whole line as said.
 */
export function useLineProgress(src: string | null): number | null {
  const [progress, setProgress] = useState<number | null>(null)
  useEffect(() => {
    if (!src || !audio) {
      setProgress(null)
      return
    }
    let raf = 0
    const tick = () => {
      // This line is loaded and hasn't ended or failed (a line with no recording
      // yet fails at once, and must never be left grey).
      const live = decodeURI(audio.src).endsWith(src) && !audio.ended && !audio.error
      const d = audio.duration
      const p = !live ? null : d > 0 && Number.isFinite(d) ? Math.min(1, audio.currentTime / d) : 0
      // Two decimals is plenty, and saves a render on most frames.
      setProgress((old) => (p === null ? null : old !== null && Math.abs(old - p) < 0.01 ? old : p))
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [src])
  return src ? progress : null
}

/** Warm the cache for a guide's lines so they play at once on patchy data. */
export function prefetch(srcs: string[]) {
  if (typeof fetch === 'undefined') return
  const run = async () => {
    for (const src of srcs) {
      try {
        await fetch(src, { priority: 'low' } as RequestInit)
      } catch {
        // offline: the service worker or the next attempt will fill it in
      }
    }
  }
  if ('requestIdleCallback' in window) window.requestIdleCallback(() => void run())
  else setTimeout(() => void run(), 1200)
}
