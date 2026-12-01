// Getting to know the person: name, age, skills and places (APP_HANDOFF
// section 6, steps 1–4).

import { useRef, useState } from 'react'
import { Btn, Dock, TopBar } from '../components/Bits'
import { Check, Keyboard } from '../components/Icons'
import { MicButton, SideButton } from '../components/Mic'
import { Picture } from '../components/Pictures'
import { GUIDE_NAME, Stage } from '../components/Stage'
import {
  CITIES,
  OTHER_PLACE_WORDS,
  PLACES,
  RADII_KM,
  SKILLS,
  choiceAudio,
  label,
  type PlaceId,
  type SkillId,
} from '../data/choices'
import { placesLine, say, skillsLine, type GuideId, type LineId } from '../data/script'
import { useApp, useIntro, useLang, useLine, useT } from '../lib/app'
import { cleanName, fold, matchChoices, parseAge, validAge, years } from '../lib/hindi'
import type { Lang } from '../lib/i18n'
import { useListen } from '../lib/listen'
import { recommend } from '../lib/recommend'
import { prefetch, playClip, speak } from '../lib/voice'
import { Ask } from './Ask'

const STEPS = 4

export function NameScreen() {
  const { state, dispatch, go, back } = useApp()
  const line = useLine()
  const t = useT()
  const guide = state.seeker.guide
  const lang = state.seeker.lang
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
      check={(v) => (v && v.trim().length >= 2 ? null : { hi: t('अपना नाम लिखिए', 'તમારું નામ લખો', 'Type your name'), en: 'Type your name' })}
      confirmLine="heard_right"
      field={{
        hi: t('आपका नाम', 'તમારું નામ', 'Your name'),
        en: 'Your name',
        placeholder:
          guide === 'lakshmi'
            ? t('जैसे: सुनीता', 'જેમ કે: સુનીતા', 'e.g. Sunita')
            : t('जैसे: रमेश', 'જેમ કે: રમેશ', 'e.g. Ramesh'),
        inputMode: 'text',
        autoComplete: 'given-name',
        maxLength: 40,
      }}
      initial={state.seeker.name || null}
      onDone={(name) => {
        dispatch({ type: 'seeker', patch: { name: name.trim() } })
        prefetch(guideAudio(guide, lang))
        go('age')
      }}
      // She has only just introduced herself, so turning her off waits for the
      // next question (iteration 13). Off already, there's no one to switch to.
      leave={false}
      above={
        state.seeker.guideOff ? undefined : (
          <div className="switch-guide">
            <Btn
              kind="quiet"
              hi={t(
                `${GUIDE_NAME[other].hi} से बात करें`,
                `${GUIDE_NAME[other].gu} સાથે વાત કરો`,
                `Talk to ${GUIDE_NAME[other].en} instead`,
              )}
              en={`Talk to ${GUIDE_NAME[other].en} instead`}
              onClick={switchGuide}
            />
          </div>
        )
      }
    />
  )
}

/** Every line this guide might say next, to fetch ahead on patchy data. */
function guideAudio(guide: GuideId, lang: Lang) {
  const ids: LineId[] = [
    'age_ask', 'is_right', 'skills_n', 'skills_w', 'skills_m', 'places_n', 'places_w', 'places_m',
    'shelf_intro', 'job_na', 'phone_ask', 'congrats', 'proof_offer', 'proof_ask', 'next_job', 'guide_off',
  ]
  return [
    ...ids.map((id) => say(id, guide, lang).audio),
    ...SKILLS.map((s) => choiceAudio('skill', s.id, guide, lang)),
    ...PLACES.map((p) => choiceAudio('place', p.id, guide, lang)),
  ]
}

/** Shown under the question the whole time (iteration 03): several can be picked. */
function ManyHint() {
  const t = useT()
  const lang = useLang()
  return (
    <p className="many-hint">
      <span className="many-hint__icons" aria-hidden="true">
        <Check />
        <Check />
      </span>
      <span>
        <span lang={lang}>{t('जितने चाहें, उतने चुनिए', 'જેટલા જોઈએ, એટલા પસંદ કરો', 'Pick as many as you like')}</span>
      </span>
    </p>
  )
}

export function AgeScreen() {
  const { state, dispatch, go, back } = useApp()
  const line = useLine()
  const t = useT()
  const lang = state.seeker.lang
  return (
    <Ask<number>
      id="age"
      step={2}
      onBack={back}
      intro={[line('age_ask')]}
      parse={parseAge}
      show={(v) => years(v, lang)}
      check={(v) =>
        validAge(v)
          ? null
          : { hi: t('अपनी उम्र अंकों में लिखिए, जैसे 24', 'તમારી ઉંમર અંકોમાં લખો, જેમ કે 24', 'Type your age in numbers, like 24'), en: 'Type your age in numbers, like 24' }
      }
      confirmLine="is_right"
      field={{ hi: t('आपकी उम्र', 'તમારી ઉંમર', 'Your age'), en: 'Your age', placeholder: '24', inputMode: 'numeric', maxLength: 2 }}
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
  const t = useT()
  useIntro([line('under18')], 'under18')
  return (
    <main className="screen" data-guide={state.seeker.guide}>
      <TopBar onBack={back} onMenu={openMenu} />
      <Stage guide={state.seeker.guide} />
      <div className="body" />
      <Dock>
        <Btn block hi={t('उम्र बदलें', 'ઉંમર બદલો', 'Change my age')} en="Change my age" kind="secondary" onClick={() => go('age')} />
      </Dock>
    </main>
  )
}

export function SkillsScreen() {
  const { state, dispatch, go, back, openMenu } = useApp()
  const line = useLine()
  const t = useT()
  const { guide, gender, lang } = state.seeker
  const [skills, setSkills] = useState<SkillId[]>(state.seeker.skills)
  const [other, setOther] = useState(state.seeker.otherSkill)
  const [typing, setTyping] = useState(false)
  const listen = useListen()
  const misses = useRef(0)

  useIntro([line(skillsLine(gender))], 'skills')

  function toggle(id: SkillId) {
    const on = !skills.includes(id)
    setSkills((s) => (on ? [...s, id] : s.filter((x) => x !== id)))
    if (on) void playClip(choiceAudio('skill', id, guide, lang))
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
          void playClip(choiceAudio('skill', first, guide, lang))
        } else {
          // Not one of the pictures: keep what they said as "something else".
          setSkills((s) => (s.includes('other') ? s : [...s, 'other']))
          setOther(alts[0])
          void playClip(choiceAudio('skill', 'other', guide, lang))
        }
      },
      (why) => {
        misses.current += 1
        void speak(line(why === 'denied' || misses.current >= 2 ? 'fallback_pick' : 'retry'))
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
        <ManyHint />
        {listen.state === 'listening' && (
          <p className="live" aria-live="polite">
            {listen.interim}
          </p>
        )}
        <div className="tiles" role="group" aria-label="The work you know. Pick as many as you like.">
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
              <span className="tile__hi" lang={lang}>
                {label(s, lang)}
              </span>
            </button>
          ))}
        </div>
        {skills.includes('other') && (typing || other) && (
          <div className="field">
            <label className="field__label" htmlFor="other-skill">
              <span className="hi" lang={lang}>
                {t('कौन-सा काम?', 'કયું કામ?', 'Which work?')}
              </span>
            </label>
            <input
              id="other-skill"
              className="field__input"
              type="text"
              autoComplete="off"
              placeholder={t('जैसे: पेंटिंग', 'જેમ કે: પેઇન્ટિંગ', 'e.g. Painting')}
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
          <SideButton icon={<Keyboard />} hi={t('चुनिए', 'પસંદ કરો', 'Pick')} en="Pick" label="Pick pictures" onClick={() => undefined} />
        )}
        <div style={{ flex: 1 }}>
          <Btn
            block
            kind={ready ? 'primary' : 'secondary'}
            hi={
              ready
                ? t(`आगे बढ़ें · ${skills.length} चुने`, `આગળ વધો · ${skills.length} પસંદ`, `Continue · ${skills.length} picked`)
                : t('कोई काम चुनिए', 'કોઈ કામ પસંદ કરો', 'Pick at least one')
            }
            en={ready ? `Continue · ${skills.length} picked` : 'Pick at least one'}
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
  const t = useT()
  const { guide, gender, lang } = state.seeker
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
    if (next && !on[id]) void playClip(choiceAudio('place', id, guide, lang))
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
        const another = OTHER_PLACE_WORDS.some((w) => fold(text).includes(fold(w)))
        const found = matchChoices(text, PLACES).filter((id) => !(id === 'town' && another))
        if (cities.length && !found.includes('city')) found.push('city')
        const km = fold(text).match(/(\d+)\s*(km|किलो|कि\.मी|કિલો|કિ\.મી)/)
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
      (why) => {
        misses.current += 1
        void speak(line(why === 'denied' || misses.current >= 2 ? 'fallback_pick' : 'retry'))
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
  const picked = Number(on.near) + Number(on.town) + Number(on.city)

  return (
    <main className="screen" data-guide={guide}>
      <TopBar onBack={back} step={4} steps={STEPS} onMenu={openMenu} />
      <Stage guide={guide} size="sm" />
      <div className="body">
        <ManyHint />
        {listen.state === 'listening' && (
          <p className="live" aria-live="polite">
            {listen.interim}
          </p>
        )}
        <div className="options" role="group" aria-label="Where you would like to work. Pick as many as you like.">
          {PLACES.map((p) => (
            <div key={p.id}>
              <button type="button" className="option" aria-pressed={on[p.id]} onClick={() => toggle(p.id)}>
                <Picture name={p.id} />
                <span className="option__text">
                  <span className="option__hi" lang={lang}>
                    {label(p, lang)}
                  </span>
                  <span className="option__en" lang={lang}>
                    {p.id === 'near' && t('पैदल', 'ચાલીને', 'Walking distance')}
                    {p.id === 'town' && t('बस या ऑटो से', 'બસ કે રિક્ષાથી', 'By bus or auto')}
                    {p.id === 'city' && t('शहर बदलने को तैयार', 'શહેર બદલવા તૈયાર', 'Ready to move')}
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
                      <span lang={lang}>{label(c, lang)}</span>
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
            hi={
              ready
                ? t(`नौकरियाँ देखें · ${picked} चुनीं`, `નોકરીઓ જુઓ · ${picked} પસંદ`, `See jobs · ${picked} picked`)
                : t('कोई जगह चुनिए', 'કોઈ જગ્યા પસંદ કરો', 'Pick at least one')
            }
            en={ready ? `See jobs · ${picked} picked` : 'Pick at least one'}
            onClick={next}
            disabled={!ready}
          />
        </div>
      </Dock>
    </main>
  )
}
