import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Allo: the full variable font, so the roundness axis (ROND) can be set in tokens.css.
import 'allo-font/allo.css';
// Baloo 2 for Devanagari (and as Allo's fallback), weights 400–800.
import '@fontsource/baloo-2/400.css';
import '@fontsource/baloo-2/500.css';
import '@fontsource/baloo-2/600.css';
import '@fontsource/baloo-2/700.css';
import '@fontsource/baloo-2/800.css';

import './styles/tokens.css';
import './styles/base.css';
import './styles/slides.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
