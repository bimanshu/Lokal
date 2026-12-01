// Turning the guide off and back on (iteration 13), for people comfortable
// with apps who find a guide reading every line slow. Off, she stops speaking
// and leaves the screen, and each question shows as a plain heading. She waits
// as her face in the top bar; one tap brings her back on the same screen,
// reading its line. Voice input stays either way: voice first, never voice only.

import { say } from '../data/script'
import { useApp } from './app'
import { goodbye, replay, setAway } from './voice'

export function useGuideOff() {
  const { state, dispatch } = useApp()
  const { guide, lang, guideOff } = state.seeker
  return {
    off: guideOff,
    /** She says where she's going, once, then stays quiet. */
    leave() {
      if (guideOff) return
      setAway(true)
      dispatch({ type: 'seeker', patch: { guideOff: true } })
      void goodbye(say('guide_off', guide, lang))
    },
    /** She's back, and says the current screen's line again. */
    comeBack() {
      if (!guideOff) return
      setAway(false)
      dispatch({ type: 'seeker', patch: { guideOff: false } })
      replay()
    },
  }
}
