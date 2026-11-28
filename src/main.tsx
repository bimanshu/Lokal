import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Author (Latin) loads from Fontshare in index.html; its licence allows that
// but not copying the font files into a repo.
// Hind for Devanagari, from the same foundry, weights 300–700.
import '@fontsource/hind/300.css';
import '@fontsource/hind/400.css';
import '@fontsource/hind/500.css';
import '@fontsource/hind/600.css';
import '@fontsource/hind/700.css';

import './styles/tokens.css';
import './styles/base.css';
import './styles/slides.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
