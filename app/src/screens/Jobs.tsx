// Jobs, in two parts (iteration 04).
//
// The shelf: every job that fits the person's work and places, read by
// pictures and numbers rather than text, at most six to start with. The guide
// introduces it in one line. Since iteration 09 it's two columns of tall cards,
// Pinterest-style, with the workplace photo first and only the pay, the work
// and the distance under it. Before that it was a list of rows, which the
// owner found a little overwhelming too.
//
// The card: tapping a job opens it full screen (APP_HANDOFF section 7) and the
// guide reads it out while its reel plays. Next and Previous buttons on the
// photo move between jobs; they only move, they never decide. The first time a
// card opens, the guide tells the person about them. Na means "not for me":
// the job leaves the shelf and the next one opens. Back returns to the shelf.

import { useEffect, useRef, useState } from 'react'
import { Btn, Dock, TopBar } from '../components/Bits'
import {
  Back,
  Check,
  Clock,
  Close,
  Flag,
  Forward,
  Person,
  Pin,
  Replay,
  Room,
  Share,
  Speaker,
  SpeakerOff,
  VerifiedSeal,
} from '../components/Icons'
import { Picture } from '../components/Pictures'
import { Spoken } from '../components/Spoken'
import { GuideAvatar, Stage } from '../components/Stage'
import { jobWords } from '../data/jobs-gu'
import { PHOTO_FOCUS, jobAudio, type Job } from '../data/jobs'
import type { GuideId, Said } from '../data/script'
import { useApp, useIntro, useLang, useLine, useT } from '../lib/app'
import { rupees } from '../lib/hindi'
import { pick, type Lang } from '../lib/i18n'
import { jobById } from '../lib/recommend'
import type { AppState } from '../lib/store'
import { setMuted, speak, useVoice } from '../lib/voice'

/** Whether the guide has told the person about Next and Previous yet (once per visit). */
let navTold = false

/** How many jobs the shelf shows before "See more", so it never overwhelms. */
const SHELF_FIRST = 6

/** The jobs on the shelf: this round's matches, minus the ones the person said Na to. */
export function shelfJobs(state: AppState): Job[] {
  return state.round
    .map((id) => jobById(id))
    .filter((j): j is Job => Boolean(j) && state.decisions[j!.id] !== 'na')
}

function jobSaid(job: Job, guide: GuideId, lang: Lang): Said {
  return { text: jobWords(job, lang).say, lang, audio: jobAudio(job.id, guide, lang) }
}

/* ── The shelf ─────────────────────────────────────────────────────────── */

export function ShelfScreen() {
  const { state, dispatch, go, back, openMenu } = useApp()
  const line = useLine()
  const t = useT()
  const lang = useLang()
  const guide = state.seeker.guide
  const jobs = shelfJobs(state)
  const undecided = jobs.filter((j) => !state.decisions[j.id])
  const anyHaan = jobs.some((j) => state.decisions[j.id] === 'haan')
  const [all, setAll] = useState(jobs.length <= SHELF_FIRST)
  const shown = all ? jobs : jobs.slice(0, SHELF_FIRST)

  // Nothing at all fits: say so on the next screen.
  useEffect(() => {
    if (!jobs.length) go('done')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // First visit: "Here are some jobs…". Back from applying: "Shall we look at
  // the next job?". Every job answered: "That's all for now".
  const intro = [line(!undecided.length ? 'jobs_none' : anyHaan ? 'next_job' : 'shelf_intro')]
  useIntro(intro, `shelf-${intro[0].audio}`)

  if (!jobs.length) return null

  function open(job: Job) {
    dispatch({ type: 'open', jobId: job.id })
    go('job')
  }

  return (
    <main className="screen" data-guide={guide}>
      <TopBar onBack={back} onMenu={openMenu} />
      <Stage guide={guide} size="sm" />
      <div className="body">
        <p className="shelf__count">
          <span lang={lang}>
            {jobs.length} {t('नौकरियाँ मिलीं', 'નોકરીઓ મળી', jobs.length === 1 ? 'job found' : 'jobs found')}
          </span>
        </p>
        <ul className="pins" aria-label="Jobs that fit your work and places">
          {shown.map((job, i) => (
            <li key={job.id}>
              <ShelfCard job={job} nearest={i === 0 && job.distanceKm !== null} applied={state.decisions[job.id] === 'haan'} onOpen={() => open(job)} />
            </li>
          ))}
        </ul>
        {!all && (
          <Btn
            kind="quiet"
            hi={t(
              `${jobs.length - SHELF_FIRST} और नौकरियाँ देखें`,
              `બીજી ${jobs.length - SHELF_FIRST} નોકરીઓ જુઓ`,
              `See ${jobs.length - SHELF_FIRST} more`,
            )}
            en={`See ${jobs.length - SHELF_FIRST} more`}
            onClick={() => setAll(true)}
          />
        )}
        <p className="sample-note" lang={lang}>
          {t('नमूना नौकरियाँ, असली नहीं', 'નમૂનાની નોકરીઓ, સાચી નથી', 'Sample data · not real listings')}
        </p>
      </div>
      {/* Iteration 11: widening the search sits in the bottom bar, sticky, as
          every other screen's buttons do. With two columns of cards, both
          first cards still fit above it. */}
      <Dock split>
        <Btn kind="secondary" hi={t('जगह बदलें', 'જગ્યા બદલો', 'Change places')} en="Change places" onClick={() => go('places')} />
        <Btn kind="secondary" hi={t('काम जोड़ें', 'કામ ઉમેરો', 'Add work')} en="Add work" onClick={() => go('skills')} />
      </Dock>
    </main>
  )
}

/**
 * One job on the shelf (iteration 09): a tall card, like a pin, so the
 * workplace photo is what the eye meets first. Under it only the pay, the work
 * and how far. The hours are on the full card, where the guide also reads them.
 */
function ShelfCard({ job, nearest, applied, onOpen }: { job: Job; nearest: boolean; applied: boolean; onOpen: () => void }) {
  const lang = useLang()
  const t = useT()
  const w = jobWords(job, lang)
  return (
    <button
      type="button"
      className="pin"
      onClick={onOpen}
      aria-label={`${job.employer}, ${job.titleEn}. ${rupees(job.payPerMonth)} a month. ${
        job.city ? job.city : `${job.distanceKm} km away`
      }. ${job.hoursEn}. Verified.${applied ? ' You said Haan.' : nearest ? ' Nearest.' : ''}`}
    >
      <span className="pin__photo" aria-hidden="true">
        <img
          src={job.image}
          alt=""
          width={960}
          height={540}
          style={{ objectPosition: `${PHOTO_FOCUS[job.id] ?? '50%'} 50%` }}
          draggable={false}
          loading="lazy"
        />
        {applied ? (
          <span className="tag tag--applied pin__tag">
            <Check />
            <span lang={lang}>{t('हाँ कहा', 'હા કહી', 'Applied')}</span>
          </span>
        ) : nearest ? (
          <span className="tag tag--near pin__tag" lang={lang}>
            {t('सबसे पास', 'સૌથી નજીક', 'Nearest')}
          </span>
        ) : null}
        <span className="pin__verified" title="Verified">
          <VerifiedSeal />
        </span>
        <span className="pin__skill">
          <Picture name={job.skill} />
        </span>
      </span>
      <span className="pin__body" aria-hidden="true">
        <span className="pin__pay">
          {rupees(job.payPerMonth)}
          <small lang={lang}>{t(' महीना', ' મહિને', ' a month')}</small>
        </span>
        <span className="pin__title" lang={lang}>
          {w.title}
        </span>
        <span className="pin__where">
          <Pin />
          {job.city ? <span lang={lang}>{w.city}</span> : `${job.distanceKm} km`}
        </span>
      </span>
    </button>
  )
}

/* ── One job, full screen ──────────────────────────────────────────────── */

export function CardScreen() {
  const { state, dispatch, go, backTo, openMenu } = useApp()
  const line = useLine()
  const t = useT()
  const lang = useLang()
  const guide = state.seeker.guide
  const off = state.seeker.guideOff
  const voice = useVoice()
  const jobs = shelfJobs(state)
  const index = jobs.findIndex((j) => j.id === state.openJob)
  const job = index >= 0 ? jobs[index] : null
  const applied = job ? state.decisions[job.id] === 'haan' : false
  const [leaving, setLeaving] = useState(false)
  const [reported, setReported] = useState(false)
  const [enter, setEnter] = useState<'next' | 'prev' | null>(null)
  const lastSpoken = useRef<string | null>(null)
  const afterNa = useRef(false)

  // The job left the shelf (Na on the last one, or a report): back to the shelf.
  useEffect(() => {
    if (!job) backTo('jobs')
  }, [job, backTo])

  // Read each job out as it opens, and again in the new language if it changes.
  useEffect(() => {
    if (!job) return
    const key = `${job.id}-${lang}`
    if (lastSpoken.current === key) return
    lastSpoken.current = key
    // The guide off (iteration 13): nothing is read out, but the job is her
    // current line, so tapping her face brings her back reading it.
    if (off) {
      afterNa.current = false
      void speak(jobSaid(job, guide, lang))
      return
    }
    const lead: Said[] = afterNa.current ? [line('job_na')] : []
    afterNa.current = false
    // After the first job, tell them how to see the others.
    const tail: Said[] = !navTold && jobs.length > 1 ? [line('job_nav')] : []
    if (tail.length) navTold = true
    void speak([...lead, jobSaid(job, guide, lang), ...tail])
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [job?.id, lang])

  if (!job) return null

  function move(to: number, dir: 'next' | 'prev') {
    const target = jobs[to]
    if (!target) return
    setReported(false)
    setEnter(dir)
    dispatch({ type: 'open', jobId: target.id })
  }

  function decide(answer: 'haan' | 'na') {
    if (!job || leaving) return
    if (answer === 'na') {
      // "Not for me": the job leaves the shelf and the next one opens.
      const nextJob = jobs[index + 1] ?? jobs[index - 1] ?? null
      setLeaving(true)
      setTimeout(() => {
        setLeaving(false)
        setReported(false)
        afterNa.current = true
        setEnter('next')
        dispatch({ type: 'decide', jobId: job.id, answer })
        dispatch({ type: 'open', jobId: nextJob?.id ?? null })
      }, 240)
      return
    }
    // Haan, plus a phone number, is the whole application (iteration 01).
    dispatch({ type: 'decide', jobId: job.id, answer })
    if (state.seeker.phone) {
      dispatch({ type: 'apply' })
      go('congrats')
    } else {
      go('phone')
    }
  }

  const sayAudio = jobAudio(job.id, guide, lang)
  const showSubtitles = voice.speaking && voice.caption?.audio === sayAudio
  const leadCaption = voice.caption && voice.caption.audio !== sayAudio ? voice.caption : null
  const nextJob = jobs[index + 1]

  return (
    <main className="jobs" data-guide={guide}>
      <header className="jobs__bar">
        <button type="button" className="icon-btn" onClick={() => backTo('jobs')} aria-label="Back to all jobs">
          <Back />
        </button>
        {off ? (
          <>
            <p className="jobs__title" lang={lang}>
              {t('आपके लिए नौकरियाँ', 'તમારા માટે નોકરીઓ', 'Jobs for you')}
            </p>
            <GuideAvatar />
          </>
        ) : (
          <div className="mini-bubble" role="status" aria-live="polite">
            <span className="mini-bubble__face" aria-hidden="true">
              <img src={`/illustrations/${guide}.webp`} alt="" width={420} height={600} />
            </span>
            <span className="mini-bubble__text" lang={leadCaption?.lang ?? lang}>
              {leadCaption ? (
                <Spoken text={leadCaption.text} src={voice.speaking ? leadCaption.audio : null} />
              ) : (
                t('आपके लिए नौकरियाँ', 'તમારા માટે નોકરીઓ', 'Jobs for you')
              )}
            </span>
          </div>
        )}
        <button type="button" className="icon-btn" onClick={openMenu} aria-label="Your details and settings">
          <Person />
        </button>
      </header>

      <JobCard
        key={job.id}
        job={job}
        guide={guide}
        lang={lang}
        position={index + 1}
        total={jobs.length}
        leaving={leaving}
        enter={enter}
        applied={applied}
        off={off}
        subtitles={showSubtitles}
        onReplay={() => void speak(jobSaid(job, guide, lang))}
        onNext={() => move(index + 1, 'next')}
        onPrev={() => move(index - 1, 'prev')}
        hintNav={!off && voice.caption?.audio === line('job_nav').audio}
        reported={reported}
        onReport={() => {
          setReported(true)
          setTimeout(() => {
            setReported(false)
            dispatch({ type: 'report', jobId: job.id })
            dispatch({ type: 'open', jobId: (jobs[index + 1] ?? jobs[index - 1])?.id ?? null })
          }, 1600)
        }}
      />
      <p className="sample-note" lang={lang}>
        {t('नमूना नौकरी, असली नहीं', 'નમૂનાની નોકરી, સાચી નથી', 'Sample data · not a real listing')}
      </p>

      {applied ? (
        <Dock>
          <Btn
            block
            kind="secondary"
            hi={nextJob ? t('अगली नौकरी', 'આગલી નોકરી', 'Next job') : t('सभी नौकरियाँ', 'બધી નોકરીઓ', 'All jobs')}
            en={nextJob ? 'Next job' : 'All jobs'}
            onClick={() => (nextJob ? move(index + 1, 'next') : backTo('jobs'))}
          />
        </Dock>
      ) : (
        <Dock split>
          <Btn kind="secondary" icon={<Close />} hi={t('ना', 'ના', 'No')} en="No" onClick={() => decide('na')} />
          <Btn icon={<Check />} hi={t('हाँ', 'હા', 'Yes')} en="Yes" onClick={() => decide('haan')} />
        </Dock>
      )}
    </main>
  )
}

function JobCard({
  job,
  guide,
  lang,
  position,
  total,
  leaving,
  enter,
  applied,
  off,
  subtitles,
  onReplay,
  onNext,
  onPrev,
  hintNav,
  onReport,
  reported,
}: {
  job: Job
  guide: GuideId
  lang: Lang
  position: number
  total: number
  leaving: boolean
  enter: 'next' | 'prev' | null
  applied: boolean
  /** The guide is off (iteration 13), so there's nothing to replay or mute. */
  off: boolean
  subtitles: boolean
  onReplay: () => void
  onNext: () => void
  onPrev: () => void
  /** The guide is telling the person about these buttons right now. */
  hintNav: boolean
  onReport: () => void
  reported: boolean
}) {
  const voice = useVoice()
  const t = useT()
  const w = jobWords(job, lang)
  const hasNext = position < total
  const hasPrev = position > 1

  return (
    <article
      className="card"
      aria-label={`${job.employer}, job ${position} of ${total}`}
      data-leaving={leaving}
      data-enter={enter ?? undefined}
    >
      <div className="reel" data-playing={voice.speaking}>
        <img
          src={job.image}
          alt={`Photo of the workplace at ${job.employer}`}
          width={960}
          height={540}
          style={{ objectPosition: `${PHOTO_FOCUS[job.id] ?? '50%'} 50%` }}
          draggable={false}
        />
        <div className="reel__shade" />
        <div className="reel__tag">
          <span className="tag" lang={lang}>
            {t('AI से बनी फ़ोटो', 'AI થી બનેલો ફોટો', 'AI-made photo')}
          </span>
        </div>
        <span className="tag reel__count" aria-hidden="true">
          {position} / {total}
        </span>
        {/* Moving between jobs only moves; it never says Na. */}
        {hasPrev && (
          <button type="button" className="reel__nav reel__nav--prev" data-hint={hintNav} onClick={onPrev}>
            <Back />
            <span lang={lang}>{t('पिछली', 'પાછલી', 'Previous')}</span>
          </button>
        )}
        {hasNext && (
          <button type="button" className="reel__nav reel__nav--next" data-hint={hintNav} onClick={onNext}>
            <span lang={lang}>{t('अगली', 'આગલી', 'Next')}</span>
            <Forward />
          </button>
        )}
        {subtitles && (
          <p className="reel__say" lang={lang}>
            <Spoken text={w.say} src={voice.speaking ? jobAudio(job.id, guide, lang) : null} />
          </p>
        )}
        {!off && (
          <div className="reel__controls">
            <button type="button" className="icon-btn" onClick={onReplay} aria-label="Hear this job again">
              <Replay />
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setMuted(!voice.muted)}
              aria-label={voice.muted ? 'Turn sound on' : 'Turn sound off'}
              aria-pressed={voice.muted}
            >
              {voice.muted ? <SpeakerOff /> : <Speaker />}
            </button>
          </div>
        )}
      </div>

      <div className="details">
        <div className="details__head">
          <h2 className="employer" lang={lang}>
            {w.employer}
          </h2>
          <span className="employer__hi" lang={lang}>
            {w.title}
          </span>
        </div>
        <div className="badges">
          <span className="badge badge--verified">
            <VerifiedSeal />
            <span lang={lang}>{t('जाँचा हुआ', 'ચકાસાયેલ', 'Verified')}</span>
          </span>
          {job.badges.includes('women_run') && (
            <span className="badge badge--women">
              <span lang={lang}>{t('महिलाओं का', 'મહિલાઓનું', 'Women-run')}</span>
            </span>
          )}
          {applied && (
            <span className="badge badge--applied">
              <Check />
              <span lang={lang}>{t('आपने हाँ कहा', 'તમે હા કહી', 'You said yes')}</span>
            </span>
          )}
        </div>
        <dl className="facts">
          <div className="fact fact--pay">
            <dt>Pay</dt>
            <dd>
              <span className="pay">
                {rupees(job.payPerMonth)} <small lang={lang}>{t('महीना', 'મહિને', 'a month')}</small>
              </span>
            </dd>
          </div>
          <div className="fact">
            <Pin />
            <dt>Where</dt>
            <dd>
              {job.city ? (
                <>
                  <span className="hi" lang={lang}>
                    {w.city}
                  </span>
                </>
              ) : (
                <>
                  <span className="hi" lang={lang}>
                    {job.distanceKm} km {t('दूर', 'દૂર', 'away')}
                  </span>
                </>
              )}
            </dd>
          </div>
          <div className="fact">
            <Clock />
            <dt>Hours</dt>
            <dd>
              <span className="hi" lang={lang}>
                {w.hours}
              </span>
            </dd>
          </div>
          {w.extra && (
            <div className="fact fact--pay">
              <Room />
              <dt>Also</dt>
              <dd>
                <span className="hi" lang={lang}>
                  {w.extra}
                </span>
              </dd>
            </div>
          )}
        </dl>
        <div className="details__actions">
          <button type="button" className="link-btn" onClick={() => void shareJob(job, guide, lang)}>
            <Share />
            <span>
              <span lang={lang}>{t('परिवार को भेजें', 'પરિવારને મોકલો', 'Share with family')}</span>
            </span>
          </button>
          <button type="button" className="link-btn link-btn--muted" onClick={onReport} disabled={reported}>
            <Flag />
            <span lang={lang}>
              {reported
                ? t('धन्यवाद, ध्यान दिया', 'આભાર, નોંધ લીધી', 'Thanks, noted')
                : t('शिकायत करें', 'ફરિયાદ કરો', 'Report')}
            </span>
          </button>
        </div>
      </div>
    </article>
  )
}

/**
 * Share with family on WhatsApp: the job in words, plus the guide's recording
 * of it where the phone can share files (APP_HANDOFF section 7).
 */
async function shareJob(job: Job, guide: GuideId, lang: Lang) {
  const w = jobWords(job, lang)
  const month = pick(lang, 'महीना', 'મહિને', 'a month')
  const away = pick(lang, 'दूर', 'દૂર', 'away')
  const note = pick(
    lang,
    '(साथी पर देखी गई नमूना नौकरी)',
    '(સાથી પર જોયેલી નમૂનાની નોકરી)',
    '(A sample job from the Saathi prototype)',
  )
  const text = `${w.employer} · ${w.title}\n${rupees(job.payPerMonth)} ${month} · ${
    job.city ? w.city : `${job.distanceKm} km ${away}`
  } · ${w.hours}\n\n${note}`
  const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean }
  try {
    const res = await fetch(jobAudio(job.id, guide, lang))
    if (!res.ok) throw new Error('no recording')
    const file = new File([await res.blob()], `${job.id}.mp3`, { type: 'audio/mpeg' })
    if (nav.canShare?.({ files: [file] })) {
      await nav.share({ text, files: [file] })
      return
    }
    if (nav.share) {
      await nav.share({ text })
      return
    }
  } catch {
    // fall through to a WhatsApp link
  }
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
}
