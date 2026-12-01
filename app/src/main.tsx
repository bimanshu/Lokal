import '@fontsource/hind/400.css'
import '@fontsource/hind/500.css'
import '@fontsource/hind/600.css'
// Bold for buttons, picked labels and headings (iteration 08: a chunkier look).
import '@fontsource/hind/700.css'
// Gujarati (iteration 05): the same type family's Gujarati cut, Gujarati glyphs only.
import '@fontsource/hind-vadodara/gujarati-400.css'
import '@fontsource/hind-vadodara/gujarati-500.css'
import '@fontsource/hind-vadodara/gujarati-600.css'
import '@fontsource/hind-vadodara/gujarati-700.css'
import './styles/app.css'
import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { Device } from './components/Device'

// Agentation: click any element to leave design feedback for the coding agent.
// Development only: the import is dropped from production builds.
const Agentation = import.meta.env.DEV
  ? lazy(() => import('agentation').then((m) => ({ default: m.Agentation })))
  : null

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Device>
      <App />
    </Device>
    {Agentation && (
      <Suspense fallback={null}>
        <Agentation />
      </Suspense>
    )}
  </StrictMode>,
)

// The service worker is retired (public/sw.js): its offline cache made Safari
// hang or stay silent after an update. Remove any that's still installed.
if ('serviceWorker' in navigator) {
  navigator.serviceWorker
    .getRegistrations()
    .then((all) => all.forEach((r) => void r.unregister()))
    .catch(() => undefined)
}
