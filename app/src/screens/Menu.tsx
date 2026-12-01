// Your details and settings: language, switch guide or turn the guide off,
// sound, and delete everything (APP_HANDOFF rule 4, open decision 11,
// iterations 05 and 13). A native <dialog> handles focus, Escape and the inert
// background.

import { useEffect, useRef, useState } from 'react'
import { Btn } from '../components/Bits'
import { BubbleOff, Check, Close } from '../components/Icons'
import { GUIDE_NAME, GuideArt } from '../components/Stage'
import { SKILLS, label } from '../data/choices'
import { say, type GuideId } from '../data/script'
import { useApp } from '../lib/app'
import { useGuideOff } from '../lib/guide'
import { formatPhone, years } from '../lib/hindi'
import { LangSwitch } from '../components/Bits'
import { pick } from '../lib/i18n'
import { forget } from '../lib/store'
import { setAway, setMuted, speak, useVoice } from '../lib/voice'

export function Menu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const { state, dispatch, go } = useApp()
  const voice = useVoice()
  const { off, leave } = useGuideOff()
  const [confirming, setConfirming] = useState(false)
  const s = state.seeker
  const lang = s.lang
  const t = (hi: string, gu: string, en: string) => pick(lang, hi, gu, en)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
    if (!open) setConfirming(false)
  }, [open])

  function pickGuide(id: GuideId) {
    if (id === s.guide && !off) return
    // Picking a guide while she's off brings her back (iteration 13), with a hello.
    setAway(false)
    dispatch({ type: 'seeker', patch: { guide: id, guideChosenBy: 'person', guideOff: false } })
    void speak(say(id === 'lakshmi' ? 'hello_l' : 'hello_g', id, lang))
  }

  function wipe() {
    forget()
    dispatch({ type: 'reset' })
    onClose()
    go('welcome')
  }

  const skills = s.skills
    .map((id) => SKILLS.find((x) => x.id === id))
    .filter((x) => x !== undefined)
    .map((x) => label(x, lang))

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
            <span lang={lang}>{t('आपकी जानकारी', 'તમારી માહિતી', 'Your details')}</span>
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
                  <strong lang={lang}>{s.name}</strong>
                  {s.age ? ` · ${years(s.age, lang)}` : ''}
                  {s.phone ? ` · ${formatPhone(s.phone)}` : ''}
                  {skills.length > 0 && (
                    <>
                      <br />
                      <span lang={lang} style={{ color: 'var(--text-muted)' }}>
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
            <span lang={lang}>{t('भाषा', 'ભાષા', 'Language')}</span>
          </p>
          <LangSwitch />
        </div>

        <div className="sheet__section">
          <p className="sheet__label">
            <span lang={lang}>{t('आपके साथी', 'તમારા સાથી', 'Your guide')}</span>
          </p>
          {/* Iteration 13: a third choice, off, next to Lakshmi and Gopal */}
          <div className="guide-cards guide-cards--three">
            {(['lakshmi', 'gopal'] as const).map((id) => (
              <button
                key={id}
                type="button"
                className="guide-card"
                data-guide={id}
                aria-pressed={!off && s.guide === id}
                onClick={() => pickGuide(id)}
              >
                {!off && s.guide === id && (
                  <span className="check" aria-hidden="true">
                    <Check />
                  </span>
                )}
                <span className="guide-card__art" style={{ background: 'var(--guide-tint)' }}>
                  <GuideArt id={id} size="sm" decorative />
                </span>
                <span className="guide-card__name" style={{ background: 'var(--guide)', color: 'var(--guide-ink)' }}>
                  <span className="hi" lang={lang}>
                    {GUIDE_NAME[id][lang]}
                  </span>
                </span>
              </button>
            ))}
            <button type="button" className="guide-card guide-card--off" aria-pressed={off} onClick={leave}>
              {off && (
                <span className="check" aria-hidden="true">
                  <Check />
                </span>
              )}
              <span className="guide-card__art">
                <BubbleOff />
              </span>
              <span className="guide-card__name">
                <span className="hi" lang={lang}>
                  {t('बंद', 'બંધ', 'Off')}
                </span>
              </span>
            </button>
          </div>
        </div>

        {/* With the guide off there's nothing to hear, so the sound row waits for her */}
        {!off && (
          <div className="sheet__section">
            <p className="sheet__label">
              <span lang={lang}>{t('आवाज़', 'અવાજ', 'Sound')}</span>
            </p>
            <div className="btn-row" role="radiogroup" aria-label="Sound">
              <button type="button" role="radio" className="chip" aria-checked={!voice.muted} onClick={() => setMuted(false)}>
                <span lang={lang}>{t('चालू', 'ચાલુ', 'On')}</span>
              </button>
              <button type="button" role="radio" className="chip" aria-checked={voice.muted} onClick={() => setMuted(true)}>
                <span lang={lang}>{t('बंद', 'બંધ', 'Off')}</span>
              </button>
            </div>
          </div>
        )}

        <div className="sheet__section">
          {confirming ? (
            <>
              <p style={{ margin: 0 }} lang={lang}>
                <strong>{t('सारी जानकारी मिटाएँ?', 'બધી માહિતી ભૂંસી નાખવી છે?', 'Delete all your details?')}</strong>
                <br />
                {t(
                  'आपका नाम, उम्र, फ़ोन नंबर और जवाब इस फ़ोन से हट जाएँगे। यह वापस नहीं होगा।',
                  'તમારું નામ, ઉંમર, ફોન નંબર અને જવાબો આ ફોનમાંથી નીકળી જશે. એ પાછું નહીં આવે.',
                  'Your name, age, phone number and answers are removed from this phone. This can’t be undone.',
                )}
              </p>
              <div className="btn-row">
                <Btn kind="secondary" hi={t('रहने दें', 'રહેવા દો', 'Keep them')} en="Keep them" onClick={() => setConfirming(false)} />
                <button type="button" className="btn btn--secondary danger" onClick={wipe}>
                  <span className="btn__hi" lang={lang}>
                    {t('हाँ, मिटाएँ', 'હા, ભૂંસી નાખો', 'Delete everything')}
                  </span>
                </button>
              </div>
            </>
          ) : (
            <button type="button" className="btn btn--secondary btn--block danger" onClick={() => setConfirming(true)}>
              <span className="btn__hi" lang={lang}>
                {t('मेरी जानकारी मिटाएँ', 'મારી માહિતી ભૂંસી નાખો', 'Delete my details')}
              </span>
            </button>
          )}
        </div>

        <p className="about" lang={lang}>
          {t(
            'साथी एक अनौपचारिक कॉन्सेप्ट है। यह Lokal से जुड़ा नहीं है और Lokal इसका समर्थन नहीं करता। यहाँ की हर नौकरी नमूना है, असली नहीं, और काम की जगहों की फ़ोटो AI से बनी हैं। लक्ष्मी और गोपाल चित्र वाले किरदार हैं, जिनकी आवाज़ ElevenLabs से बनी है।',
            'સાથી એક બિનસત્તાવાર કોન્સેપ્ટ છે. તે Lokal સાથે જોડાયેલું નથી અને Lokal તેનું સમર્થન કરતું નથી. અહીંની દરેક નોકરી નમૂનારૂપ છે, સાચી નથી, અને કામની જગ્યાના ફોટા AI થી બનેલા છે. લક્ષ્મી અને ગોપાલ ચિત્રવાળાં પાત્રો છે, જેમનો અવાજ ElevenLabs થી બનેલો છે.',
            'Saathi is an unofficial concept. It isn’t affiliated with Lokal and isn’t endorsed by it. Every job here is sample data, not a real listing, and the workplace photos are AI-made. Lakshmi and Gopal are illustrated characters voiced with ElevenLabs.',
          )}
        </p>
      </div>
    </dialog>
  )
}
