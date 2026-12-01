// One question, answered by speaking or typing (rule 1). Speech is read back
// as a chip the person can tap to change, with the guide asking whether she
// heard it right. Two misses in a row open the keyboard (APP_HANDOFF section 6).

import { useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Btn, Dock, TopBar } from '../components/Bits'
import { Keyboard, Mic as MicIcon, Pencil } from '../components/Icons'
import { MicButton, SideButton } from '../components/Mic'
import { Stage } from '../components/Stage'
import type { LineId, Said } from '../data/script'
import { useApp, useIntro, useLang, useLine, useT } from '../lib/app'
import { useListen, type Miss } from '../lib/listen'
import { speak } from '../lib/voice'

export type AskProps<V> = {
  /** A key that changes when the question changes, so the intro replays. */
  id: string
  intro: Said[]
  parse: (text: string) => V | null
  /** Shown on the chip and in the field. */
  show: (value: V) => string
  /** Checks a typed value. Returns an error (`hi`: Hindi or Gujarati, `en`: English), or null. */
  check?: (value: V | null) => { hi: string; en: string } | null
  confirmLine: LineId
  field: {
    hi: string
    en: string
    placeholder: string
    inputMode: 'text' | 'numeric' | 'tel'
    autoComplete?: string
    maxLength?: number
  }
  initial?: V | null
  onDone: (value: V) => void
  step?: number
  onBack?: () => void
  above?: ReactNode
  below?: ReactNode
  /** Offer "I'll do it myself" under the guide's bubble (iteration 13). */
  leave?: boolean
}

export function Ask<V>(p: AskProps<V>) {
  const { state, openMenu } = useApp()
  const line = useLine()
  const t = useT()
  const lang = useLang()
  const guide = state.seeker.guide
  const listen = useListen()
  const [value, setValue] = useState<V | null>(p.initial ?? null)
  const [mode, setMode] = useState<'ask' | 'confirm' | 'type'>(p.initial != null ? 'confirm' : 'ask')
  const [text, setText] = useState(p.initial != null ? p.show(p.initial) : '')
  const [error, setError] = useState<{ hi: string; en: string } | null>(null)
  const misses = useRef(0)
  const inputRef = useRef<HTMLInputElement>(null)

  useIntro(p.intro, p.id)

  function openKeyboard(prefill?: string) {
    setMode('type')
    if (prefill !== undefined) setText(prefill)
    setError(null)
    // Focus in the same tap where possible, so Android raises the keyboard.
    requestAnimationFrame(() => inputRef.current?.focus())
  }

  function onMiss(why: Miss) {
    misses.current += 1
    if (why === 'denied' || misses.current >= 2) {
      void speak(line('fallback_type'))
      openKeyboard()
    } else {
      void speak(line('retry'))
    }
  }

  function onHeard(alternatives: string[]) {
    for (const alt of alternatives) {
      const v = p.parse(alt)
      if (v !== null && !(p.check && p.check(v))) {
        misses.current = 0
        setValue(v)
        setText(p.show(v))
        setMode('confirm')
        void speak(line(p.confirmLine))
        return
      }
    }
    onMiss('nothing')
  }

  function pressMic() {
    if (listen.state === 'listening') listen.stop()
    else listen.start(onHeard, onMiss)
  }

  function submitTyped(e: FormEvent) {
    e.preventDefault()
    const v = p.parse(text)
    const empty = { hi: t('यहाँ लिखिए', 'અહીં લખો', 'Type your answer here'), en: 'Type your answer here' }
    const err = p.check ? p.check(v) : v === null ? empty : null
    if (err || v === null) {
      setError(err ?? empty)
      inputRef.current?.focus()
      return
    }
    p.onDone(v)
  }

  const listening = listen.state !== 'idle'

  return (
    <main className="screen" data-guide={guide}>
      <TopBar onBack={p.onBack} step={p.step} onMenu={openMenu} />
      <Stage guide={guide} leave={p.leave ?? true} />
      {p.above}
      <div className="body">
        {mode === 'confirm' && value !== null && !listening && (
          <button type="button" className="answer" onClick={() => openKeyboard(p.show(value))}>
            <span className="answer__value">{p.show(value)}</span>
            <span className="answer__edit">
              <Pencil />
              <span lang={lang}>{t('बदलें', 'બદલો', 'Change')}</span>
            </span>
          </button>
        )}

        {listening && (
          <p className="live" aria-live="polite">
            {listen.interim}
          </p>
        )}

        {mode === 'type' && !listening && (
          <form className="field" onSubmit={submitTyped} noValidate id="ask-form">
            <label className="field__label" htmlFor="ask-input">
              <span className="hi" lang={lang}>
                {lang === 'en' ? p.field.en : p.field.hi}
              </span>
            </label>
            <input
              ref={inputRef}
              id="ask-input"
              className="field__input"
              type={p.field.inputMode === 'tel' ? 'tel' : 'text'}
              inputMode={p.field.inputMode}
              autoComplete={p.field.autoComplete ?? 'off'}
              enterKeyHint="next"
              placeholder={p.field.placeholder}
              maxLength={p.field.maxLength}
              value={text}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? 'ask-error' : undefined}
              onChange={(e) => {
                setText(e.target.value)
                if (error) setError(null)
              }}
            />
            {error && (
              <p className="field__error" id="ask-error">
                <span lang={lang}>{lang === 'en' ? error.en : error.hi}</span>
              </p>
            )}
          </form>
        )}

        {mode === 'ask' && !listening && (
          <p className="hint">
            <span lang={lang}>
              {t('माइक दबाकर बोलिए, या लिखिए।', 'માઇક દબાવીને બોલો, અથવા લખો.', 'Tap the mic and speak, or type.')}
            </span>
          </p>
        )}
        {p.below}
      </div>

      {mode === 'confirm' && !listening ? (
        <Dock split>
          <Btn kind="secondary" hi={t('फिर से बोलें', 'ફરી બોલો', 'Say it again')} en="Say it again" onClick={pressMic} icon={null} />
          <Btn hi={t('हाँ, सही है', 'હા, બરાબર છે', 'Yes, that’s right')} en="Yes, that’s right" onClick={() => value !== null && p.onDone(value)} />
        </Dock>
      ) : mode === 'type' && !listening ? (
        <Dock>
          {listen.supported && (
            <SideButton
              icon={<MicIcon />}
              hi={t('बोलें', 'બોલો', 'Speak')}
              en="Speak"
              label="Speak instead"
              onClick={() => {
                setMode('ask')
                pressMic()
              }}
            />
          )}
          <div style={{ flex: 1 }}>
            <Btn block hi={t('आगे बढ़ें', 'આગળ વધો', 'Continue')} en="Continue" type="submit" form="ask-form" />
          </div>
        </Dock>
      ) : (
        <Dock>
          <SideButton
            icon={<Keyboard />}
            hi={t('लिखें', 'લખો', 'Type')}
            en="Type"
            label="Type instead"
            onClick={() => openKeyboard(value !== null ? p.show(value) : '')}
          />
          {listen.supported ? (
            <MicButton state={listen.state} guide={guide} onPress={pressMic} />
          ) : (
            <div style={{ flex: 1 }}>
              <Btn block hi={t('लिखकर बताएँ', 'લખીને કહો', 'Type your answer')} en="Type your answer" onClick={() => openKeyboard()} />
            </div>
          )}
        </Dock>
      )}
    </main>
  )
}
