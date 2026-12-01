import type { ReactNode } from 'react'
import type { GuideId } from '../data/script'
import { useApp } from '../lib/app'
import { useGuideOff } from '../lib/guide'
import { pick } from '../lib/i18n'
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

/**
 * One guide on their colour panel, with the speech bubble beside them. Under
 * the bubble, "I'll do it myself" turns her off (iteration 13); `leave={false}`
 * leaves it out, as on the name question, where the person has only just met
 * her. With the guide off, her words stand alone as the screen's heading.
 */
export function Stage({
  guide,
  size,
  leave = true,
  children,
}: {
  guide: GuideId
  size?: 'sm'
  leave?: boolean
  children?: ReactNode
}) {
  const { speaking, caption } = useVoice()
  const { off } = useGuideOff()
  if (off) return <Prompt />
  const talking = speaking && speakerOf(caption?.audio) === guide
  return (
    <section className="stage" data-guide={guide} aria-label="Your guide">
      <GuideArt id={guide} size={size} speaking={talking} />
      <div className="stage__talk">
        <Bubble />
        {leave && <LeaveButton />}
      </div>
      {children}
    </section>
  )
}

/**
 * Iteration 13: a quiet text button, so nobody who relies on the guide taps it
 * by accident. It speaks in the person's own words, and their gender's form.
 */
function LeaveButton() {
  const { state } = useApp()
  const { leave } = useGuideOff()
  const { lang, gender, guide } = state.seeker
  const name = GUIDE_NAME[guide][lang]
  const words = pick(
    lang,
    gender === 'woman' ? 'मैं खुद कर लूँगी' : gender === 'man' ? 'मैं खुद कर लूँगा' : 'मुझे खुद करना है',
    'હું જાતે કરી લઈશ',
    'I’ll do it myself',
  )
  return (
    <button type="button" className="stage__leave" onClick={leave}>
      <span lang={lang}>{words}</span>
      <span className="sr-only" lang={lang}>
        {pick(lang, `, ${name} को बंद करें`, `, ${name}ને બંધ કરો`, `, turn ${name} off`)}
      </span>
    </button>
  )
}

/**
 * The guide off: her latest line as a plain heading in her place, with no face,
 * no voice and no bubble. It follows the same lines she would have said, so a
 * question, "Did I hear that right?" or "Type it below" all still show.
 */
function Prompt() {
  const { caption } = useVoice()
  return (
    <div className="prompt" role="status" aria-live="polite">
      {caption && (
        <p className="prompt__text" lang={caption.lang}>
          {caption.text}
        </p>
      )}
    </div>
  )
}

/**
 * With the guide off, she waits in the top bar as her face, in her colour
 * (iteration 13). Tapping it brings her back. As she arrives there, her one
 * line shows under her face, and the ring around it pulses so the person sees
 * where she went.
 */
export function GuideAvatar() {
  const { state } = useApp()
  const { parting } = useVoice()
  const { comeBack } = useGuideOff()
  const { guide, lang } = state.seeker
  const name = GUIDE_NAME[guide][lang]
  return (
    <div className="guide-avatar" data-guide={guide} data-hello={Boolean(parting)}>
      <button
        type="button"
        className="guide-avatar__face"
        onClick={comeBack}
        aria-label={pick(lang, `${name} को वापस बुलाएँ`, `${name}ને ફરી બોલાવો`, `Bring ${name} back`)}
      >
        <img src={`/illustrations/${guide}.webp`} alt="" width={420} height={600} draggable={false} />
      </button>
      <div className="guide-avatar__region" role="status" aria-live="polite">
        {parting && (
          <p className="guide-avatar__say" lang={parting.lang}>
            <Spoken text={parting.text} src={parting.audio} />
          </p>
        )}
      </div>
    </div>
  )
}

/** Both guides together, as on the first screens. */
export function DuoStage() {
  const { speaking, caption } = useVoice()
  const { off } = useGuideOff()
  if (off) return <Prompt />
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
