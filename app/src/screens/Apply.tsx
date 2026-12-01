// After Haan (iteration 01: Haan is the whole application).
//
//   Haan → phone number, then sign in or create an account with a 4-digit
//   PIN (first Haan only; iterations 12 and 14, screens/SignIn.tsx) →
//   congratulations: the application is complete → how should they reach
//   you? (first time only) → proof of skill, optional and skippable on every
//   path → back to the shelf.
//
// Before this iteration, proof of skill came between Haan and the
// congratulations, and the "never done this before" path had no way to skip it.

import { useEffect, useRef, useState } from 'react'
import { Btn, Dock, TopBar } from '../components/Bits'
import { Check, Clock, Pin, Sparkle } from '../components/Icons'
import { MicButton } from '../components/Mic'
import { Picture } from '../components/Pictures'
import { GuideArt, Stage } from '../components/Stage'
import { CONTACTS, SKILLS, choiceAudio, label, type ContactId } from '../data/choices'
import { jobWords } from '../data/jobs-gu'
import type { Gender } from '../data/script'
import { useApp, useIntro, useLang, useLine, useT } from '../lib/app'
import { fold, formatPhone, matchChoices, parsePhone, rupees, validPhone } from '../lib/hindi'
import type { Lang } from '../lib/i18n'
import { useListen } from '../lib/listen'
import { jobById } from '../lib/recommend'
import type { Proof } from '../lib/store'
import { playClip, speak } from '../lib/voice'
import { Ask } from './Ask'

/** "Sunita जी" in Hindi; "Sunita બેન" / "Ramesh ભાઈ" in Gujarati, as people say it there; just the name in English. */
function honour(name: string, gender: Gender | null, lang: Lang) {
  if (lang === 'gu') return gender === 'woman' ? `${name} બેન` : gender === 'man' ? `${name} ભાઈ` : name
  if (lang === 'en') return name
  return `${name} जी`
}

export function PhoneScreen() {
  const { state, dispatch, go, back } = useApp()
  const line = useLine()
  const t = useT()
  return (
    <Ask<string>
      id="phone"
      onBack={back}
      intro={[line('phone_ask')]}
      parse={(v) => {
        const p = parsePhone(v)
        return p.length ? p : null
      }}
      show={formatPhone}
      check={(v) =>
        v && validPhone(v)
          ? null
          : { hi: t('10 अंकों का मोबाइल नंबर लिखिए', '10 અંકનો મોબાઇલ નંબર લખો', 'Type a 10-digit mobile number'), en: 'Type a 10-digit mobile number' }
      }
      confirmLine="is_right"
      field={{
        hi: t('आपका फ़ोन नंबर', 'તમારો ફોન નંબર', 'Your phone number'),
        en: 'Your phone number',
        placeholder: '98765 43210',
        inputMode: 'tel',
        autoComplete: 'tel-national',
        maxLength: 14,
      }}
      initial={state.pendingPhone || state.seeker.phone || null}
      onDone={(phone) => {
        // Next, sign in or create an account with a PIN; the application is
        // sent once that's done (screens/SignIn.tsx).
        dispatch({ type: 'pendingPhone', phone })
        go('pin')
      }}
    />
  )
}

export function CongratsScreen() {
  const { state, go } = useApp()
  const line = useLine()
  const t = useT()
  const lang = useLang()
  const { guide, name, contact, gender, guideOff } = state.seeker
  const job = jobById(state.applyingFor)
  useIntro([line('congrats')], `congrats-${state.applyingFor}`)
  const who = honour(name, gender, lang)

  const w = job ? jobWords(job, lang) : null

  // Iteration 08: a celebration, as Duolingo does it. The guide with sparkles
  // and the green seal, the title in the guide's colour, then the job they said
  // Haan to as three tiles in Lokal's spectrum: pay, where, hours. The tiles
  // are labelled by icons, not new words.
  return (
    <main className="screen screen--celebrate" data-guide={guide}>
      <section className="celebrate" aria-labelledby="congrats-title">
        <div className="celebrate__art" data-plain={guideOff || undefined} aria-hidden="true">
          <Sparkle className="spark spark--1" />
          <Sparkle className="spark spark--2" />
          <Sparkle className="spark spark--3" />
          <Sparkle className="spark spark--4" />
          {/* The guide off (iteration 13): the seal celebrates on its own */}
          {!guideOff && <GuideArt id={guide} size="lg" decorative />}
          <span className="celebrate__seal">
            <Check />
          </span>
        </div>
        <h1 className="celebrate__title" id="congrats-title" lang={lang}>
          {t(`बधाई हो, ${who}!`, `અભિનંદન, ${who}!`, `Congratulations, ${who}!`)}
        </h1>
        {job && w && (
          <p className="celebrate__line" lang={lang}>
            {t(
              `आपकी जानकारी ${w.employer} को भेज दी गई है।`,
              `તમારી માહિતી ${w.employer}ને મોકલી દેવામાં આવી છે.`,
              `Your details have been sent to ${job.employer}.`,
            )}
          </p>
        )}
      </section>
      {job && w && (
        <ul className="stats" role="img" aria-label={`${rupees(job.payPerMonth)} a month. ${job.city ?? `${job.distanceKm} km away`}. ${job.hoursEn}.`}>
          <li className="stat stat--pay">
            <span className="stat__band">₹</span>
            <span className="stat__value">{rupees(job.payPerMonth)}</span>
          </li>
          <li className="stat stat--where">
            <span className="stat__band">
              <Pin />
            </span>
            <span className="stat__value" lang={lang}>
              {job.city ? w.city : `${job.distanceKm} km`}
            </span>
          </li>
          <li className="stat stat--hours">
            <span className="stat__band">
              <Clock />
            </span>
            <span className="stat__value" lang={lang}>
              {w.hours}
            </span>
          </li>
        </ul>
      )}
      <div className="body">
        <p className="hint">
          <span lang={lang}>
            {t(
              'वे आपकी जानकारी देखकर आपसे संपर्क करेंगे।',
              'તેઓ તમારી માહિતી જોઈને તમારો સંપર્ક કરશે.',
              'They’ll look at your details and get in touch.',
            )}
          </span>
        </p>
      </div>
      <Dock>
        <Btn block hi={t('आगे बढ़ें', 'આગળ વધો', 'Continue')} en="Continue" onClick={() => go(contact ? 'proof' : 'contact')} />
      </Dock>
    </main>
  )
}

export function ContactScreen() {
  const { state, dispatch, go, back, openMenu } = useApp()
  const line = useLine()
  const lang = useLang()
  const guide = state.seeker.guide
  const [picked, setPicked] = useState<ContactId | null>(state.seeker.contact)
  const listen = useListen()
  const busy = useRef(false)

  useIntro([line('contact_ask')], 'contact')

  async function choose(id: ContactId) {
    if (busy.current) return
    busy.current = true
    setPicked(id)
    dispatch({ type: 'seeker', patch: { contact: id } })
    await playClip(choiceAudio('contact', id, guide, lang))
    go('proof')
  }

  return (
    <main className="screen" data-guide={guide}>
      <TopBar onBack={back} onMenu={openMenu} />
      <Stage guide={guide} />
      <div className="body">
        <div className="options" role="group" aria-label="How the employer should reach you">
          {CONTACTS.map((c) => (
            <button
              key={c.id}
              type="button"
              className="option"
              aria-pressed={picked === c.id}
              onClick={() => void choose(c.id)}
            >
              <Picture name={c.id} />
              <span className="option__text">
                <span className="option__hi" lang={lang}>
                  {label(c, lang)}
                </span>
                {state.seeker.phone && <span className="option__en">{formatPhone(state.seeker.phone)}</span>}
              </span>
              {picked === c.id && (
                <span className="check" aria-hidden="true">
                  <Check />
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
      <Dock>
        {listen.supported && (
          <MicButton
            state={listen.state}
            guide={guide}
            onPress={() =>
              listen.state === 'listening'
                ? listen.stop()
                : listen.start(
                    (alts) => {
                      const m = matchChoices(alts.join(' '), CONTACTS)
                      if (m.length) void choose(m[0])
                      else void speak(line('retry'))
                    },
                    () => void speak(line('fallback_pick')),
                  )
            }
          />
        )}
      </Dock>
    </main>
  )
}

type ProofStep = 'ask' | 'show' | 'where' | 'how'

/** Optional proof of skill, after the application is already sent. */
export function ProofScreen() {
  const { state, dispatch, backTo, back, openMenu } = useApp()
  const line = useLine()
  const t = useT()
  const lang = useLang()
  const guide = state.seeker.guide
  const job = jobById(state.applyingFor)
  const [step, setStep] = useState<ProofStep>('ask')
  const [file, setFile] = useState<{ url: string; kind: 'photo' | 'video'; name: string } | null>(null)
  const listen = useListen()

  useIntro(step === 'ask' ? [line('proof_offer'), line('proof_ask')] : [], `proof-${step}`)

  useEffect(() => () => {
    if (file) URL.revokeObjectURL(file.url)
  }, [file])

  /** Back to the shelf: the application was sent before this screen. */
  function done() {
    backTo('jobs')
  }

  function finish(proof: Proof) {
    dispatch({ type: 'proof', proof })
    done()
  }

  function yes() {
    setStep('show')
    void speak(line('proof_yes'))
  }
  function no() {
    setStep('how')
  }

  function pressMic() {
    if (listen.state === 'listening') return listen.stop()
    listen.start(
      (alts) => {
        // Word boundaries don't work on Indian scripts in JS regexes, so compare words.
        const said = fold(alts.join(' '))
        const words = said.split(/[\s,.।?!]+/)
        const no_ = ['नहीं', 'nahi', 'નથી', 'નહીં'].some((w) => said.includes(fold(w))) || ['ना', 'ના', 'no'].some((w) => words.includes(fold(w)))
        if (no_) return no()
        const yes_ =
          ['किया', 'કર્યું'].some((w) => said.includes(fold(w))) ||
          words.some((w) => ['हां', 'हा', 'जी', 'હા', 'હાં', 'yes', 'haan', 'han', 'ha'].map(fold).includes(w))
        if (yes_) return yes()
        void speak(line('retry'))
      },
      (why) => void speak(line(why === 'denied' ? 'fallback_pick' : 'retry')),
    )
  }

  const skip = (
    <div className="skip-row">
      <Btn kind="quiet" hi={t('अभी नहीं, आगे बढ़ें', 'હમણાં નહીં, આગળ વધો', 'Skip for now')} en="Skip for now" onClick={done} />
    </div>
  )

  if (step === 'where' || step === 'how') {
    const how = step === 'how'
    return (
      <Ask<string>
        id={`proof-${step}`}
        onBack={() => setStep(how ? 'ask' : 'show')}
        intro={how ? [line('proof_no')] : []}
        parse={(v) => (v.trim().length >= 2 ? v.trim() : null)}
        show={(v) => v}
        check={(v) => (v && v.length >= 2 ? null : { hi: t('थोड़ा लिखकर बताइए', 'થોડું લખીને કહો', 'Write a few words'), en: 'Write a few words' })}
        confirmLine="heard_right"
        field={
          how
            ? {
                hi: t('आपने यह काम कैसे सीखा?', 'તમે આ કામ કેવી રીતે શીખ્યા?', 'How did you learn it?'),
                en: 'How did you learn it?',
                placeholder: t('जैसे: माँ से सीखा', 'જેમ કે: મમ્મી પાસેથી શીખી', 'e.g. Learned from my mother'),
                inputMode: 'text',
              }
            : {
                hi: t('आपने कहाँ काम किया?', 'તમે ક્યાં કામ કર્યું?', 'Where did you work?'),
                en: 'Where did you work?',
                placeholder: t('जैसे: गुप्ता टेलर्स, 2 साल', 'જેમ કે: ગુપ્તા ટેલર્સ, 2 વર્ષ', 'e.g. Gupta Tailors, 2 years'),
                inputMode: 'text',
              }
        }
        onDone={(text) =>
          finish(how ? { workedBefore: false, kind: 'voice', howLearned: text } : { workedBefore: true, kind: 'voice', where: text })
        }
        below={skip}
      />
    )
  }

  const skill = SKILLS.find((s) => s.id === job?.skill)

  return (
    <main className="screen" data-guide={guide}>
      <TopBar onBack={step === 'show' ? () => setStep('ask') : back} onMenu={openMenu} />
      <Stage guide={guide} />
      <div className="body">
        <p className="optional-tag">
          <span lang={lang}>{t('ज़रूरी नहीं', 'જરૂરી નથી', 'Optional')}</span>
        </p>
        {job && step === 'ask' && (
          <p className="hint">
            <span lang={lang}>
              {jobWords(job, lang).employer} · {skill ? label(skill, lang) : ''} · {rupees(job.payPerMonth)}
            </span>
          </p>
        )}

        {step === 'show' && !file && (
          <div className="proof-grid">
            {(['photo', 'video'] as const).map((kind) => (
              <label key={kind} className="tile">
                <Picture name={kind} />
                <span className="tile__hi" lang={lang}>
                  {kind === 'photo' ? t('फ़ोटो', 'ફોટો', 'Photo') : t('वीडियो', 'વીડિયો', 'Short video')}
                </span>
                <input
                  className="file-input"
                  type="file"
                  accept={kind === 'photo' ? 'image/*' : 'video/*'}
                  capture="environment"
                  aria-label={kind === 'photo' ? 'Take or choose a photo of your work' : 'Record or choose a short video of your work'}
                  onChange={(e) => {
                    const f = e.target.files?.[0]
                    if (f) setFile({ url: URL.createObjectURL(f), kind, name: f.name })
                  }}
                />
              </label>
            ))}
            <button type="button" className="tile" onClick={() => setStep('where')}>
              <Picture name="voice" />
              <span className="tile__hi" lang={lang}>
                {t('बोलकर बताएँ', 'બોલીને કહો', 'Tell me')}
              </span>
            </button>
          </div>
        )}

        {step === 'show' && file && (
          <div className="proof-preview">
            {file.kind === 'photo' ? <img src={file.url} alt="Your photo" /> : <video src={file.url} muted playsInline />}
            <span>
              <span lang={lang} style={{ fontWeight: 600 }}>
                {file.kind === 'photo'
                  ? t('फ़ोटो तैयार है', 'ફોટો તૈયાર છે', 'Your photo is ready')
                  : t('वीडियो तैयार है', 'વીડિયો તૈયાર છે', 'Your video is ready')}
              </span>
            </span>
          </div>
        )}

        {!(step === 'show' && file) && skip}
      </div>

      {step === 'ask' ? (
        <Dock split>
          <Btn kind="secondary" hi={t('नहीं', 'ના', 'No')} en="No" onClick={no} />
          {listen.supported && <MicButton state={listen.state} guide={guide} onPress={pressMic} quiet />}
          <Btn hi={t('हाँ, किया है', 'હા, કર્યું છે', 'Yes, I have')} en="Yes, I have" onClick={yes} />
        </Dock>
      ) : file ? (
        <Dock split>
          <Btn kind="secondary" hi={t('बदलें', 'બદલો', 'Change')} en="Change" onClick={() => setFile(null)} />
          <Btn hi={t('भेजें', 'મોકલો', 'Send')} en="Send" onClick={() => finish({ workedBefore: true, kind: file.kind, fileName: file.name })} />
        </Dock>
      ) : (
        <Dock>
          <span />
        </Dock>
      )}
    </main>
  )
}

export function DoneScreen() {
  const { state, go, openMenu } = useApp()
  const line = useLine()
  const t = useT()
  const lang = useLang()
  const guide = state.seeker.guide
  useIntro([line('jobs_none')], `done-${state.round.join()}`)
  const applied = state.applications.map((a) => jobById(a.jobId)).filter(Boolean)

  return (
    <main className="screen" data-guide={guide}>
      <TopBar onMenu={openMenu} />
      <Stage guide={guide} />
      <div className="body">
        {applied.length > 0 && (
          <>
            <p className="hint" style={{ textAlign: 'start' }}>
              <span lang={lang}>{t('आपने इन नौकरियों के लिए हाँ कहा:', 'તમે આ નોકરીઓ માટે હા કહી:', 'You said yes to:')}</span>
            </p>
            <ul className="summary">
              {applied.map((j) => (
                <li key={j!.id}>
                  <Check />
                  <span>
                    <strong lang={lang}>{jobWords(j!, lang).employer}</strong>
                    <br />
                    <span lang={lang} style={{ color: 'var(--text-muted)' }}>
                      {jobWords(j!, lang).title} · {rupees(j!.payPerMonth)}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}
        <p className="hint">
          <span lang={lang}>
            {t(
              'और नौकरियाँ देखने के लिए काम या जगह बदलिए।',
              'વધુ નોકરીઓ જોવા માટે કામ કે જગ્યા બદલો.',
              'To see more jobs, add more work or places.',
            )}
          </span>
        </p>
      </div>
      <Dock split>
        <Btn kind="secondary" hi={t('जगह बदलें', 'જગ્યા બદલો', 'Change places')} en="Change places" onClick={() => go('places')} />
        <Btn hi={t('काम जोड़ें', 'કામ ઉમેરો', 'Add work')} en="Add work" onClick={() => go('skills')} />
      </Dock>
    </main>
  )
}
