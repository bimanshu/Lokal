import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { AppContext, type App as AppApi } from './lib/app'
import { setListenLang } from './lib/listen'
import { useStore, type Screen } from './lib/store'
import { hush, setAway } from './lib/voice'
import { scrollToTop } from './components/Device'
import { CongratsScreen, ContactScreen, DoneScreen, PhoneScreen, ProofScreen } from './screens/Apply'
import { GenderScreen, PickGuideScreen } from './screens/Intro'
import { CardScreen, ShelfScreen } from './screens/Jobs'
import { Menu } from './screens/Menu'
import { AgeScreen, NameScreen, PlacesScreen, SkillsScreen, Under18Screen } from './screens/Profile'
import { Welcome } from './screens/Welcome'
import { PinScreen } from './screens/SignIn'

const SCREENS: Record<Screen, () => React.ReactElement | null> = {
  welcome: Welcome,
  gender: GenderScreen,
  pickGuide: PickGuideScreen,
  name: NameScreen,
  age: AgeScreen,
  under18: Under18Screen,
  skills: SkillsScreen,
  places: PlacesScreen,
  jobs: ShelfScreen,
  job: CardScreen,
  phone: PhoneScreen,
  pin: PinScreen,
  proof: ProofScreen,
  congrats: CongratsScreen,
  contact: ContactScreen,
  done: DoneScreen,
}

export function App() {
  const [state, dispatch] = useStore()
  const [menu, setMenu] = useState(false)
  // Our own history, so Android's back button walks back through the screens.
  const stack = useRef<Screen[]>([state.screen])

  const go = useCallback(
    (screen: Screen) => {
      stack.current.push(screen)
      history.pushState({ depth: stack.current.length }, '')
      dispatch({ type: 'go', screen })
      scrollToTop()
    },
    [dispatch],
  )

  const back = useCallback(() => history.back(), [])

  const backTo = useCallback(
    (screen: Screen) => {
      const at = stack.current.lastIndexOf(screen)
      const steps = stack.current.length - 1 - at
      if (at < 0) go(screen)
      else if (steps > 0) history.go(-steps)
    },
    [go],
  )

  useEffect(() => {
    history.replaceState({ depth: 1 }, '')
    const onPop = (e: PopStateEvent) => {
      // A jump of several steps (backTo) arrives as one event, so trust its depth.
      const depth = (e.state as { depth?: number } | null)?.depth ?? stack.current.length - 1
      stack.current = stack.current.slice(0, Math.max(1, depth))
      hush()
      setMenu(false)
      dispatch({ type: 'go', screen: stack.current[stack.current.length - 1] })
      scrollToTop()
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [dispatch])

  useEffect(() => {
    if (state.screen === 'welcome') stack.current = ['welcome']
  }, [state.screen])

  // The guide off (iteration 13). A layout effect, so it's set before any
  // screen's opening lines would play.
  const off = state.seeker.guideOff
  useLayoutEffect(() => setAway(off), [off])

  // The mic listens in, and the page declares, the person's language.
  const lang = state.seeker.lang
  useEffect(() => {
    setListenLang(lang)
    document.documentElement.lang = lang
  }, [lang])

  const api = useMemo<AppApi>(
    () => ({ state, dispatch, go, back, backTo, openMenu: () => setMenu(true) }),
    [state, dispatch, go, back, backTo],
  )

  const Current = SCREENS[state.screen]

  return (
    <AppContext.Provider value={api}>
      <div className="app" data-guide={state.seeker.guide}>
        <Current key={state.screen} />
        <Menu open={menu} onClose={() => setMenu(false)} />
      </div>
    </AppContext.Provider>
  )
}
