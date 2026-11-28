# Saathi deck

A 16-slide story deck for **Saathi**, a voice-first jobs concept for blue- and grey-collar job seekers in Bharat. It's an unofficial concept and isn't affiliated with Lokal.

Built with Vite, React and TypeScript on a 1920×1080 stage that scales to fit any window. The look follows Lokal's brand language from lokalapps.com: Author type, black on light-grey rounded panels over near-black, and the yellow, orange, magenta and purple spectrum. It uses no Lokal logo.

**Fonts:** Author (by Indian Type Foundry) loads from Fontshare, so the deck needs an internet connection to show it. Its licence doesn't allow committing the font files. Hindi uses Hind, installed with npm.

Picking this up in a new session? Read [`HANDOFF.md`](HANDOFF.md) first. It has the full context, every decision so far, the open items and the original brief.

## Run it

```bash
npm install
```

```bash
npm run dev
```

## Keys

| Key | Does |
|---|---|
| `→` `Space` `PageDown` | Next build step, then the next slide |
| `←` `Shift+Space` `PageUp` | Previous step, then the previous slide (at its last step) |
| `N` | Speaker notes |
| `G` | Grid of all slides (arrows and `Enter` to jump) |
| `F` | Fullscreen |
| `Home` / `End` | First / last slide |
| Click or tap | Left third of the slide goes back; anywhere else goes forward |

Every slide has its own URL: `#/4` is slide 4, and `#/11/3` is slide 11 at build step 3.

## Edit the words

All copy and speaker notes live in **`src/slides.ts`**. Type straight quotes; they're curled on screen.

To highlight the words that carry the point, wrap them in asterisks, as in `'In Bharat, your next job depends on *who you know.*'`. Hindi in Devanagari is tagged as Hindi automatically, wherever it appears.

To make a slide dark, give it `theme: 'dark'` (slides 2, 7 and 15 have it).

The charts on slides 3–5 are data in `slides.ts` (`kind: 'chart'`): each bar has a value, a printed label and an optional note, and context bars are marked `muted`. Keep every chart's source line.

To check Rule 1 (headline ≤ 12 words, supporting text ≤ 20) after editing, run:

```bash
npm run check
```

## Swap the colours and sizes

Lokal's colours, the brand spectrum and the two gradients are at the top of **`src/styles/tokens.css`**. Every other colour is mixed from them, and dark slides (`theme: 'dark'` in `slides.ts`) swap the page and ink colours.

In headlines, the `*asterisk*` words take Lokal's gradient. In supporting lines and quotes they stay black while the rest turns grey.

The type scale and page grid are in the same file. `--text-display` sets the size of the cover and closing titles.

## Add the art and audio

Drop files into `public/`. Anything missing shows a soft placeholder with its filename, and a play button hides if its clip is missing.

- `public/illustrations/`: `lakshmi.png`, `gopal.png`, `sunita.png`, `ramesh.png`, `sunita-with-phone.png`, `owner.png`, `barber.png`, `electrician.png`, `plumber.png`
- `public/screens/`: `s01.png` to `s13.png` (seeker side `s01`–`s10`, employer side `s11` and `s13`; `s12` is replaced by the avatar grid)
- `public/audio/`: `lakshmi-hello.mp3`, `gopal-hello.mp3`, and `lakshmi-01.mp3` to `lakshmi-05.mp3` for Lakshmi's five lines on slide 11, in order

To change any filename, edit its path in `src/slides.ts`.

## Save as PDF

Open the deck in Chrome, press `Ctrl+P` (or `Cmd+P`) and choose **Save as PDF**. The page size is already set to 1920×1080. You get one page per slide with every build step shown; slide 11 shows the whole conversation next to the job card.

## Where things are

- `src/slides.ts`: all copy and notes
- `src/types.ts`: the shape of each slide
- `src/layouts/`: one component per slide layout (`Climax.tsx` is slide 11, `Charts.tsx` draws slides 3–5)
- `src/components/`: phone frame, placeholders, play button, waveform, icons
- `src/styles/`: tokens, app chrome and print, slide layouts
