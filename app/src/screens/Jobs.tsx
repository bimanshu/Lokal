// Job cards, one at a time (APP_HANDOFF section 7). The guide reads each job
// out while its reel plays, with subtitles. Haan applies, Na shows the next
// card, and so does a swipe up.

import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { Btn, Dock } from '../components/Bits'
import { Clock, Flag, Person, Pin, Replay, Room, Share, Speaker, SpeakerOff, VerifiedSeal } from '../components/Icons'
import { PHOTO_FOCUS, jobAudio, type Job } from '../data/jobs'
import type { GuideId, Said } from '../data/script'
import { useApp, useLine } from '../lib/app'
import { rupees } from '../lib/hindi'
import { jobById } from '../lib/recommend'
import { setMuted, speak, useVoice } from '../lib/voice'

function jobSaid(job: Job, guide: GuideId): Said {
  return { hi: job.say.hi, en: job.say.en, audio: jobAudio(job.id, guide) }
}

export function JobsScreen() {
  const { state, dispatch, go, openMenu } = useApp()
  const line = useLine()
  const guide = state.seeker.guide
  const voice = useVoice()
  const round = state.round.map((id) => jobById(id)).filter(Boolean) as Job[]
  const index = round.findIndex((j) => !state.decisions[j.id])
  const job = index >= 0 ? round[index] : null
  const [leaving, setLeaving] = useState(false)
  const [reported, setReported] = useState(false)
  const lastSpoken = useRef<string | null>(null)

  // Nothing left in this round: say so on the next screen.
  useEffect(() => {
    if (!job) go('done')
  }, [job, go])

  // Read each new card out. The first card of a round starts with "I found
  // some jobs for you"; a card after a Na starts with "Here's the next one".
  useEffect(() => {
    if (!job || lastSpoken.current === job.id) return
    const first = index === 0 || round.slice(0, index).every((j) => state.decisions[j.id] === undefined)
    const prev = lastSpoken.current
    lastSpoken.current = job.id
    const lead: Said[] = prev ? [line('job_na')] : first ? [line('jobs_found')] : []
    void speak([...lead, jobSaid(job, guide)])
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [job?.id])

  if (!job) return null

  function decide(answer: 'haan' | 'na') {
    if (!job || leaving) return
    if (answer === 'na') {
      setLeaving(true)
      setTimeout(() => {
        setLeaving(false)
        setReported(false)
        dispatch({ type: 'decide', jobId: job.id, answer })
      }, 240)
    } else {
      dispatch({ type: 'decide', jobId: job.id, answer })
      go(state.seeker.phone ? 'proof' : 'phone')
    }
  }

  const showSubtitles = voice.speaking && voice.caption?.audio === jobAudio(job.id, guide)
  const leadCaption = voice.caption && voice.caption.audio !== jobAudio(job.id, guide) ? voice.caption : null

  return (
    <main className="jobs" data-guide={guide}>
      <header className="jobs__bar">
        <div className="mini-bubble" role="status" aria-live="polite">
          <span className="mini-bubble__face" aria-hidden="true">
            <img src={`/illustrations/${guide}.webp`} alt="" width={420} height={600} />
          </span>
          <span className="mini-bubble__text" lang="hi">
            {leadCaption ? leadCaption.hi : 'आपके लिए नौकरियाँ'}
            <span className="en" lang="en">
              {leadCaption ? leadCaption.en : 'Jobs for you'}
            </span>
          </span>
        </div>
        <button type="button" className="icon-btn" onClick={openMenu} aria-label="Your details and settings">
          <Person />
        </button>
      </header>

      <JobCard
        key={job.id}
        job={job}
        guide={guide}
        position={index + 1}
        total={round.length}
        leaving={leaving}
        subtitles={showSubtitles}
        onReplay={() => void speak(jobSaid(job, guide))}
        onSwipeUp={() => decide('na')}
        reported={reported}
        onReport={() => {
          setReported(true)
          setTimeout(() => {
            setReported(false)
            dispatch({ type: 'report', jobId: job.id })
          }, 1600)
        }}
      />
      <p className="sample-note">Sample data · not a real listing</p>

      <Dock split>
        <Btn kind="secondary" hi="ना" en="Na · No" onClick={() => decide('na')} />
        <Btn hi="हाँ" en="Haan · Yes" onClick={() => decide('haan')} />
      </Dock>
    </main>
  )
}

function JobCard({
  job,
  position,
  total,
  leaving,
  subtitles,
  onReplay,
  onSwipeUp,
  onReport,
  reported,
  guide,
}: {
  guide: GuideId
  job: Job
  position: number
  total: number
  leaving: boolean
  subtitles: boolean
  onReplay: () => void
  onSwipeUp: () => void
  onReport: () => void
  reported: boolean
}) {
  const voice = useVoice()
  const drag = useRef<{ y: number; id: number } | null>(null)
  const [dy, setDy] = useState(0)

  // Swipe up on the reel does what Na does (APP_HANDOFF section 7).
  function down(e: PointerEvent) {
    drag.current = { y: e.clientY, id: e.pointerId }
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  }
  function move(e: PointerEvent) {
    if (!drag.current) return
    setDy(Math.min(0, e.clientY - drag.current.y))
  }
  function up() {
    if (!drag.current) return
    drag.current = null
    if (dy < -90) onSwipeUp()
    setDy(0)
  }

  return (
    <article
      className="card"
      aria-label={`${job.employer}, job ${position} of ${total}`}
      data-leaving={leaving}
      data-dragging={dy !== 0}
      style={dy ? { transform: `translateY(${dy * 0.6}px)`, opacity: 1 + dy / 600 } : undefined}
    >
      <div
        className="reel"
        data-playing={voice.speaking}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        style={{ touchAction: 'pan-x' }}
      >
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
          <span className="tag">AI-made photo</span>
        </div>
        <span className="tag reel__count" aria-hidden="true">
          {position} / {total}
        </span>
        {subtitles && (
          <p className="reel__say" lang="hi">
            {job.say.hi}
          </p>
        )}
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
      </div>

      <div className="details">
        <div className="details__head">
          <h2 className="employer">{job.employer}</h2>
          <span className="employer__hi" lang="hi">
            {job.employerHi} · {job.titleHi}
          </span>
        </div>
        <div className="badges">
          <span className="badge badge--verified">
            <VerifiedSeal />
            <span lang="hi">जाँचा हुआ</span> · Verified
          </span>
          {job.badges.includes('women_run') && (
            <span className="badge badge--women">
              <span lang="hi">महिलाओं का</span> · Women-run
            </span>
          )}
        </div>
        <dl className="facts">
          <div className="fact fact--pay">
            <dt>Pay</dt>
            <dd>
              <span className="pay">
                {rupees(job.payPerMonth)} <small lang="hi">महीना</small>
              </span>
              <span className="en">a month</span>
            </dd>
          </div>
          <div className="fact">
            <Pin />
            <dt>Where</dt>
            <dd>
              {job.city ? (
                <>
                  <span className="hi" lang="hi">
                    {job.cityHi}
                  </span>
                  <span className="en">{job.city}</span>
                </>
              ) : (
                <>
                  <span className="hi" lang="hi">
                    {job.distanceKm} km दूर
                  </span>
                  <span className="en">{job.distanceKm} km away</span>
                </>
              )}
            </dd>
          </div>
          <div className="fact">
            <Clock />
            <dt>Hours</dt>
            <dd>
              <span className="hi" lang="hi">
                {job.hoursHi}
              </span>
              <span className="en">{job.hoursEn}</span>
            </dd>
          </div>
          {job.extraHi && (
            <div className="fact fact--pay">
              <Room />
              <dt>Also</dt>
              <dd>
                <span className="hi" lang="hi">
                  {job.extraHi}
                </span>
                <span className="en">{job.extraEn}</span>
              </dd>
            </div>
          )}
        </dl>
        <div className="details__actions">
          <button type="button" className="link-btn" onClick={() => void shareJob(job, guide)}>
            <Share />
            <span>
              <span lang="hi">परिवार को भेजें</span> · Share with family
            </span>
          </button>
          <button type="button" className="link-btn link-btn--muted" onClick={onReport} disabled={reported}>
            <Flag />
            {reported ? 'Thanks, noted' : 'Report'}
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
async function shareJob(job: Job, guide: GuideId) {
  const text = `${job.employerHi} · ${job.titleHi}\n${rupees(job.payPerMonth)} महीना · ${
    job.city ? job.cityHi : `${job.distanceKm} km दूर`
  } · ${job.hoursHi}\n\n(साथी पर देखी गई नमूना नौकरी · Sample job from the Saathi prototype)`
  const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean }
  try {
    const res = await fetch(jobAudio(job.id, guide))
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
