// Picture choices, drawn in the guides' style: flat colour, thick navy
// outlines (#1F1446), a warm round backdrop. They're decorative next to their
// Hindi and English labels, so they're hidden from screen readers.

import type { ReactNode } from 'react'

const N = '#1f1446' // navy outline
const Y = '#fdb100'
const O = '#fd5c05'
const P = '#e8467c'
const T = '#18a99d'
const S = '#e0a47a' // skin
const S2 = '#c98a5e'
const L = '#fff3d6' // cream
const W = '#ffffff'
const G = '#cfcae0' // metal
const SKY = '#cdebf5' // glass
const BOX = '#e9b872'
const BOX2 = '#d79c4f'
const BOX3 = '#f3cf94'
const WATER = '#4fa8e0'
const GREEN = '#2dbe60'

function Pic({ children, bg = '#fff1d6' }: { children: ReactNode; bg?: string }) {
  return (
    <svg className="picture" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <circle cx="32" cy="32" r="30" fill={bg} />
      <g stroke={N} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
        {children}
      </g>
    </svg>
  )
}

/** A thick stroke with a navy outline: draw it twice. */
function Rod({ d, color, w = 5 }: { d: string; color: string; w?: number }) {
  return (
    <>
      <path d={d} fill="none" stroke={N} strokeWidth={w + 5} />
      <path d={d} fill="none" stroke={color} strokeWidth={w} />
    </>
  )
}

const pictures: Record<string, () => ReactNode> = {
  tailoring: () => (
    <Pic>
      <rect x="18" y="38" width="24" height="6" rx="2" fill={Y} />
      <rect x="21" y="20" width="18" height="18" fill={P} />
      <path d="M21 26h18M21 31h18" strokeWidth={1.8} />
      <rect x="18" y="14" width="24" height="6" rx="2" fill={Y} />
      <path d="M39 30c8 0 10 8 6 14" fill="none" stroke={P} strokeWidth={2.4} />
      <Rod d="M44 52L52 12" color={G} w={2.4} />
      <circle cx="51" cy="16" r="1.2" fill={W} stroke="none" />
    </Pic>
  ),
  cooking: () => (
    <Pic>
      <path d="M22 20c-3-4 3-6 0-10M32 20c-3-4 3-6 0-10M42 20c-3-4 3-6 0-10" fill="none" />
      <path d="M13 31h38v4a14 13 0 0 1-14 13H27a14 13 0 0 1-14-13z" fill={O} />
      <rect x="10" y="26" width="44" height="6" rx="3" fill={Y} />
      <path d="M10 33c-4 0-5 4-2 5M54 33c4 0 5 4 2 5" fill="none" />
      <path d="M22 38c2 3 6 4 10 4" fill="none" stroke={L} strokeWidth={2} />
    </Pic>
  ),
  cleaning: () => (
    <Pic>
      <path d="M17 29c0-11 22-11 22 0" fill="none" />
      <path d="M15 30h26l-3 20H18z" fill={T} />
      <rect x="13" y="27" width="30" height="5" rx="2.5" fill={W} />
      <Rod d="M50 8l-3 30" color={Y} w={3} />
      <path d="M40 38h13l4 16H37z" fill={Y} />
      <path d="M43 41l-2 12M47 41v12M51 41l2 12" strokeWidth={1.6} />
      <rect x="41" y="35" width="11" height="5" rx="2" fill={O} />
    </Pic>
  ),
  shop: () => (
    <Pic>
      <rect x="13" y="26" width="38" height="26" fill={W} />
      <rect x="18" y="33" width="28" height="19" fill={L} />
      <path d="M18 40h28" strokeWidth={2} />
      <circle cx="23" cy="36.5" r="2" fill={P} />
      <circle cx="29" cy="36.5" r="2" fill={T} />
      <rect x="34" y="34" width="4" height="5" rx="1" fill={O} strokeWidth={1.8} />
      <rect x="40" y="34" width="4" height="5" rx="1" fill={Y} strokeWidth={1.8} />
      <rect x="21" y="43" width="6" height="7" rx="1" fill={BOX} strokeWidth={1.8} />
      <rect x="31" y="43" width="12" height="7" rx="1" fill={T} strokeWidth={1.8} />
      <path d="M10 16h44v8H10z" fill={O} />
      <path d="M17.3 16v8M24.7 16v8M32 16v8M39.3 16v8M46.7 16v8" stroke={Y} strokeWidth={3.4} strokeLinecap="butt" />
      <path d="M10 16h44v8H10z" fill="none" />
      <path d="M10 24a3.7 3.7 0 0 0 7.3 0 3.7 3.7 0 0 0 7.4 0 3.7 3.7 0 0 0 7.3 0 3.7 3.7 0 0 0 7.3 0 3.7 3.7 0 0 0 7.4 0 3.7 3.7 0 0 0 7.3 0" fill={O} />
    </Pic>
  ),
  driving: () => (
    <Pic>
      <circle cx="32" cy="32" r="20" fill={Y} />
      <circle cx="32" cy="32" r="13.5" fill={L} />
      <path d="M18.5 30.5h27v4h-27z" fill={Y} />
      <path d="M30 34h4v13.5h-4z" fill={Y} />
      <circle cx="32" cy="32.5" r="5.5" fill={O} />
    </Pic>
  ),
  delivery: () => (
    <Pic>
      <path d="M4 30h7M2 37h9M5 44h6" fill="none" strokeWidth={2.2} />
      <path d="M15 26l18 8v20l-18-8z" fill={BOX} />
      <path d="M33 34l18-8v20l-18 8z" fill={BOX2} />
      <path d="M15 26l18-8 18 8-18 8z" fill={BOX3} />
      <path d="M24 22l18 8v6" fill="none" stroke={Y} strokeWidth={3} />
      <path d="M24 22l18 8v6" fill="none" strokeWidth={1.4} />
    </Pic>
  ),
  warehouse: () => (
    <Pic>
      <rect x="9" y="36" width="22" height="17" rx="1.5" fill={BOX} />
      <rect x="33" y="36" width="22" height="17" rx="1.5" fill={BOX2} />
      <rect x="21" y="18" width="22" height="18" rx="1.5" fill={BOX3} />
      <path d="M20 36v6M44 36v6M32 18v7" stroke={Y} strokeWidth={3} />
      <rect x="13" y="45" width="8" height="5" rx="1" fill={W} strokeWidth={1.6} />
      <rect x="25" y="27" width="8" height="5" rx="1" fill={W} strokeWidth={1.6} />
    </Pic>
  ),
  security: () => (
    <Pic>
      <path d="M13 35c0-15 38-15 38 0z" fill="#3a3f8f" />
      <rect x="13" y="33" width="38" height="7" rx="1" fill="#2a2e6e" />
      <path d="M10 40h44c0 5-8 9-22 9S10 45 10 40z" fill={N} />
      <path d="M32 21l2.2 4.4 4.8.7-3.5 3.4.8 4.8-4.3-2.3-4.3 2.3.8-4.8-3.5-3.4 4.8-.7z" fill={Y} strokeWidth={1.8} />
    </Pic>
  ),
  electrician: () => (
    <Pic>
      <path d="M12 20l-4-3M52 20l4-3M10 31H5M54 31h5" fill="none" strokeWidth={2.2} />
      <path d="M32 9a14 14 0 0 1 8 25.5V40H24v-5.5A14 14 0 0 1 32 9z" fill={Y} />
      <path d="M34 14l-8 12h6l-2 9 8-13h-6l2-8z" fill={O} strokeWidth={1.8} />
      <rect x="23" y="40" width="18" height="5" rx="1.5" fill={G} />
      <rect x="25" y="45" width="14" height="5" rx="1.5" fill={G} />
      <rect x="28" y="50" width="8" height="4" rx="2" fill={N} />
    </Pic>
  ),
  plumbing: () => (
    <Pic>
      <rect x="6" y="21" width="14" height="9" fill={G} />
      <rect x="18" y="17" width="16" height="17" rx="3" fill={G} />
      <path d="M34 21h9a7 7 0 0 1 7 7v7h-8v-6h-8z" fill={G} />
      <rect x="27.5" y="11" width="3" height="7" fill={O} strokeWidth={2} />
      <rect x="20" y="8" width="18" height="5" rx="2.5" fill={O} />
      <path d="M46 41s-5.5 6.5-5.5 10a5.5 5.5 0 0 0 11 0c0-3.5-5.5-10-5.5-10z" fill={WATER} />
    </Pic>
  ),
  beauty: () => (
    <Pic>
      <Rod d="M34 33l12 17" color={P} w={5} />
      <circle cx="26" cy="24" r="14" fill={P} />
      <circle cx="26" cy="24" r="9.5" fill={SKY} />
      <path d="M21 21a6 6 0 0 1 5-4" fill="none" stroke={W} strokeWidth={2.4} />
      <rect x="40" y="10" width="16" height="7" rx="2" fill={Y} />
      <path d="M43 17v8M46.5 17v8M50 17v8M53.5 17v8" strokeWidth={2} />
    </Pic>
  ),
  other: () => (
    <Pic>
      <path d="M12 18a6 6 0 0 1 6-6h28a6 6 0 0 1 6 6v18a6 6 0 0 1-6 6H28l-10 9v-9a6 6 0 0 1-6-6z" fill={W} />
      <circle cx="23" cy="27" r="2.4" fill={N} stroke="none" />
      <circle cx="32" cy="27" r="2.4" fill={N} stroke="none" />
      <circle cx="41" cy="27" r="2.4" fill={N} stroke="none" />
    </Pic>
  ),

  // Places
  near: () => (
    <Pic>
      <path d="M15 32v19h34V32" fill={L} />
      <path d="M9 34L32 13l23 21" fill={O} />
      <path d="M9 34L32 13l23 21" fill="none" />
      <rect x="27" y="37" width="10" height="14" rx="1" fill={Y} />
      <rect x="18" y="37" width="6" height="6" rx="1" fill={T} strokeWidth={2} />
      <rect x="40" y="37" width="6" height="6" rx="1" fill={T} strokeWidth={2} />
      <path d="M37 55c6 0 9 2 12 5" fill="none" strokeDasharray="1 5" strokeWidth={2.4} />
    </Pic>
  ),
  town: () => (
    <Pic>
      <path d="M12 30c0-8 7-14 16-14h14c6 0 10 5 10 11v3z" fill={N} />
      <path d="M12 30h40v13a2 2 0 0 1-2 2H14a2 2 0 0 1-2-2z" fill={Y} />
      <path d="M18 30v-4c0-3 3-6 7-6h5v10z" fill={SKY} strokeWidth={2.2} />
      <path d="M34 30V20h6c4 0 7 3 7 7v3z" fill={SKY} strokeWidth={2.2} />
      <path d="M12 37h40" stroke="#2d9c5a" strokeWidth={3} />
      <circle cx="20" cy="46" r="6" fill={N} />
      <circle cx="20" cy="46" r="2" fill={W} stroke="none" />
      <circle cx="46" cy="46" r="6" fill={N} />
      <circle cx="46" cy="46" r="2" fill={W} stroke="none" />
      <circle cx="52.5" cy="33" r="1.8" fill={W} strokeWidth={1.6} />
    </Pic>
  ),
  city: () => (
    <Pic>
      <path d="M22 48l-7 10M42 48l7 10M17 55h30" fill="none" />
      <rect x="16" y="9" width="32" height="40" rx="9" fill={O} />
      <rect x="21" y="15" width="22" height="13" rx="3" fill={SKY} />
      <rect x="16" y="32" width="32" height="5" fill={Y} />
      <circle cx="23" cy="42.5" r="2.6" fill={W} />
      <circle cx="41" cy="42.5" r="2.6" fill={W} />
    </Pic>
  ),

  // Gender
  woman: () => (
    <Pic bg="#ffe6ee">
      <path d="M13 57c0-11 8-17 19-17s19 6 19 17z" fill={P} />
      <path d="M28 37h8v5c0 2-8 2-8 0z" fill={S} />
      <circle cx="32" cy="27" r="11.5" fill={S} />
      <path d="M20.5 27a11.5 11.5 0 0 1 23 0c-3-6-17-6-23 0z" fill={N} />
      <path d="M41 31c4 3 4 9 1 13" fill="none" stroke={N} strokeWidth={4.5} />
      <circle cx="32" cy="24.5" r="1.4" fill="#cb005b" stroke="none" />
      <circle cx="21" cy="32" r="1.6" fill={Y} strokeWidth={1.2} />
      <path d="M28 31.5h.01M36 31.5h.01" strokeWidth={3} />
      <path d="M29 34.5c2 1.6 4 1.6 6 0" fill="none" strokeWidth={1.8} />
    </Pic>
  ),
  man: () => (
    <Pic bg="#e5f4f2">
      <path d="M13 57c0-11 8-17 19-17s19 6 19 17z" fill={T} />
      <path d="M28 37h8v5c0 2-8 2-8 0z" fill={S2} />
      <circle cx="32" cy="27" r="11.5" fill={S2} />
      <path d="M20.5 26a11.5 11.5 0 0 1 23 0c-4-4-11-5-17-2-2 1-4 1.5-6 2z" fill={N} />
      <path d="M28 31.5h.01M36 31.5h.01" strokeWidth={3} />
      <path d="M28.5 34.5c2-1.2 5-1.2 7 0" fill="none" strokeWidth={2.4} />
    </Pic>
  ),
  unsaid: () => (
    <Pic bg="#ece9f4">
      <path d="M13 57c0-11 8-17 19-17s19 6 19 17z" fill={G} />
      <circle cx="32" cy="27" r="11.5" fill={G} />
      <rect x="38" y="38" width="16" height="13" rx="3" fill={Y} />
      <path d="M41 38v-3a5 5 0 0 1 10 0v3" fill="none" />
      <circle cx="46" cy="44.5" r="1.6" fill={N} stroke="none" />
    </Pic>
  ),

  // How to be reached
  whatsapp: () => (
    <Pic bg="#e3f6ea">
      <path d="M32 12a19 19 0 0 0-16.5 28.4L13 51l11-2.6A19 19 0 1 0 32 12z" fill={GREEN} />
      <path
        d="M25.5 23.5c1-1 2.3-.8 2.8.3l1.3 3c.3.8 0 1.6-.6 2.1l-.9.8c1.2 2.4 3 4.2 5.4 5.4l.8-.9c.5-.6 1.3-.9 2.1-.6l3 1.3c1.1.5 1.3 1.8.3 2.8-1.6 1.6-3.9 2.2-6 1.3-4.5-1.9-7.8-5.2-9.7-9.7-.9-2.1-.3-4.4 1.5-5.8z"
        fill={W}
        strokeWidth={1.8}
      />
    </Pic>
  ),
  call: () => (
    <Pic bg="#ffe9d6">
      <path
        d="M20 14c2-2 4.6-1.6 5.6.6l2.6 6c.6 1.6 0 3.2-1.2 4.2l-1.8 1.6c2.4 4.8 6 8.4 10.8 10.8l1.6-1.8c1-1.2 2.6-1.8 4.2-1.2l6 2.6c2.2 1 2.6 3.6.6 5.6-3.2 3.2-7.8 4.4-12 2.6-9-3.8-15.6-10.4-19.4-19.4-1.8-4.2-.6-8.8 3-11.6z"
        fill={O}
      />
    </Pic>
  ),
  sms: () => (
    <Pic bg="#e6eefc">
      <rect x="11" y="17" width="42" height="30" rx="5" fill={W} />
      <path d="M12 19l20 15 20-15" fill="none" />
      <circle cx="48" cy="17" r="6" fill={P} />
    </Pic>
  ),

  // Proof of skill
  photo: () => (
    <Pic bg="#e5f4f2">
      <rect x="22" y="15" width="14" height="8" rx="2" fill={T} />
      <rect x="9" y="20" width="46" height="31" rx="6" fill={T} />
      <circle cx="32" cy="35.5" r="10" fill={W} />
      <circle cx="32" cy="35.5" r="5.5" fill={N} />
      <rect x="45" y="25" width="6" height="4" rx="1.5" fill={Y} strokeWidth={1.8} />
    </Pic>
  ),
  video: () => (
    <Pic bg="#ffe9d6">
      <rect x="7" y="21" width="35" height="24" rx="5" fill={O} />
      <path d="M42 29l14-8v24l-14-8z" fill={Y} />
      <circle cx="15" cy="28" r="2.6" fill={W} strokeWidth={1.6} />
    </Pic>
  ),
  voice: () => (
    <Pic>
      <rect x="24" y="9" width="16" height="28" rx="8" fill={Y} />
      <path d="M17 30a15 15 0 0 0 30 0M32 45v8M24 53h16" fill="none" />
      <path d="M28 18h8M28 24h8" strokeWidth={1.8} />
    </Pic>
  ),
  type: () => (
    <Pic bg="#ece9f4">
      <rect x="8" y="19" width="48" height="28" rx="5" fill={W} />
      <path d="M15 27h.01M22 27h.01M29 27h.01M36 27h.01M43 27h.01M50 27h.01M15 33h.01M50 33h.01" strokeWidth={4} />
      <path d="M22 40h20" strokeWidth={4} />
    </Pic>
  ),
}

export function Picture({ name }: { name: string }) {
  const draw = pictures[name]
  return draw ? <>{draw()}</> : null
}
