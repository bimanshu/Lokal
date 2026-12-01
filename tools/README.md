# Tools used on 30 Nov 2026

Scripts used to build and check iterations 08–11, the recordings and the deck. They run with Node and Playwright, driving the Brave browser headless, so nothing extra is installed. They aren't part of the app or the deck.

**Before running one:** edit the paths at the top. They point to the Playwright copy in the npx cache (`~/.npm/_npx/…/node_modules/playwright`), `/Applications/Brave Browser.app` and the session's scratch folder.

| Script | What it does |
|---|---|
| `shots.cjs` | Screenshots of all 17 app screens at 375×812, 2x, for the case study. It needs the app's dev server on port 5190. `node shots.cjs <outDir> [hi\|gu\|en] [prefix]`. Optional settings: `FULL=1` for whole-page shots, `VH=782` for a shorter viewport. |
| `deckscreens.cjs` | The deck's slide 12 images: app screenshots taken with `VH=782`, each under an Android status bar, saved to `public/screens/s01–s10.jpg`. |
| `deck.cjs` | The slide-ready before/after images in `case-study/deck-images/`, plus the user-flow PNG. |
| `frame.cjs` | Screenshots of the app inside the desktop phone frame, at 1440×900 and 1280×700. |
| `split.cjs` | Splits a recorded ElevenLabs batch into one MP3 per line without ffmpeg. It finds the pauses with Web Audio, matches lines to their expected length where pauses are ambiguous, and cuts at MP3 frame boundaries. It never overwrites a file. `node split.cjs` reports; `--write` writes. |
| `mictest.cjs` | Drives the app with a fake speech recogniser: unmarked results, Latin spellings, blocked speech, a refused mic. |
| `illustrations/render.cjs` | Renders `illustrations/sunita.svg` and `ramesh.svg` (Sunita and Ramesh, drawn on 1 Dec in the guides' style) to transparent 2x PNGs in `public/illustrations/`. Edit the SVG, then `node tools/illustrations/render.cjs`. |
| `audiotrace.cjs` | Walks the whole flow and logs every recording each screen plays, and any that fail. `node audiotrace.cjs <url> [hi\|en]`. |
