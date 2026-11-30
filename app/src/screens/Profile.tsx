// Getting to know the person: name, age, skills and places (APP_HANDOFF
// section 6, steps 1–4).

import { useRef, useState } from 'react'
import { Btn, Dock, TopBar } from '../components/Bits'
import { Check, Keyboard } from '../components/Icons'
import { MicButton, SideButton } from '../components/Mic'
import { Picture } from '../components/Pictures'
import { GUIDE_NAME, Stage } from '../components/Stage'
import { CITIES, PLACES, RADII_KM, SKILLS, choiceAudio, type PlaceId, type SkillId } from '../data/choices'
import { placesLine, skillsLine } from '../data/script'
import { useApp, useIntro, useLine } from '../lib/app'
import { cleanName, fold, matchChoices, parseAge, validAge } from '../lib/hindi'
import { useListen } from '../lib/listen'
import { recommend } from '../lib/recommend'
import { prefetch, playClip, speak } from '../lib/voice'
import { Ask } from './Ask'

const STEPS = 4

export function NameScreen() {
  const { state, dispatch, go, back } = useApp()
  const line = useLine()
  const guide = state.seeker.guide
  const other = guide === 'lakshmi' ? 'gopal' : 'lakshmi'

  function switchGuide() {
    dispatch({ type: 'seeker', patch: { guide: other, guideChosenBy: 'person' } })
  }

  return (
    <Ask<string>
      key={guide}
      id={`name-${guide}`}
      step={1}
      onBack={back}
      intro={[line('intro')]}
      parse={(t) => cleanName(t) || null}
      show={(v) => v}
      check={(v) => (v && v.trim().length >= 2 ? null : { hi: 'अपना नाम लिखिए', en: 'Type your name' })}
      confirmLine="heard_right"
      field={{
        hi: 'आपका नाम',
        en: 'Your name',
        placeholder: guide === 'lakshmi' ? 'जैसे: सुनीता' : 'जैसे: रमेश',
        inputMode: 'text',
        autoComplete: 'given-name',
        maxLength: 40,
      }}
      initial={state.seeker.name || null}
      onDone={(name) => {
        dispatch({ type: 'seeker', patch: { name: name.trim() } })
        prefetch(guideAudio(guide))
        go('age')
      }}
      above={
        <div className="switch-guide">
          <Btn
            kind="quiet"
            hi={`${GUIDE_NAME[other].hi} से बात करें`}
            en={`Talk to ${GUIDE_NAME[other].en} instead`}
            onClick={switchGuide}
          />
        </div>
      }
    />
  )
}

/** Every line this guide might say, to fetch ahead on patchy data. */
function guideAudio(guide: 'lakshmi' | 'gopal') {
  const ids = ['age_ask', 'is_right', 'skills_n', 'skills_w', 'skills_m', 'places_n', 'places_w', 'places_m', 'jobs_found', 'job_na', 'phone_ask', 'proof_ask', 'congrats']
  return [
    ...ids.map((id) => `/audio/${guide}/${id}.mp3`),
    ...SKILLS.map((s) => choiceAudio('skill', s.id, guide)),
    ...PLACES.map((p) => choiceAudio('place', p.id, guide)),
  ]
}

export function AgeScreen() {
  const { state, dispatch, go, back } = useApp()
  const line = useLine()
  return (
    <Ask<number>
      id="age"
      step={2}
      onBack={back}
      intro={[line('age_ask')]}
      parse={parseAge}
      show={(v) => `${v} साल`}
      check={(v) =>
        validAge(v) ? null : { hi: 'अपनी उम्र अंकों में लिखिए, जैसे 24', en: 'Type your age in numbers, like 24' }
      }
      confirmLine="is_right"
      field={{ hi: 'आपकी उम्र', en: 'Your age', placeholder: '24', inputMode: 'numeric', maxLength: 2 }}
      initial={state.seeker.age}
      onDone={(age) => {
        dispatch({ type: 'seeker', patch: { age } })
        go(age < 18 ? 'under18' : 'skills')
      }}
    />
  )
}

export function Under18Screen() {
  const { state, go, back, openMenu } = useApp()
  const line = useLine()
  useIntro([line('under18')], 'under18')
  return (
    <main className="screen" data-guide={state.seeker.guide}>
      <TopBar onBack={back} onMenu={openMenu} />
      <Stage guide={state.seeker.guide} />
      <div className="body" />
      <Dock>
        <Btn block hi="उम्र बदलें" en="Change my age" kind="secondary" onClick={() => go('age')} />
      </Dock>
    </main>
  )
}

export function SkillsScreen() {
  const { state, dispatch, go, back, openMenu } = useApp()
  const line = useLine()
  const { guide, gender } = state.seeker
  const [skills, setSkills] = useState<SkillId[]>(state.seeker.skills)
  const [other, setOther] = useState(state.seeker.otherSkill)
  const [typing, setTyping] = useState(false)
  const listen = useListen()
  const misses = useRef(0)

  useIntro([line(skillsLine(gender))], 'skills')

  function toggle(id: SkillId) {
    const on = !skills.includes(id)
    setSkills((s) => (on ? [...s, id] : s.filter((x) => x !== id)))
    if (on) void playClip(choiceAudio('skill', id, guide))
    if (id === 'other') setTyping(on)
  }

  function pressMic() {
    if (listen.state === 'listening') return listen.stop()
    listen.start(
      (alts) => {
        const found = new Set<SkillId>()
        for (const a of alts) matchChoices(a, SKILLS).forEach((id) => found.add(id))
        if (found.size) {
          misses.current = 0
          setSkills((s) => [...new Set([...s, ...found])])
          const first = [...found][0]
          void playClip(choiceAudio('skill', first, guide))
        } else {
          // Not one of the pictures: keep what they said as "something else".
          setSkills((s) => (s.includes('other') ? s : [...s, 'other']))
          setOther(alts[0])
          void playClip(choiceAudio('skill', 'other', guide))
        }
      },
      () => {
        misses.current += 1
        void speak(line(misses.current >= 2 ? 'fallback_pick' : 'retry'))
      },
    )
  }

  function next() {
    dispatch({ type: 'seeker', patch: { skills, otherSkill: skills.includes('other') ? other : '' } })
    go('places')
  }

  const ready = skills.length > 0

  return (
    <main className="screen" data-guide={guide}>
      <TopBar onBack={back} step={3} steps={STEPS} onMenu={openMenu} />
      <Stage guide={guide} size="sm" />
      <div className="body">
        {listen.state === 'listening' && (
          <p className="live" aria-live="polite">
            {listen.interim}
          </p>
        )}
        <div className="tiles" role="group" aria-label="The work you know. Pick one or more.">
          {SKILLS.map((s) => (
            <button
              key={s.id}
              type="button"
              className="tile"
              aria-pressed={skills.includes(s.id)}
              onClick={() => toggle(s.id)}
            >
              {skills.includes(s.id) && (
                <span className="check" aria-hidden="true">
                  <Check />
                </span>
              )}
              <Picture name={s.id} />
              <span className="tile__hi" lang="hi">
                {s.hi}
              </span>
              <span className="tile__en">{s.en}</span>
            </button>
          ))}
        </div>
        {skills.includes('other') && (typing || other) && (
          <div className="field">
            <label className="field__label" htmlFor="other-skill">
              <span className="hi" lang="hi">
                कौन-सा काम?
              </span>{' '}
              · Which work?
            </label>
            <input
              id="other-skill"
              className="field__input"
              type="text"
              autoComplete="off"
              placeholder="जैसे: पेंटिंग"
              value={other}
              onChange={(e) => setOther(e.target.value)}
            />
          </div>
        )}
      </div>
      <Dock>
        {listen.supported ? (
          <MicButton state={listen.state} guide={guide} onPress={pressMic} quiet={ready} />
        ) : (
          <SideButton icon={<Keyboard />} hi="चुनिए" en="Pick" label="Pick pictures" onClick={() => undefined} />
        )}
        <div style={{ flex: 1 }}>
          <Btn
            block
            kind={ready ? 'primary' : 'secondary'}
            hi="आगे बढ़ें"
            en={ready ? 'Continue' : 'Pick at least one'}
            onClick={next}
            disabled={!ready}
          />
        </div>
      </Dock>
    </main>
  )
}

export function PlacesScreen() {
  const { state, dispatch, go, back, openMenu } = useApp()
  const line = useLine()
  const { guide, gender } = state.seeker
  const [places, setPlaces] = useState(state.seeker.places)
  const listen = useListen()
  const misses = useRef(0)

  useIntro([line(placesLine(gender))], 'places')

  const on: Record<PlaceId, boolean> = {
    near: places.near !== null,
    town: places.town,
    city: places.cities !== null,
  }

  function toggle(id: PlaceId, force?: boolean) {
    const next = force ?? !on[id]
    if (next && !on[id]) void playClip(choiceAudio('place', id, guide))
    setPlaces((p) =>
      id === 'near'
        ? { ...p, near: next ? (p.near ?? { radiusKm: 5 }) : null }
        : id === 'town'
          ? { ...p, town: next }
          : { ...p, cities: next ? (p.cities ?? []) : null },
    )
  }

  function toggleCity(city: string) {
    setPlaces((p) => {
      const list = p.cities ?? []
      return { ...p, cities: list.includes(city) ? list.filter((c) => c !== city) : [...list, city] }
    })
  }

  function pressMic() {
    if (listen.state === 'listening') return listen.stop()
    listen.start(
      (alts) => {
        const text = alts.join(' ')
        const cities = matchChoices(text, CITIES)
        const found = matchChoices(text, PLACES).filter((id) => !(id === 'town' && fold(text).includes(fold('दूसरे'))))
        if (cities.length && !found.includes('city')) found.push('city')
        const km = fold(text).match(/(\d+)\s*(km|किलो|कि\.मी)/)
        if (!found.length && !cities.length && !km) {
          misses.current += 1
          void speak(line(misses.current >= 2 ? 'fallback_pick' : 'retry'))
          return
        }
        misses.current = 0
        found.forEach((id) => toggle(id, true))
        if (cities.length) setPlaces((p) => ({ ...p, cities: [...new Set([...(p.cities ?? []), ...cities])] }))
        if (km) {
          const r = Number(km[1])
          const nearest = RADII_KM.reduce((a, b) => (Math.abs(b - r) < Math.abs(a - r) ? b : a))
          setPlaces((p) => ({ ...p, near: { radiusKm: nearest } }))
        }
      },
      () => {
        misses.current += 1
        void speak(line(misses.current >= 2 ? 'fallback_pick' : 'retry'))
      },
    )
  }

  function next() {
    const seeker = { ...state.seeker, places }
    dispatch({ type: 'seeker', patch: { places } })
    dispatch({ type: 'round', jobs: recommend(seeker, state.decisions).map((j) => j.id) })
    go('jobs')
  }

  const ready = on.near || on.town || on.city

  return (
    <main className="screen" data-guide={guide}>
      <TopBar onBack={back} step={4} steps={STEPS} onMenu={openMenu} />
      <Stage guide={guide} size="sm" />
      <div className="body">
        {listen.state === 'listening' && (
          <p className="live" aria-live="polite">
            {listen.interim}
          </p>
        )}
        <div className="options" role="group" aria-label="Where you would like to work. Pick one or more.">
          {PLACES.map((p) => (
            <div key={p.id}>
              <button type="button" className="option" aria-pressed={on[p.id]} onClick={() => toggle(p.id)}>
                <Picture name={p.id} />
                <span className="option__text">
                  <span className="option__hi" lang="hi">
                    {p.hi}
                  </span>
                  <span className="option__en">
                    {p.en}
                    {p.id === 'near' && ' · walking'}
                    {p.id === 'town' && ' · bus or auto'}
                    {p.id === 'city' && ' · ready to move'}
                  </span>
                </span>
                {on[p.id] && (
                  <span className="check" aria-hidden="true">
                    <Check />
                  </span>
                )}
              </button>
              {p.id === 'near' && places.near && (
                <div className="sub" role="radiogroup" aria-label="How far from home">
                  {RADII_KM.map((km) => (
                    <button
                      key={km}
                      type="button"
                      role="radio"
                      className="chip"
                      aria-checked={places.near?.radiusKm === km}
                      onClick={() => setPlaces((x) => ({ ...x, near: { radiusKm: km } }))}
                    >
                      {places.near?.radiusKm === km && <Check />}
                      {km} km
                    </button>
                  ))}
                </div>
              )}
              {p.id === 'city' && places.cities !== null && (
                <div className="sub" role="group" aria-label="Which cities. Leave empty for any city.">
                  {CITIES.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      className="chip"
                      aria-pressed={places.cities?.includes(c.id) ?? false}
                      onClick={() => toggleCity(c.id)}
                    >
                      {places.cities?.includes(c.id) && <Check />}
                      <span lang="hi">{c.hi}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <Dock>
        {listen.supported && <MicButton state={listen.state} guide={guide} onPress={pressMic} quiet={ready} />}
        <div style={{ flex: 1 }}>
          <Btn
            block
            kind={ready ? 'primary' : 'secondary'}
            hi="नौकरियाँ देखें"
            en={ready ? 'See jobs' : 'Pick at least one'}
            onClick={next}
            disabled={!ready}
          />
        </div>
      </Dock>
    </main>
  )
}
