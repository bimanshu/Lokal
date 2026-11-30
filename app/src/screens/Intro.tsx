// The opening: both guides greet together and Lakshmi asks gender, which
// pre-picks the guide (APP_HANDOFF rule 4). "Prefer not to say" lets the
// person pick a guide themselves.

import { useRef, useState } from 'react'
import { Dock, TopBar } from '../components/Bits'
import { Check } from '../components/Icons'
import { MicButton } from '../components/Mic'
import { Picture } from '../components/Pictures'
import { DuoStage, GUIDE_NAME, GUIDE_ROLE, GuideArt } from '../components/Stage'
import { GENDERS, genderAudio, label } from '../data/choices'
import { say, type Gender, type GuideId } from '../data/script'
import { useApp, useIntro, useLang } from '../lib/app'
import { fold, matchChoices } from '../lib/hindi'
import { useListen } from '../lib/listen'
import { playClip, speak } from '../lib/voice'

export function GenderScreen() {
  const { dispatch, go, back } = useApp()
  const lang = useLang()
  const [picked, setPicked] = useState<Gender | null>(null)
  const listen = useListen()
  const misses = useRef({ n: 0 }).current

  useIntro([say('hello_l', 'lakshmi', lang), say('hello_g', 'gopal', lang), say('gender_ask', 'lakshmi', lang)], 'gender')

  async function choose(id: Gender) {
    if (picked) return
    setPicked(id)
    const g = GENDERS.find((x) => x.id === id)!
    dispatch({
      type: 'seeker',
      patch: { gender: id, ...(g.guide ? { guide: g.guide, guideChosenBy: 'default' as const } : {}) },
    })
    await playClip(genderAudio(id, lang))
    go(g.guide ? 'name' : 'pickGuide')
  }

  function pressMic() {
    if (listen.state === 'listening') return listen.stop()
    listen.start(
      (alts) => {
        for (const a of alts) {
          // "Prefer not to say" is checked first, since it contains "no".
          const t = fold(a)
          if (t.includes(fold('नहीं बता')) || t.includes(fold('નથી કહે')) || t.includes(fold('કહેવું નથી')) || t.includes('not'))
            return void choose('unsaid')
          const m = matchChoices(a, GENDERS.filter((x) => x.id !== 'unsaid'))
          if (m.length === 1) return void choose(m[0])
        }
        void speak(say('retry', 'lakshmi', lang))
      },
      (why) => {
        misses.n += 1
        void speak(say(why === 'denied' || misses.n >= 2 ? 'fallback_pick' : 'retry', 'lakshmi', lang))
      },
    )
  }

  return (
    <main className="screen" data-guide="lakshmi">
      <TopBar onBack={back} />
      <DuoStage />
      <div className="body">
        <div className="options" role="group" aria-label="Woman, man, or prefer not to say">
          {GENDERS.map((g) => (
            <button
              key={g.id}
              type="button"
              className="option"
              aria-pressed={picked === g.id}
              onClick={() => void choose(g.id)}
            >
              <Picture name={g.id} />
              <span className="option__text">
                <span className="option__hi" lang={lang}>
                  {label(g, lang)}
                </span>
              </span>
              {picked === g.id && (
                <span className="check" aria-hidden="true">
                  <Check />
                </span>
              )}
            </button>
          ))}
        </div>
        {listen.state === 'listening' && (
          <p className="live" aria-live="polite">
            {listen.interim}
          </p>
        )}
      </div>
      {listen.supported && (
        <Dock>
          <MicButton state={listen.state} guide="lakshmi" onPress={pressMic} />
        </Dock>
      )}
    </main>
  )
}

export function PickGuideScreen() {
  const { dispatch, go, back } = useApp()
  const lang = useLang()
  const [picked, setPicked] = useState<GuideId | null>(null)
  const listen = useListen()

  useIntro([say('pick_guide', 'gopal', lang)], 'pick')

  function choose(id: GuideId) {
    setPicked(id)
    dispatch({ type: 'seeker', patch: { guide: id, guideChosenBy: 'person' } })
    go('name')
  }

  function pressMic() {
    if (listen.state === 'listening') return listen.stop()
    listen.start(
      (alts) => {
        const t = fold(alts.join(' '))
        if (t.includes(fold('लक्ष्मी')) || t.includes(fold('લક્ષ્મી')) || t.includes('lakshmi')) return choose('lakshmi')
        if (t.includes(fold('गोपाल')) || t.includes(fold('ગોપાલ')) || t.includes('gopal')) return choose('gopal')
        void speak(say('retry', 'gopal', lang))
      },
      () => void speak(say('fallback_pick', 'gopal', lang)),
    )
  }

  return (
    <main className="screen" data-guide="gopal">
      <TopBar onBack={back} />
      <DuoStage />
      <div className="body">
        <div className="guide-cards">
          {(['lakshmi', 'gopal'] as const).map((id) => (
            <button
              key={id}
              type="button"
              className="guide-card"
              aria-pressed={picked === id}
              onClick={() => choose(id)}
              data-guide={id}
            >
              {picked === id && (
                <span className="check" aria-hidden="true">
                  <Check />
                </span>
              )}
              <span className="guide-card__art" style={{ background: 'var(--guide-tint)' }}>
                <GuideArt id={id} decorative />
              </span>
              <span className="guide-card__name" style={{ background: 'var(--guide)', color: 'var(--guide-ink)' }}>
                <span className="hi" lang={lang}>
                  {GUIDE_NAME[id][lang]}
                </span>
                <span className="en" lang={lang}>
                  {GUIDE_ROLE[id][lang]}
                </span>
              </span>
            </button>
          ))}
        </div>
        {listen.state === 'listening' && (
          <p className="live" aria-live="polite">
            {listen.interim}
          </p>
        )}
      </div>
      {listen.supported && (
        <Dock>
          <MicButton state={listen.state} guide="gopal" onPress={pressMic} />
        </Dock>
      )}
    </main>
  )
}
