import { Btn, LangSwitch } from '../components/Bits'
import { GuideArt } from '../components/Stage'
import { say } from '../data/script'
import { useApp, useT } from '../lib/app'
import { setAway, speak } from '../lib/voice'

export function Welcome() {
  const { state, go, dispatch } = useApp()
  const t = useT()
  const lang = state.seeker.lang
  const returning = state.resume && state.seeker.name

  function start() {
    // Speaking inside the tap unlocks audio for the rest of the visit.
    void speak([say('hello_l', 'lakshmi', lang), say('hello_g', 'gopal', lang), say('gender_ask', 'lakshmi', lang)])
    go('gender')
  }

  function carryOn() {
    const to = state.resume ?? 'jobs'
    dispatch({ type: 'go', screen: 'welcome' })
    go(to)
  }

  return (
    <main className="welcome">
      <section className="welcome__panel" aria-labelledby="wordmark">
        <h1 className="wordmark" id="wordmark" lang={lang}>
          {t('साथी', 'સાથી', 'Saathi')}
        </h1>
        <p className="wordmark__sub" lang={lang}>
          {t('काम का साथी', 'કામનો સાથી', 'A companion for finding work')}
        </p>
        <div className="welcome__duo">
          <GuideArt id="lakshmi" />
          <GuideArt id="gopal" />
        </div>
      </section>

      <div className="welcome__body">
        {returning ? (
          <p className="promise" lang={lang}>
            {t(`फिर से नमस्ते, ${state.seeker.name} जी!`, `ફરી નમસ્તે, ${state.seeker.name}!`, `Welcome back, ${state.seeker.name}!`)}
          </p>
        ) : (
          <p className="promise" lang={lang}>
            {t(
              'काम ढूँढना, किसी दोस्त से बात करने जैसा।',
              'કામ શોધવું, કોઈ મિત્ર સાથે વાત કરવા જેવું.',
              'Finding work should feel like talking to a friend.',
            )}
          </p>
        )}

        <div className="welcome__foot">
          <LangSwitch className="welcome__lang" />
          {returning ? (
            <>
              <Btn block hi={t('आगे बढ़ें', 'આગળ વધો', 'Carry on')} en="Carry on" onClick={carryOn} />
              <Btn
                block
                kind="quiet"
                hi={t('नए सिरे से शुरू करें', 'નવેસરથી શરૂ કરો', 'Start again')}
                en="Start again"
                onClick={() => {
                  dispatch({ type: 'reset' })
                  // Starting again brings the guide back (iteration 13), in time for her greeting.
                  setAway(false)
                  start()
                }}
              />
            </>
          ) : (
            <Btn block hi={t('शुरू करें', 'શરૂ કરો', 'Start')} en="Start" onClick={start} />
          )}
          <p className="fineprint">
            <span lang={lang}>
              {t(
                'आपकी जानकारी सिर्फ़ काम ढूँढने में लगेगी, और इसे कभी भी मिटाया जा सकता है। साथी एक अनौपचारिक कॉन्सेप्ट है, Lokal से जुड़ा नहीं है। सभी नौकरियाँ नमूना हैं।',
                'તમારી માહિતી ફક્ત કામ શોધવામાં વપરાશે, અને તેને ક્યારેય પણ ભૂંસી શકાય છે. સાથી એક બિનસત્તાવાર કોન્સેપ્ટ છે, Lokal સાથે જોડાયેલું નથી. બધી નોકરીઓ નમૂનારૂપ છે.',
                'Your details are used only to find you work, and can be deleted any time. Saathi is an unofficial concept, not affiliated with Lokal. All jobs are sample data.',
              )}
            </span>
          </p>
        </div>
      </div>
    </main>
  )
}
