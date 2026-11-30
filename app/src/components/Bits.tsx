import type { ReactNode } from 'react'
import { Back, Person } from './Icons'

/** A button with the Hindi word large and the English under it (rule 2). */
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
  return (
    <button
      type={type}
      form={form}
      className={`btn btn--${kind}${block ? ' btn--block' : ''}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={`${en} · ${hi}`}
    >
      <span className="btn__hi" lang="hi" aria-hidden="true">
        {icon}
        {hi}
      </span>
      <span className="btn__en" aria-hidden="true">
        {en}
      </span>
    </button>
  )
}

export function TopBar({
  onBack,
  step,
  steps = 4,
  onMenu,
}: {
  onBack?: () => void
  step?: number
  steps?: number
  onMenu?: () => void
}) {
  return (
    <header className="topbar">
      {onBack ? (
        <button type="button" className="icon-btn" onClick={onBack} aria-label="Go back">
          <Back />
        </button>
      ) : (
        <span style={{ width: 44 }} />
      )}
      <div className="topbar__spacer" />
      {step !== undefined && (
        <div className="progress" role="img" aria-label={`Step ${step} of ${steps}`}>
          {Array.from({ length: steps }, (_, i) => (
            <span
              key={i}
              className="progress__dot"
              data-state={i + 1 < step ? 'done' : i + 1 === step ? 'now' : 'todo'}
            />
          ))}
        </div>
      )}
      <div className="topbar__spacer" />
      {onMenu ? (
        <button type="button" className="icon-btn" onClick={onMenu} aria-label="Your details and settings">
          <Person />
        </button>
      ) : (
        <span style={{ width: 44 }} />
      )}
    </header>
  )
}

export function Dock({ children, split = false }: { children: ReactNode; split?: boolean }) {
  return <div className={`dock${split ? ' dock--split' : ''}`}>{children}</div>
}
