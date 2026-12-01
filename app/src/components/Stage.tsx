import type { ReactNode } from 'react'
import type { GuideId } from '../data/script'
import { replay, useVoice } from '../lib/voice'
import { Speaker } from './Icons'
import { Spoken } from './Spoken'

export const GUIDE_NAME = {
  lakshmi: { hi: 'लक्ष्मी', gu: 'લક્ષ્મી', en: 'Lakshmi' },
  gopal: { hi: 'गोपाल', gu: 'ગોપાલ', en: 'Gopal' },
} as const

/** Lakshmi is a sakhi (a female friend), Gopal a mitra (a friend). */
export const GUIDE_ROLE = {
  lakshmi: { hi: 'सखी', gu: 'સખી', en: 'Your sakhi' },
  gopal: { hi: 'मित्र', gu: 'મિત્ર', en: 'Your mitra' },
} as const

export function GuideArt({
  id,
  size,
  speaking = false,
  dim = false,
  decorative = false,
}: {
  id: GuideId
  size?: 'sm' | 'lg'
  speaking?: boolean
  dim?: boolean
  /** Inside a control that already names the guide. */
  decorative?: boolean
}) {
  return (
    <div className={`guide${size ? ` guide--${size}` : ''}`} data-guide={id} data-speaking={speaking} data-dim={dim}>
      <img
        src={`/illustrations/${id}.webp`}
        width={420}
        height={600}
        alt={decorative ? '' : `${GUIDE_NAME[id].en}, your guide, an illustrated character`}
        draggable={false}
      />
    </div>
  )
}

/** Who is speaking the current caption, read from its audio path. */
function speakerOf(audio: string | undefined): GuideId | null {
  if (!audio) return null
  if (audio.includes('/lakshmi/')) return 'lakshmi'
  if (audio.includes('/gopal/')) return 'gopal'
  return null
}

export function Bubble() {
  const { caption, speaking } = useVoice()
  return (
    <div className="bubble bubble--has-replay">
      {/* Polite live region so screen readers hear each new line once */}
      <div role="status" aria-live="polite">
        {caption ? (
          <>
            <p className="bubble__hi" lang={caption.lang}>
              <Spoken text={caption.text} src={speaking ? caption.audio : null} />
              {speaking && (
                <span className="speaking-bars" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
              )}
            </p>
          </>
        ) : null}
      </div>
      <button type="button" className="icon-btn bubble__replay" onClick={replay} aria-label="Say it again">
        <Speaker />
      </button>
    </div>
  )
}

/** One guide on their colour panel, with the speech bubble beside them. */
export function Stage({ guide, size, children }: { guide: GuideId; size?: 'sm'; children?: ReactNode }) {
  const { speaking, caption } = useVoice()
  const talking = speaking && speakerOf(caption?.audio) === guide
  return (
    <section className="stage" data-guide={guide} aria-label="Your guide">
      <GuideArt id={guide} size={size} speaking={talking} />
      <Bubble />
      {children}
    </section>
  )
}

/** Both guides together, as on the first screens. */
export function DuoStage() {
  const { speaking, caption } = useVoice()
  const who = speakerOf(caption?.audio)
  return (
    <section className="stage stage--duo" data-guide={who ?? 'lakshmi'} aria-label="Lakshmi and Gopal">
      <Bubble />
      <div className="duo">
        <GuideArt id="lakshmi" speaking={speaking && who === 'lakshmi'} dim={speaking && who === 'gopal'} />
        <GuideArt id="gopal" speaking={speaking && who === 'gopal'} dim={speaking && who === 'lakshmi'} />
      </div>
    </section>
  )
}
