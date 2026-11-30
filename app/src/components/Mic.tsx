import type { GuideId } from '../data/script'
import type { ListenState } from '../lib/listen'
import { Mic as MicIcon, Stop } from './Icons'

/** "I'm listening" changes with the guide's gender in Hindi. */
const LISTENING = { lakshmi: 'सुन रही हूँ…', gopal: 'सुन रहा हूँ…' }
const THINKING = { lakshmi: 'समझ रही हूँ…', gopal: 'समझ रहा हूँ…' }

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
  return (
    <div className="mic">
      <button
        type="button"
        className={`mic__btn${quiet && !listening ? ' mic__btn--quiet' : ''}`}
        data-state={state}
        onClick={onPress}
        aria-label={listening ? 'Stop listening' : 'Speak your answer'}
        aria-pressed={listening}
      >
        {listening ? <Stop /> : <MicIcon />}
      </button>
      <span className="mic__label" aria-hidden="true">
        {listening ? (
          <>
            <span className="hi" lang="hi">
              {LISTENING[guide]}
            </span>
            <span className="en">Listening… tap to stop</span>
          </>
        ) : state === 'thinking' ? (
          <>
            <span className="hi" lang="hi">
              {THINKING[guide]}
            </span>
            <span className="en">One moment</span>
          </>
        ) : (
          <>
            <span className="hi" lang="hi">
              बोलिए
            </span>
            <span className="en">Speak</span>
          </>
        )}
      </span>
    </div>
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
  return (
    <button type="button" className="side-btn" onClick={onClick} aria-label={label}>
      <span className="side-btn__icon">{icon}</span>
      <span className="hi" lang="hi">
        {hi}
      </span>
      <span>{en}</span>
    </button>
  )
}
