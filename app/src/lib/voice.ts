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
}

let state: State = { caption: null, speaking: false, muted: false }
const listeners = new Set<() => void>()
const audio = typeof Audio !== 'undefined' ? new Audio() : null
let token = 0

function set(next: Partial<State>) {
  state = { ...state, ...next }
  listeners.forEach((l) => l())
}

function playOne(src: string, my: number): Promise<void> {
  return new Promise((resolve) => {
    if (!audio || state.muted || my !== token) return resolve()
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
    audio.play().catch(done)
  })
}

/**
 * Say one or more lines in order. Resolves when the last one ends, or at once
 * if something else interrupts.
 */
export async function speak(lines: Said | Said[]): Promise<boolean> {
  const list = Array.isArray(lines) ? lines : [lines]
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
  token++
  audio?.pause()
  set({ caption: line, speaking: false })
}

/** Play a short clip (a picture's label) without changing the caption. */
export function playClip(src: string): Promise<void> {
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
