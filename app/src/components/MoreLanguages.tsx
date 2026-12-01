// More languages (iteration 15), opened from the ⋯ beside the language switch.
//
// Hindi and English are always there as a way back, whatever the app started
// in, and the person's own language is in this list if it isn't one of those.
// The others are a demo for now: picking one says it's coming and points back
// to the ones that work. Uses the settings sheet's <dialog> and styles, so it
// opens over the phone's screen on a laptop too.

import { useEffect, useId, useRef, useState } from 'react'
import { useApp } from '../lib/app'
import { LANG_NAME, LANGS, MORE_LANGS, pick } from '../lib/i18n'
import { Check, Close } from './Icons'

export function MoreLanguages({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const { state, dispatch } = useApp()
  const lang = state.seeker.lang
  const t = (hi: string, gu: string, en: string) => pick(lang, hi, gu, en)
  const [soon, setSoon] = useState<string | null>(null)
  // The switch, and so this sheet, can be on the page more than once (a screen and settings).
  const uid = useId()
  const ids = { title: `${uid}-title`, soon: `${uid}-soon`, note: `${uid}-note` }

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
    if (!open) setSoon(null)
  }, [open])

  const soonName = MORE_LANGS.find((l) => l.code === soon)?.name

  return (
    <dialog
      ref={ref}
      className="sheet langs"
      aria-labelledby={ids.title}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
    >
      <div className="sheet__inner">
        <div className="sheet__grab" aria-hidden="true" />
        <div className="sheet__head">
          <h2 className="sheet__title" id={ids.title} lang={lang}>
            {t('भाषा चुनिए', 'ભાષા પસંદ કરો', 'Choose a language')}
          </h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <Close />
          </button>
        </div>

        <div className="sheet__section" role="radiogroup" aria-labelledby={ids.title}>
          {LANGS.map((l) => (
            <button
              key={l}
              type="button"
              role="radio"
              className="langs__opt"
              lang={l}
              aria-checked={l === lang}
              onClick={() => {
                if (l !== lang) dispatch({ type: 'seeker', patch: { lang: l } })
                onClose()
              }}
            >
              <span>{LANG_NAME[l]}</span>
              {l === lang && <Check />}
            </button>
          ))}
        </div>

        <div className="sheet__section">
          <p className="sheet__label" id={ids.soon} lang={lang}>
            {t('जल्द आ रही हैं', 'જલ્દી આવી રહી છે', 'Coming soon')}
          </p>
          <div className="langs__soon">
            {MORE_LANGS.map((l) => (
              <button
                key={l.code}
                type="button"
                className="langs__soon-opt"
                lang={l.code}
                dir={l.dir}
                aria-describedby={soon === l.code ? `${ids.soon} ${ids.note}` : ids.soon}
                onClick={() => setSoon(l.code)}
              >
                {l.name}
              </button>
            ))}
          </div>
          <p className="langs__note" id={ids.note} role="status" lang={lang}>
            {soonName &&
              t(
                `${soonName} जल्द आएगी। तब तक हिंदी या English चुन लीजिए।`,
                `${soonName} જલ્દી આવશે. ત્યાં સુધી हिंदी કે English પસંદ કરો.`,
                `${soonName} is coming soon. Until then, pick हिंदी or English.`,
              )}
          </p>
        </div>
      </div>
    </dialog>
  )
}
