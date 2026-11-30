import type { GuideId } from '../data/script'
import { useLang } from '../lib/app'
import type { ListenState } from '../lib/listen'
import { Mic as MicIcon, Stop } from './Icons'

/** "I'm listening" changes with the guide's gender, in Hindi and in Gujarati. */
const LISTENING = {
  hi: { lakshmi: 'सुन रही हूँ… रोकने के लिए दबाएँ', gopal: 'सुन रहा हूँ… रोकने के लिए दबाएँ' },
  gu: { lakshmi: 'સાંભળી રહી છું… રોકવા દબાવો', gopal: 'સાંભળી રહ્યો છું… રોકવા દબાવો' },
  en: { lakshmi: 'Listening… tap to stop', gopal: 'Listening… tap to stop' },
}
const THINKING = {
  hi: { lakshmi: 'समझ रही हूँ…', gopal: 'समझ रहा हूँ…' },
  gu: { lakshmi: 'સમજી રહી છું…', gopal: 'સમજી રહ્યો છું…' },
  en: { lakshmi: 'One moment…', gopal: 'One moment…' },
}
const SPEAK = { hi: 'बोलिए', gu: 'બોલો', en: 'Speak' }

/**
 * The mic (iteration 08). Where speaking is the main way to answer, it's a wide
 * button with its word inside, like Duolingo's "Tap to speak". Where picking is
 * the main way (skills, places, proof), it's a square button beside the main
 * one. Both keep their shape while listening, so nothing in the dock jumps.
 */
export function MicButton({
  state,
  guide,
  onPress,
  quiet = false,
}: {
  state: ListenState
  guide: GuideId
  onPress: () => void
  quiet?: boolean
}) {
  const listening = state === 'listening'
  const lang = useLang()
  const label = listening ? LISTENING[lang][guide] : state === 'thinking' ? THINKING[lang][guide] : SPEAK[lang]
  return (
    <button
      type="button"
      className={`mic ${quiet ? 'mic--quiet' : 'mic--wide'}`}
      data-state={state}
      onClick={onPress}
      aria-label={listening ? 'Stop listening' : 'Speak your answer'}
      aria-pressed={listening}
    >
      <span className="mic__icon" aria-hidden="true">
        {listening ? <Stop /> : <MicIcon />}
      </span>
      {!quiet && (
        <span className="mic__label" lang={lang} aria-hidden="true">
          {label}
        </span>
      )}
    </button>
  )
}

export function SideButton({
  icon,
  hi,
  en,
  onClick,
  label,
}: {
  icon: React.ReactNode
  hi: string
  en: string
  onClick: () => void
  label: string
}) {
  const lang = useLang()
  return (
    <button type="button" className="side-btn" onClick={onClick} aria-label={label}>
      <span className="side-btn__icon">{icon}</span>
      <span className="side-btn__text" lang={lang}>
        {lang === 'en' ? en : hi}
      </span>
    </button>
  )
}
