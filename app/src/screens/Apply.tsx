// After Haan: the phone number (first time only), proof of skill, then the
// guide's congratulations (APP_HANDOFF section 6, steps 6–8). The first
// congratulations also asks how the employer should get in touch
// (open decision 6, following its recommendation).

import { useEffect, useRef, useState } from 'react'
import { Btn, Dock, TopBar } from '../components/Bits'
import { Check } from '../components/Icons'
import { MicButton } from '../components/Mic'
import { Picture } from '../components/Pictures'
import { GuideArt, Stage } from '../components/Stage'
import { CONTACTS, SKILLS, choiceAudio, type ContactId } from '../data/choices'
import { useApp, useIntro, useLine } from '../lib/app'
import { fold, formatPhone, matchChoices, parsePhone, rupees, validPhone } from '../lib/hindi'
import { useListen } from '../lib/listen'
import { jobById } from '../lib/recommend'
import type { Proof } from '../lib/store'
import { playClip, speak } from '../lib/voice'
import { Ask } from './Ask'

export function PhoneScreen() {
  const { state, dispatch, go, back } = useApp()
  const line = useLine()
  return (
    <Ask<string>
      id="phone"
      onBack={back}
      intro={[line('phone_ask')]}
      parse={(t) => {
        const p = parsePhone(t)
        return p.length ? p : null
      }}
      show={formatPhone}
      check={(v) =>
        v && validPhone(v)
          ? null
          : { hi: '10 अंकों का मोबाइल नंबर लिखिए', en: 'Type a 10-digit mobile number' }
      }
      confirmLine="is_right"
      field={{
        hi: 'आपका फ़ोन नंबर',
        en: 'Your phone number',
        placeholder: '98765 43210',
        inputMode: 'tel',
        autoComplete: 'tel-national',
        maxLength: 14,
      }}
      initial={state.seeker.phone || null}
      onDone={(phone) => {
        dispatch({ type: 'seeker', patch: { phone } })
        go('proof')
      }}
    />
  )
}

type ProofStep = 'ask' | 'show' | 'where' | 'how'

export function ProofScreen() {
  const { state, dispatch, go, back, openMenu } = useApp()
  const line = useLine()
  const guide = state.seeker.guide
  const job = jobById(state.applyingFor)
  const [step, setStep] = useState<ProofStep>('ask')
  const [file, setFile] = useState<{ url: string; kind: 'photo' | 'video'; name: string } | null>(null)
  const listen = useListen()

  useIntro(step === 'ask' ? [line('proof_ask')] : [], `proof-${step}`)

  useEffect(() => () => {
    if (file) URL.revokeObjectURL(file.url)
  }, [file])

  function finish(proof: Proof) {
    dispatch({ type: 'apply', proof })
    go('congrats')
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
        // Word boundaries don't work on Devanagari in JS regexes, so compare words.
        const t = fold(alts.join(' '))
        const words = t.split(/[\s,.।?!]+/)
        if (t.includes('नहीं') || t.includes('nahi') || words.includes('ना') || words.includes('no')) return no()
        if (t.includes('किया') || words.some((w) => ['हां', 'हा', 'जी', 'yes', 'haan', 'han', 'ha'].includes(w)))
          return yes()
        void speak(line('retry'))
      },
      () => void speak(line('retry')),
    )
  }

  if (step === 'where' || step === 'how') {
    const how = step === 'how'
    return (
      <Ask<string>
        id={`proof-${step}`}
        onBack={() => setStep(how ? 'ask' : 'show')}
        intro={how ? [line('proof_no')] : []}
        parse={(t) => (t.trim().length >= 2 ? t.trim() : null)}
        show={(v) => v}
        check={(v) => (v && v.length >= 2 ? null : { hi: 'थोड़ा लिखकर बताइए', en: 'Write a few words' })}
        confirmLine="heard_right"
        field={
          how
            ? { hi: 'आपने यह काम कैसे सीखा?', en: 'How did you learn it?', placeholder: 'जैसे: माँ से सीखा', inputMode: 'text' }
            : { hi: 'आपने कहाँ काम किया?', en: 'Where did you work?', placeholder: 'जैसे: गुप्ता टेलर्स, 2 साल', inputMode: 'text' }
        }
        onDone={(text) =>
          finish(
            how
              ? { workedBefore: false, kind: 'voice', howLearned: text }
              : { workedBefore: true, kind: 'voice', where: text },
          )
        }
      />
    )
  }

  const skill = SKILLS.find((s) => s.id === job?.skill)

  return (
    <main className="screen" data-guide={guide}>
      <TopBar onBack={step === 'show' ? () => setStep('ask') : back} onMenu={openMenu} />
      <Stage guide={guide} />
      <div className="body">
        {job && step === 'ask' && (
          <p className="hint">
            <span lang="hi">
              {job.employerHi} · {skill?.hi}
            </span>
            <br />
            {job.employer} · {rupees(job.payPerMonth)} a month
          </p>
        )}

        {step === 'show' && !file && (
          <div className="proof-grid">
            {(['photo', 'video'] as const).map((kind) => (
              <label key={kind} className="tile">
                <Picture name={kind} />
                <span className="tile__hi" lang="hi">
                  {kind === 'photo' ? 'फ़ोटो' : 'वीडियो'}
                </span>
                <span className="tile__en">{kind === 'photo' ? 'Photo' : 'Short video'}</span>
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
              <span className="tile__hi" lang="hi">
                बोलकर बताएँ
              </span>
              <span className="tile__en">Tell me</span>
            </button>
          </div>
        )}

        {step === 'show' && file && (
          <div className="proof-preview">
            {file.kind === 'photo' ? (
              <img src={file.url} alt="Your photo" />
            ) : (
              <video src={file.url} muted playsInline />
            )}
            <span>
              <span lang="hi" style={{ fontWeight: 600 }}>
                {file.kind === 'photo' ? 'फ़ोटो तैयार है' : 'वीडियो तैयार है'}
              </span>
              <br />
              <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                {file.kind === 'photo' ? 'Your photo is ready' : 'Your video is ready'}
              </span>
            </span>
          </div>
        )}
      </div>

      {step === 'ask' ? (
        <Dock split>
          <Btn kind="secondary" hi="नहीं" en="No" onClick={no} />
          {listen.supported && <MicButton state={listen.state} guide={guide} onPress={pressMic} quiet />}
          <Btn hi="हाँ, किया है" en="Yes, I have" onClick={yes} />
        </Dock>
      ) : file ? (
        <Dock split>
          <Btn kind="secondary" hi="बदलें" en="Change" onClick={() => setFile(null)} />
          <Btn
            hi="भेजें"
            en="Send"
            onClick={() => finish({ workedBefore: true, kind: file.kind, fileName: file.name })}
          />
        </Dock>
      ) : (
        <Dock>
          <Btn
            kind="quiet"
            hi="अभी नहीं, आगे बढ़ें"
            en="Not now, continue"
            onClick={() => finish({ workedBefore: true, kind: 'none' })}
          />
        </Dock>
      )}
    </main>
  )
}

export function CongratsScreen() {
  const { state, go } = useApp()
  const line = useLine()
  const { guide, name, contact } = state.seeker
  const job = jobById(state.applyingFor)
  useIntro(contact ? [line('congrats'), line('next_job')] : [line('congrats')], `congrats-${state.applyingFor}`)

  return (
    <main className="screen" data-guide={guide}>
      <div style={{ height: 'calc(12px + env(safe-area-inset-top, 0px))' }} />
      <section className="celebrate" aria-labelledby="congrats-title">
        <span className="celebrate__seal" aria-hidden="true">
          <Check />
        </span>
        <h1 className="celebrate__title" id="congrats-title" lang="hi">
          बधाई हो, {name} जी!
        </h1>
        {job && (
          <>
            <p className="celebrate__line" lang="hi">
              आपकी जानकारी {job.employerHi} को भेज दी गई है।
            </p>
            <p className="celebrate__en">
              Congratulations, {name} ji! Your details have been sent to {job.employer}.
            </p>
          </>
        )}
        <GuideArt id={guide} size="lg" />
      </section>
      <div className="body">
        <p className="hint">
          <span lang="hi">वे आपकी जानकारी देखकर आपसे संपर्क करेंगे।</span>
          <br />
          They’ll look at your details and get in touch.
        </p>
      </div>
      <Dock>
        {contact ? (
          <Btn block hi="अगली नौकरी देखें" en="See the next job" onClick={() => go('jobs')} />
        ) : (
          <Btn block hi="आगे बढ़ें" en="Continue" onClick={() => go('contact')} />
        )}
      </Dock>
    </main>
  )
}

export function ContactScreen() {
  const { state, dispatch, go, back, openMenu } = useApp()
  const line = useLine()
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
    await playClip(choiceAudio('contact', id, guide))
    await speak(line('next_job'))
    go('jobs')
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
                <span className="option__hi" lang="hi">
                  {c.hi}
                </span>
                <span className="option__en">
                  {c.en}
                  {state.seeker.phone && ` · ${formatPhone(state.seeker.phone)}`}
                </span>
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
      {listen.supported && (
        <Dock>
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
        </Dock>
      )}
    </main>
  )
}

export function DoneScreen() {
  const { state, go, openMenu } = useApp()
  const line = useLine()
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
              <span lang="hi">आपने इन नौकरियों के लिए हाँ कहा:</span> · You said Haan to:
            </p>
            <ul className="summary">
              {applied.map((j) => (
                <li key={j!.id}>
                  <Check />
                  <span>
                    <strong>{j!.employer}</strong>
                    <br />
                    <span lang="hi" style={{ color: 'var(--text-muted)' }}>
                      {j!.titleHi} · {rupees(j!.payPerMonth)}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}
        <p className="hint">
          <span lang="hi">और नौकरियाँ देखने के लिए काम या जगह बदलिए।</span>
          <br />
          To see more jobs, add more work or places.
        </p>
      </div>
      <Dock split>
        <Btn kind="secondary" hi="जगह बदलें" en="Change places" onClick={() => go('places')} />
        <Btn hi="काम जोड़ें" en="Add work" onClick={() => go('skills')} />
      </Dock>
    </main>
  )
}
