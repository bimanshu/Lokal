import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AppContext, type App as AppApi } from './lib/app'
import { useStore, type Screen } from './lib/store'
import { hush } from './lib/voice'
import { CongratsScreen, ContactScreen, DoneScreen, PhoneScreen, ProofScreen } from './screens/Apply'
import { GenderScreen, PickGuideScreen } from './screens/Intro'
import { JobsScreen } from './screens/Jobs'
import { Menu } from './screens/Menu'
import { AgeScreen, NameScreen, PlacesScreen, SkillsScreen, Under18Screen } from './screens/Profile'
import { Welcome } from './screens/Welcome'

const SCREENS: Record<Screen, () => React.ReactElement | null> = {
  welcome: Welcome,
  gender: GenderScreen,
  pickGuide: PickGuideScreen,
  name: NameScreen,
  age: AgeScreen,
  under18: Under18Screen,
  skills: SkillsScreen,
  places: PlacesScreen,
  jobs: JobsScreen,
  phone: PhoneScreen,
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
      window.scrollTo(0, 0)
    },
    [dispatch],
  )

  const back = useCallback(() => history.back(), [])

  useEffect(() => {
    history.replaceState({ depth: 1 }, '')
    const onPop = () => {
      if (stack.current.length > 1) stack.current.pop()
      hush()
      setMenu(false)
      dispatch({ type: 'go', screen: stack.current[stack.current.length - 1] })
      window.scrollTo(0, 0)
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [dispatch])

  useEffect(() => {
    if (state.screen === 'welcome') stack.current = ['welcome']
  }, [state.screen])

  const api = useMemo<AppApi>(
    () => ({ state, dispatch, go, back, openMenu: () => setMenu(true) }),
    [state, dispatch, go, back],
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
