import { Btn } from '../components/Bits'
import { GuideArt } from '../components/Stage'
import { say } from '../data/script'
import { useApp } from '../lib/app'
import { speak } from '../lib/voice'

export function Welcome() {
  const { state, go, dispatch } = useApp()
  const returning = state.resume && state.seeker.name

  function start() {
    // Speaking inside the tap unlocks audio for the rest of the visit.
    void speak([say('hello_l', 'lakshmi'), say('hello_g', 'gopal'), say('gender_ask', 'lakshmi')])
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
        <h1 className="wordmark" id="wordmark" lang="hi">
          साथी
        </h1>
        <p className="wordmark__sub" lang="hi">
          काम का साथी
        </p>
        <p className="wordmark__en">Saathi · A companion for finding work</p>
        <div className="welcome__duo">
          <GuideArt id="lakshmi" />
          <GuideArt id="gopal" />
        </div>
      </section>

      <div className="welcome__body">
        {returning ? (
          <p className="promise" lang="hi">
            फिर से नमस्ते, {state.seeker.name} जी!
            <span className="promise__en" lang="en">
              Welcome back, {state.seeker.name} ji!
            </span>
          </p>
        ) : (
          <p className="promise" lang="hi">
            काम ढूँढना, किसी दोस्त से बात करने जैसा।
            <span className="promise__en" lang="en">
              Finding work should feel like talking to a friend.
            </span>
          </p>
        )}

        <div className="welcome__foot">
          {returning ? (
            <>
              <Btn block hi="आगे बढ़ें" en="Carry on" onClick={carryOn} />
              <Btn
                block
                kind="quiet"
                hi="नए सिरे से शुरू करें"
                en="Start again"
                onClick={() => {
                  dispatch({ type: 'reset' })
                  start()
                }}
              />
            </>
          ) : (
            <Btn block hi="शुरू करें" en="Start" onClick={start} />
          )}
          <p className="fineprint">
            <span className="hi" lang="hi">
              आपकी जानकारी सिर्फ़ काम ढूँढने में लगेगी। इसे कभी भी मिटाया जा सकता है।
            </span>
            Your details are used only to find you work, and can be deleted any time. Saathi is an unofficial concept,
            not affiliated with Lokal. All jobs are sample data.
          </p>
        </div>
      </div>
    </main>
  )
}
