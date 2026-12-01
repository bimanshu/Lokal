// Interface icons: one set, a 2px stroke to match the medium-weight text
// beside them, coloured with currentColor so state comes from CSS.

import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement>

function Svg({ children, ...p }: P) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...p}
    >
      {children}
    </svg>
  )
}

export const Back = (p: P) => (
  <Svg {...p}>
    <path d="M15 5l-7 7 7 7" />
  </Svg>
)

export const Forward = (p: P) => (
  <Svg {...p}>
    <path d="M9 5l7 7-7 7" />
  </Svg>
)

export const More = (p: P) => (
  <Svg fill="currentColor" stroke="none" {...p}>
    <circle cx="5" cy="12" r="2.1" />
    <circle cx="12" cy="12" r="2.1" />
    <circle cx="19" cy="12" r="2.1" />
  </Svg>
)

export const Backspace = (p: P) => (
  <Svg {...p}>
    <path d="M20 5H9l-6 7 6 7h11a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1z" />
    <path d="M12.5 9.5l5 5M17.5 9.5l-5 5" />
  </Svg>
)

export const Mic = (p: P) => (
  <Svg {...p}>
    <rect x="9" y="3" width="6" height="11" rx="3" />
    <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7" />
  </Svg>
)

export const Stop = (p: P) => (
  <Svg {...p}>
    <rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor" stroke="none" />
  </Svg>
)

export const Keyboard = (p: P) => (
  <Svg {...p}>
    <rect x="2.5" y="6" width="19" height="12" rx="2.5" />
    <path d="M6.5 10h.01M10 10h.01M14 10h.01M17.5 10h.01M6.5 14h.01M17.5 14h.01M9.5 14h5" />
  </Svg>
)

export const Replay = (p: P) => (
  <Svg {...p}>
    <path d="M4 12a8 8 0 1 0 2.4-5.7" />
    <path d="M4 4v4.5h4.5" />
    <path d="M10.5 9.5v5l4-2.5z" fill="currentColor" strokeWidth={1.5} />
  </Svg>
)

export const Speaker = (p: P) => (
  <Svg {...p}>
    <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" strokeWidth={1.5} />
    <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" />
  </Svg>
)

export const SpeakerOff = (p: P) => (
  <Svg {...p}>
    <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" strokeWidth={1.5} />
    <path d="M16 9.5l5 5M21 9.5l-5 5" />
  </Svg>
)

/** A speech bubble, struck through: the guide turned off (iteration 13). */
export const BubbleOff = (p: P) => (
  <Svg {...p}>
    <path d="M7.5 5.5H18a2.5 2.5 0 0 1 2.5 2.5v7a2.5 2.5 0 0 1-1.6 2.3M14.5 17.5H10l-4.5 3.5v-3.5h-1A2.5 2.5 0 0 1 2 15V8a2.5 2.5 0 0 1 1.4-2.2" />
    <path d="M3 3l18 18" />
  </Svg>
)

export const Check = (p: P) => (
  <Svg strokeWidth={3} {...p}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </Svg>
)

export const VerifiedSeal = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...p}>
    <path
      fill="currentColor"
      d="M12 2l2.4 1.7 2.9-.2 1 2.7 2.5 1.5-.6 2.9 1.2 2.6-2 2.1-.2 2.9-2.8.8-1.6 2.4-2.8-.9-2.8.9-1.6-2.4-2.8-.8-.2-2.9-2-2.1 1.2-2.6-.6-2.9 2.5-1.5 1-2.7 2.9.2z"
    />
    <path d="M8 12.3l2.7 2.7L16.2 9.5" fill="none" stroke="#fff" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const Pin = (p: P) => (
  <Svg {...p}>
    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
    <circle cx="12" cy="10" r="2.3" />
  </Svg>
)

export const Clock = (p: P) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </Svg>
)

export const Home = (p: P) => (
  <Svg {...p}>
    <path d="M4 11l8-6.5 8 6.5M6 9.5V20h12V9.5" />
    <path d="M10 20v-5h4v5" />
  </Svg>
)

export const Pencil = (p: P) => (
  <Svg {...p}>
    <path d="M14.5 5.5l4 4M4 20l1-4.5L15.5 5a1.4 1.4 0 0 1 2 0l1.5 1.5a1.4 1.4 0 0 1 0 2L8.5 19z" />
  </Svg>
)

export const Share = (p: P) => (
  <Svg {...p}>
    <path d="M12 15V3.5M7.5 8L12 3.5 16.5 8" />
    <path d="M6 12H5v8h14v-8h-1" />
  </Svg>
)

export const Flag = (p: P) => (
  <Svg {...p}>
    <path d="M5 21V4M5 4h11l-2 4 2 4H5" />
  </Svg>
)

export const Person = (p: P) => (
  <Svg {...p}>
    <circle cx="12" cy="8" r="3.8" />
    <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" />
  </Svg>
)

/** A four-point sparkle for the congratulations (iteration 08). Filled, no stroke. */
export const Sparkle = (p: P) => (
  <Svg stroke="none" {...p}>
    <path
      d="M12 2C12.8 8.2 15.8 11.2 22 12C15.8 12.8 12.8 15.8 12 22C11.2 15.8 8.2 12.8 2 12C8.2 11.2 11.2 8.2 12 2Z"
      fill="currentColor"
    />
  </Svg>
)

export const Close = (p: P) => (
  <Svg {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Svg>
)

export const Room = (p: P) => (
  <Svg {...p}>
    <path d="M3 18v-6.5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2V18M3 15h18M3 18v2M21 18v2" />
    <path d="M6 9.5V7.5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 12 7.5v2" />
  </Svg>
)

export const Arrow = (p: P) => (
  <Svg {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Svg>
)
