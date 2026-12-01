// Sign in or create an account (iterations 12 and 14), after the phone number
// at the first Haan.
//
//   A new number: choose a 4-digit PIN → enter it again → account made.
//   A known number: enter its PIN. "Forgot PIN?" lets them choose a new one.
//   Either way, the application is then sent and Congratulations opens.
//
// The PIN is typed on a big number pad, like a UPI PIN, never spoken, and the
// guide never says its digits. It moves on by itself at the fourth digit.
//
// A demo: accounts are kept in this browser (lib/accounts.ts). A real app
// would confirm the number with a one-time code and keep accounts on a server.

import { useEffect, useState } from 'react'
import { Btn, Dock, TopBar } from '../components/Bits'
import { Backspace } from '../components/Icons'
import { Stage } from '../components/Stage'
import type { LineId } from '../data/script'
import { hasAccount, pinMatches, saveAccount } from '../lib/accounts'
import { useApp, useIntro, useLang, useLine, useT } from '../lib/app'
import { formatPhone } from '../lib/hindi'

type Step = 'create' | 'confirm' | 'signin'

const DIGITS = ['1', '2', '3', '4', '5', '6', '7', '8', '9']

export function PinScreen() {
  const { state, dispatch, go, back, openMenu } = useApp()
  const line = useLine()
  const t = useT()
  const lang = useLang()
  const phone = state.pendingPhone
  const guide = state.seeker.guide

  const [step, setStep] = useState<Step>(() => (hasAccount(phone) ? 'signin' : 'create'))
  const [pin, setPin] = useState('')
  const [first, setFirst] = useState('')
  const [said, setSaid] = useState<{ id: LineId; n: number }>(() => ({
    id: hasAccount(phone) ? 'pin_enter' : 'pin_create',
    n: 0,
  }))
  const [wrong, setWrong] = useState(false)

  // The guide says each step's line, and says it again if it repeats.
  useIntro([line(said.id)], `${said.id}-${said.n}`)
  const say = (id: LineId) => setSaid((s) => ({ id, n: s.n + 1 }))

  // Arrived without a number (it shouldn't happen): ask for it.
  useEffect(() => {
    if (!phone) back()
  }, [phone, back])

  function finish(p: string) {
    if (step !== 'signin') saveAccount(phone, p)
    dispatch({ type: 'seeker', patch: { phone } })
    dispatch({ type: 'pendingPhone', phone: '' })
    // Haan, now from a signed-in person: the application is complete.
    dispatch({ type: 'apply' })
    go('congrats')
  }

  function complete(p: string) {
    if (step === 'create') {
      setFirst(p)
      setPin('')
      setStep('confirm')
      say('pin_confirm')
    } else if (step === 'confirm') {
      if (p === first) return finish(p)
      setFirst('')
      setPin('')
      setWrong(true)
      setStep('create')
      say('pin_mismatch')
    } else {
      if (pinMatches(phone, p)) return finish(p)
      setPin('')
      setWrong(true)
      say('pin_wrong')
    }
  }

  function press(d: string) {
    if (pin.length >= 4) return
    const next = pin + d
    setPin(next)
    setWrong(false)
    // A beat on the fourth dot, so it's seen filled, then on.
    if (next.length === 4) setTimeout(() => complete(next), 220)
  }

  function erase() {
    setPin((p) => p.slice(0, -1))
    setWrong(false)
  }

  function forgotPin() {
    setStep('create')
    setPin('')
    setFirst('')
    setWrong(false)
    say('pin_forgot')
  }

  // On a laptop, the number keys work too.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.target instanceof HTMLElement && e.target.closest('dialog, input, textarea')) return
      if (/^[0-9]$/.test(e.key)) press(e.key)
      else if (e.key === 'Backspace') erase()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const heading =
    step === 'signin'
      ? t('साइन इन करें', 'સાઇન ઇન કરો', 'Sign in')
      : step === 'confirm'
        ? t('PIN फिर से डालिए', 'PIN ફરી નાખો', 'Enter your PIN again')
        : t('खाता बनाइए', 'ખાતું બનાવો', 'Create your account')

  return (
    <main className="screen signin" data-guide={guide}>
      <TopBar onBack={back} onMenu={openMenu} />
      {/* The small guide, as on the shelf, so the number pad fits on a 360×740 phone */}
      <Stage guide={guide} size="sm" />
      <div className="body signin__body">
        <div className="signin__head">
          <h1 className="signin__title" lang={lang}>
            {heading}
          </h1>
          <p className="signin__phone">
            <span>{formatPhone(phone)}</span>
          </p>
        </div>

        <div
          className="pin-dots"
          data-wrong={wrong}
          role="img"
          aria-label={t(`4 में से ${pin.length} अंक`, `4 માંથી ${pin.length} અંક`, `${pin.length} of 4 digits`)}
        >
          {[0, 1, 2, 3].map((i) => (
            <i key={i} data-on={i < pin.length} />
          ))}
        </div>

        <div className="pin-pad" role="group" aria-label={t('नंबर पैड', 'નંબર પેડ', 'Number pad')}>
          {DIGITS.map((d) => (
            <button key={d} type="button" className="pin-pad__key" onClick={() => press(d)}>
              {d}
            </button>
          ))}
          <span aria-hidden="true" />
          <button type="button" className="pin-pad__key" onClick={() => press('0')}>
            0
          </button>
          <button
            type="button"
            className="pin-pad__key pin-pad__key--erase"
            onClick={erase}
            disabled={!pin}
            aria-label={t('एक अंक मिटाएँ', 'એક અંક ભૂંસો', 'Delete a digit')}
          >
            <Backspace />
          </button>
        </div>

      </div>

      <Dock>
        {step === 'signin' ? (
          <Btn block kind="secondary" hi={t('PIN भूल गए?', 'PIN ભૂલી ગયા?', 'Forgot your PIN?')} en="Forgot your PIN?" onClick={forgotPin} />
        ) : (
          <Btn block kind="secondary" hi={t('नंबर बदलें', 'નંબર બદલો', 'Change number')} en="Change number" onClick={back} />
        )}
      </Dock>
    </main>
  )
}
