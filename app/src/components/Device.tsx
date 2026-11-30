// An Android phone around the app, for showing it on a laptop or a projector
// (presentation only). The frame appears only on a wide screen with a mouse or
// trackpad. On a phone these wrappers are `display: contents` and the app is
// full screen as before (see "Device frame" in app.css).
//
// The screen is the containing block for the app's fixed dock and its own
// scroll area, so the dock stays on the phone's screen and pages scroll inside
// it. The whole phone scales down to fit shorter windows.

import { useEffect, useRef, useState, type ReactNode } from 'react'

/** The phone's screen in CSS pixels, and the bezel around it (keep in step with app.css). */
const SCREEN_W = 384
const SCREEN_H = 832
const BEZEL = 12
const MARGIN = 48

function clock() {
  const d = new Date()
  const h = d.getHours() % 12 || 12
  return `${h}:${String(d.getMinutes()).padStart(2, '0')}`
}

export function Device({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [time, setTime] = useState(clock)

  useEffect(() => {
    const id = window.setInterval(() => setTime(clock()), 15_000)
    return () => window.clearInterval(id)
  }, [])

  // Scale the whole phone to fit the window, never above its real size.
  useEffect(() => {
    function fit() {
      const k = Math.min(
        1,
        (window.innerHeight - MARGIN) / (SCREEN_H + 2 * BEZEL),
        (window.innerWidth - MARGIN) / (SCREEN_W + 2 * BEZEL),
      )
      ref.current?.style.setProperty('--device-zoom', String(Math.max(0.5, k)))
    }
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  return (
    <div className="device" ref={ref}>
      <div className="device__screen">
        <div className="device__status" aria-hidden="true">
          <span className="device__time">{time}</span>
          <span className="device__camera" />
          <span className="device__icons">
            <svg viewBox="0 0 16 16" width="15" height="15">
              <path d="M1 13h2v2H1zM5 10h2v5H5zM9 7h2v8H9zM13 3h2v12h-2z" fill="currentColor" />
            </svg>
            <svg viewBox="0 0 16 16" width="15" height="15">
              <path
                d="M8 14.5 15.6 5A12 12 0 0 0 .4 5z"
                fill="currentColor"
              />
            </svg>
            <svg viewBox="0 0 24 12" width="24" height="12">
              <rect x="0.75" y="0.75" width="20" height="10.5" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <rect x="2.75" y="2.75" width="13" height="6.5" rx="1.25" fill="currentColor" />
              <rect x="22" y="4" width="1.75" height="4" rx="0.75" fill="currentColor" />
            </svg>
          </span>
        </div>
        <div className="device__scroll">{children}</div>
        <span className="device__gesture" aria-hidden="true" />
      </div>
    </div>
  )
}

/** Back to the top of the page, whether the window scrolls (a phone) or the frame does. */
export function scrollToTop() {
  window.scrollTo(0, 0)
  document.querySelector('.device__scroll')?.scrollTo(0, 0)
}
