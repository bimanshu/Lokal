import { useState, type CSSProperties, type ReactNode } from 'react'
import { useApp, useLang } from '../lib/app'
import { LANG_NAME, LANG_NAME_EN, LANGS } from '../lib/i18n'
import { Back, More, Person } from './Icons'
import { MoreLanguages } from './MoreLanguages'
import { GuideAvatar } from './Stage'

/**
 * A button in the person's language (iteration 07: one language at a time).
 * `hi` is the Hindi or Gujarati words (callers pass t(…)), `en` the English.
 */
export function Btn({
  hi,
  en,
  kind = 'primary',
  block = false,
  onClick,
  disabled,
  type = 'button',
  icon,
  form,
}: {
  hi: string
  en: string
  kind?: 'primary' | 'secondary' | 'quiet'
  block?: boolean
  onClick?: () => void
  disabled?: boolean
  type?: 'button' | 'submit'
  icon?: ReactNode
  form?: string
}) {
  const lang = useLang()
  return (
    <button
      type={type}
      form={form}
      className={`btn btn--${kind}${block ? ' btn--block' : ''}`}
      onClick={onClick}
      disabled={disabled}
    >
      <span className="btn__hi" lang={lang}>
        {icon}
        {lang === 'en' ? en : hi}
      </span>
    </button>
  )
}

export function TopBar({
  onBack,
  step,
  steps = 4,
  onMenu,
  children,
}: {
  onBack?: () => void
  step?: number
  steps?: number
  onMenu?: () => void
  children?: ReactNode
}) {
  // Iteration 13: with the guide off, her face waits here, beside your details.
  const off = useApp().state.seeker.guideOff
  // Iteration 08: a thick bar, as in Duolingo, instead of four small dots. It
  // never reads full while a question is still open (step / (steps + 1)), and
  // the newest part grows in when the screen opens (--grow, of the fill's width).
  const fill =
    step !== undefined
      ? ({ width: `${(step / (steps + 1)) * 100}%`, '--grow': `${100 / step}%` } as CSSProperties)
      : undefined
  return (
    <header className="topbar">
      {onBack ? (
        <button type="button" className="icon-btn" onClick={onBack} aria-label="Go back">
          <Back />
        </button>
      ) : (
        <span className="topbar__gap" />
      )}
      {step !== undefined ? (
        <div
          className="progress"
          role="progressbar"
          aria-label="Your progress"
          aria-valuemin={0}
          aria-valuemax={steps}
          aria-valuenow={step}
          aria-valuetext={`Step ${step} of ${steps}`}
        >
          <span className="progress__fill" style={fill} />
        </div>
      ) : (
        <div className="topbar__spacer" />
      )}
      {children}
      {off && <GuideAvatar />}
      {onMenu ? (
        <button type="button" className="icon-btn" onClick={onMenu} aria-label="Your details and settings">
          <Person />
        </button>
      ) : (
        <span className="topbar__gap" />
      )}
    </header>
  )
}

/**
 * The language switch (iterations 05 and 07): on every screen, at the bottom
 * with the main buttons, never inside a menu. All three languages are always
 * in view, each written in its own script, so the person who needs one can
 * read it, and any of them is one tap away. It has its own row, off to the
 * side, so it's never mistaken for the main action.
 *
 * Iteration 15: a ⋯ at its right end opens more languages. Hindi and English
 * stay in view as a way back, whatever language the app started in.
 */
export function LangSwitch({ className = '' }: { className?: string }) {
  const { state, dispatch } = useApp()
  const lang = state.seeker.lang
  const [more, setMore] = useState(false)
  return (
    <div className={`lang-switch ${className}`}>
      <div className="lang-switch__opts" role="radiogroup" aria-label="Language · भाषा · ભાષા">
        {LANGS.map((l) => (
          <button
            key={l}
            type="button"
            role="radio"
            className="lang-switch__opt"
            lang={l}
            aria-checked={l === lang}
            aria-label={l === 'en' ? 'English' : `${LANG_NAME[l]} · ${LANG_NAME_EN[l]}`}
            onClick={() => l !== lang && dispatch({ type: 'seeker', patch: { lang: l } })}
          >
            {LANG_NAME[l]}
          </button>
        ))}
      </div>
      <button
        type="button"
        className="lang-switch__more"
        aria-haspopup="dialog"
        aria-label="More languages · और भाषाएँ · વધુ ભાષાઓ"
        onClick={() => setMore(true)}
      >
        <More />
      </button>
      <MoreLanguages open={more} onClose={() => setMore(false)} />
    </div>
  )
}

/**
 * The bottom action area. Every dock carries the language switch. A slim dock
 * holds only the switch, for screens whose main action is in the content (the
 * shelf); its screen uses `.screen--slimdock`.
 */
export function Dock({ children, split = false, slim = false }: { children?: ReactNode; split?: boolean; slim?: boolean }) {
  return (
    <div className={`dock${split ? ' dock--split' : ''}${slim ? ' dock--slim' : ''}`}>
      <div className="dock__langrow">
        <LangSwitch />
      </div>
      {children}
    </div>
  )
}
