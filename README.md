# Saathi deck

A 17-slide story deck for **Saathi**, a voice-first jobs concept for blue- and grey-collar job seekers in Bharat. It's an unofficial concept and isn't affiliated with Lokal.

For the app itself, see [`APP_HANDOFF.md`](APP_HANDOFF.md).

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

Every slide has its own URL: `#/4` is slide 4, and `#/10/3` is slide 10 at build step 3.

## Edit the words

All copy and speaker notes live in **`src/slides.ts`**. Type straight quotes; they're curled on screen.

To highlight the words that carry the point, wrap them in asterisks, as in `"The phone is there. *The friend isn't.*"`. Hindi in Devanagari is tagged as Hindi automatically, wherever it appears.

To make a slide dark, give it `theme: 'dark'` (slides 2, 5, 6 and 14 have it).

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

- `public/illustrations/`: `lakshmi.png` and `gopal.png` (added), `sunita.png`, `ramesh.png`, `sunita-with-phone.png`, `owner.png`, `barber.png`, `electrician.png`, `plumber.png`
- `public/screens/`: `s01.jpg` to `s10.jpg` are real screens from the built app (seeker side, Hindi, each with an Android status bar). The employer side, `s11.png` and `s13.png`, is still a placeholder; `s12` is replaced by the avatar grid.
- `public/iterations/`: the before and after screens on slide 13, from `case-study/iterations/`
- `public/audio/`: `lakshmi-hello.mp3`, `gopal-hello.mp3`, and `lakshmi-01.mp3` to `lakshmi-05.mp3` for Lakshmi's five lines on slide 10, in order

To change any filename, edit its path in `src/slides.ts`.

## Save as PDF

Open the deck in Chrome, press `Ctrl+P` (or `Cmd+P`) and choose **Save as PDF**. The page size is already set to 1920×1080. You get one page per slide with every build step shown; slide 10 shows the whole conversation next to the job card. Slides 5 and 6 are the same slide, with the answers blurred and then in focus, so both versions are in the PDF.

## Where things are

- `src/slides.ts`: all copy and notes
- `src/types.ts`: the shape of each slide
- `src/layouts/`: one component per slide layout (`Climax.tsx` is slide 10)
- `src/components/`: phone frame, placeholders, play button, waveform, icons
- `src/styles/`: tokens, app chrome and print, slide layouts
