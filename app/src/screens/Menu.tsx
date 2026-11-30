// Your details and settings: switch guide, sound, and delete everything
// (APP_HANDOFF rule 4 and open decision 11). A native <dialog> handles focus,
// Escape and the inert background.

import { useEffect, useRef, useState } from 'react'
import { Btn } from '../components/Bits'
import { Check, Close } from '../components/Icons'
import { GUIDE_NAME, GuideArt } from '../components/Stage'
import { SKILLS } from '../data/choices'
import { say, type GuideId } from '../data/script'
import { useApp } from '../lib/app'
import { formatPhone } from '../lib/hindi'
import { forget } from '../lib/store'
import { setMuted, speak, useVoice } from '../lib/voice'

export function Menu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const { state, dispatch, go } = useApp()
  const voice = useVoice()
  const [confirming, setConfirming] = useState(false)
  const s = state.seeker

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
    if (!open) setConfirming(false)
  }, [open])

  function pickGuide(id: GuideId) {
    if (id === s.guide) return
    dispatch({ type: 'seeker', patch: { guide: id, guideChosenBy: 'person' } })
    void speak(say(id === 'lakshmi' ? 'hello_l' : 'hello_g', id))
  }

  function wipe() {
    forget()
    dispatch({ type: 'reset' })
    onClose()
    go('welcome')
  }

  const skills = s.skills.map((id) => SKILLS.find((x) => x.id === id)?.hi).filter(Boolean)

  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-labelledby="menu-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
    >
      <div className="sheet__inner">
        <div className="sheet__grab" aria-hidden="true" />
        <div className="sheet__head">
          <h2 className="sheet__title" id="menu-title">
            <span lang="hi">आपकी जानकारी</span>{' '}
            <span style={{ fontSize: '0.9375rem', color: 'var(--text-muted)', fontFamily: 'var(--font)' }}>
              · Your details
            </span>
          </h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <Close />
          </button>
        </div>

        {s.name && (
          <div className="sheet__section">
            <ul className="summary">
              <li>
                <span>
                  <strong lang="hi">{s.name}</strong>
                  {s.age ? ` · ${s.age} साल` : ''}
                  {s.phone ? ` · ${formatPhone(s.phone)}` : ''}
                  {skills.length > 0 && (
                    <>
                      <br />
                      <span lang="hi" style={{ color: 'var(--text-muted)' }}>
                        {skills.join(', ')}
                      </span>
                    </>
                  )}
                </span>
              </li>
            </ul>
          </div>
        )}

        <div className="sheet__section">
          <p className="sheet__label">
            <span lang="hi">आपके साथी</span> · Your guide
          </p>
          <div className="guide-cards">
            {(['lakshmi', 'gopal'] as const).map((id) => (
              <button
                key={id}
                type="button"
                className="guide-card"
                data-guide={id}
                aria-pressed={s.guide === id}
                onClick={() => pickGuide(id)}
              >
                {s.guide === id && (
                  <span className="check" aria-hidden="true">
                    <Check />
                  </span>
                )}
                {s.guide === id && (
                  <span className="check" aria-hidden="true">
                    <Check />
                  </span>
                )}
              <span className="guide-card__art" style={{ background: 'var(--guide-tint)' }}>
                  <GuideArt id={id} size="sm" decorative />
                </span>
                <span className="guide-card__name" style={{ background: 'var(--guide)', color: 'var(--guide-ink)' }}>
                  <span className="hi" lang="hi">
                    {GUIDE_NAME[id].hi}
                  </span>
                  <span className="en">{GUIDE_NAME[id].en}</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="sheet__section">
          <p className="sheet__label">
            <span lang="hi">आवाज़</span> · Sound
          </p>
          <div className="btn-row" role="radiogroup" aria-label="Sound">
            <button type="button" role="radio" className="chip" aria-checked={!voice.muted} onClick={() => setMuted(false)}>
              <span lang="hi">चालू</span> · On
            </button>
            <button type="button" role="radio" className="chip" aria-checked={voice.muted} onClick={() => setMuted(true)}>
              <span lang="hi">बंद</span> · Off
            </button>
          </div>
        </div>

        <div className="sheet__section">
          {confirming ? (
            <>
              <p style={{ margin: 0 }}>
                <strong lang="hi">सारी जानकारी मिटाएँ?</strong>
                <br />
                Delete all your details? Your name, age, phone number and answers are removed from this phone. This
                can’t be undone.
              </p>
              <div className="btn-row">
                <Btn kind="secondary" hi="रहने दें" en="Keep them" onClick={() => setConfirming(false)} />
                <button type="button" className="btn btn--secondary danger" onClick={wipe}>
                  <span className="btn__hi" lang="hi">
                    हाँ, मिटाएँ
                  </span>
                  <span className="btn__en">Delete everything</span>
                </button>
              </div>
            </>
          ) : (
            <button type="button" className="btn btn--secondary btn--block danger" onClick={() => setConfirming(true)}>
              <span className="btn__hi" lang="hi">
                मेरी जानकारी मिटाएँ
              </span>
              <span className="btn__en">Delete my details</span>
            </button>
          )}
        </div>

        <p className="about">
          Saathi is an unofficial concept. It isn’t affiliated with Lokal and isn’t endorsed by it. Every job here is
          sample data, not a real listing, and the workplace photos are AI-made. Voices: Lakshmi and Gopal are
          illustrated characters voiced with ElevenLabs.
        </p>
      </div>
    </dialog>
  )
}
