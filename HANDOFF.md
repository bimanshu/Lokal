# Handoff: Saathi presentation deck

Read this file first. It has everything another session needs to pick up the work: what the deck is, where the code is, how it was built, every decision made so far, what's unfinished, and the original brief (Appendix A).

Last updated: Sat 28 Nov 2026. The interview is **Tue 1 Dec**.

---

## 1. Where things stand

**Status:** the deck is built, restyled once, verified and pushed. Nothing is broken or half-done. Before the interview it still needs the real art, screens and voice clips, plus the owner's review of the copy and choices marked ⚠️ below.

| | |
|---|---|
| Repo | `github.com/bimanshu/Lokal` |
| Branch | `claude/laughing-brahmagupta-a5m2jy` (the only branch; no pull request) |
| Commits | `b835500` Build the Saathi presentation deck → `f6f8c36` Restyle the deck: two-tone type, hairline rows, dark cover and close |
| Stack | Vite 8, React 19, TypeScript 7, Node 22 |
| Run | `npm install`, then `npm run dev` |
| Check words | `npm run check` |
| Typecheck and build | `npm run build` |

Two rounds of work so far:

1. **v1 (commit `b835500`):** built all 14 slides from the brief in Appendix A, in the brief's style (cream cards, rounded chips, soft shadows).
2. **v2 (commit `f6f8c36`):** the owner shared four reference images and asked to "use all the better skills by Jakub" (the `better-typography`, `better-layout` and `better-writing` skills) and rebuild the look. Section 4 describes the result. This is the current state.

---

## 2. The project in one page

- **What:** a 14-slide story deck for a product design interview at **Lokal**, presented in 6–8 minutes. It pitches an **unofficial concept, "Saathi"** (companion), a voice-first job app for Bharat.
- **Who presents:** Bimanshu Vatsa, product and interaction designer, about 1.5 years in, mostly B2B tools at a cybersecurity company. Grew up in Bihar, lives in Vadodara. Interviewing for a 6-month contract Product Designer role that owns Lokal's new Jobs Recruiter app from 0 to 1.
- **The concept:**
  - Illustrated guides, **Lakshmi** (a Sakhi) and **Gopal** (a Mitra), talk people with low literacy through finding work. People pick their own guide; it's never assigned by gender.
  - Seekers swipe up and down through job reels, say **"Haan"** by voice or with a big tap, and apply with a 15-second voice intro instead of a form.
  - Every "Haan" becomes a ready-to-call lead in the recruiter app.
  - Employers record their own job reel or have AI make one fronted by an avatar they pick.
  - Interview reminders go by WhatsApp, voice call or SMS.
- **Story:** three acts. Act 1, the world (cover, why, who, proof). Act 2, the problem I picked (what I'm solving, what I'm still guessing, what they need). Act 3, the answer (approach, the climax where Lakshmi meets Sunita, flow, app screens, metrics, close).
- **Hard rules that still apply:**
  - Never say "illiterate"; say "low literacy" or "prefers voice".
  - Never invent numbers or real quotes.
  - Never use Lokal's logo or suggest Lokal endorses the concept.
  - Mark it as a concept: "Unofficial concept · not affiliated with Lokal".
  - Hindi in Devanagari with an English line under it.
  - Every number gets a source line.
  - Placeholders, not fake art: never draw or generate the characters or app screens.
  - No browser text-to-speech.
  - No gradients, and no shadows heavier than a soft 8 px blur.
  - Calm motion that respects reduced-motion settings.

---

## 3. How to use the deck

| Key | Does |
|---|---|
| `→` `Space` `PageDown` `↓` | Next build step, then the next slide |
| `←` `Shift+Space` `PageUp` `↑` | Previous step, then the previous slide at its last step |
| `N` | Speaker notes panel: act, step count, a clock that starts when the panel opens, next slide |
| `G` | Grid of all slides grouped by act (arrows and `Enter` to jump, `G` or `Esc` to close) |
| `F` | Fullscreen |
| `Home` / `End` | First / last slide |
| Click or tap | Left third of the slide goes back; anywhere else goes forward |

- **URLs:** `#/4` is slide 4, and `#/9/3` is slide 9 at build step 3. The deck updates the address with `replaceState`, so build steps don't fill the browser history.
- **Cursor:** hides after 2.5 s without mouse movement.
- **PDF:** in Chrome, Print → Save as PDF. The page size is set to 1920×1080 in CSS. You get one page per slide with every build step shown, and slide 9 shows the whole conversation next to the job card.
- ⚠️ **Screen sharing:** the notes panel (`N`) is drawn over the slide in the same window, so if you share that window, the audience sees your notes. There is no separate presenter window yet (see section 9).

---

## 4. Current design system (v2)

### The references it follows

The owner shared four images. Described here because the next session won't have them:

1. **cnvrt labs website hero:**
   - soft pink, misty landscape photo behind everything
   - a large light sans headline with one italic serif word ("unfair")
   - small uppercase monospace pill tags ("MARKETING WEBSITES", "LANDING PAGES")
   - a brand mark top-left, wordmark top-centre, and "INTRO" with a row of tick marks top-right as a progress indicator
   - a translucent card at the bottom-right with hairline dividers
2. **Widelab "Brand guidelines" cover:**
   - near-black background, huge grotesk type: "Brand" in white with "guidelines" in grey under it
   - the logo top-right
   - at the bottom-right, hairline rows of label and value (Founded 2017, Type Design-Driven, Services UI/UX, Branding, Marketing)
3. **Widelab intro page:**
   - light grey background, one huge paragraph mostly in light grey, with a few key phrases in black ("brandook", "values we represent")
   - a footer hairline with "03  Brand guidelines  Brandbook introduction" on the left and a tiny logo on the right
4. **Widelab animation page:**
   - a two-tone headline ("When it comes to **animation**, we use appropriate **easing**…")
   - small "ease-in" and "ease-out" labels with their cubic-bezier values
   - wireframe grids on the right

### What was taken from them

- **Two-tone text.** In `src/slides.ts`, wrap the words that carry the point in `*asterisks*`, as in `'In Bharat, your next job depends on *who you know.*'`. `src/components/Rich.tsx` renders them as `.em` in full ink, and CSS `:has(.em)` turns the rest of that block grey. `Rich` also wraps any Devanagari run in `lang="hi"` automatically.
- **Dark cover and close** (`theme: 'dark'` in `slides.ts`):
  - huge display title with a grey second line ("Saathi" / "काम का साथी", "धन्यवाद" / "Thank you")
  - hairline label-and-value rows at the bottom-right
  - a small marigold speech-bubble mark top-right on the cover
- **Layout:** headline pinned to the top of each slide and content pinned to the bottom, with air between. Lists and tables sit on 1.5 px hairlines.
- **Footer** (every slide except the cover):
  - a hairline
  - `04  The world  Proof` (page, act, slide title)
  - "Unofficial concept · not affiliated with Lokal" on the right
  - 14 tick marks, one per slide, with the current one tall and dark (from cnvrt labs)
- **Labels and pills:** small uppercase labels, plus soft uppercase pills such as "SPEAKS FIRST" and "NOT NOW: …" (from cnvrt labs). Copy stays in natural case and CSS adds the caps.

### What was not taken, and why

- **The photo or gradient background:** brief Rule 9 rules out gradients.
- **The italic serif accent word:** it would be a third font, and the brief fixes the fonts as Allo and Baloo 2. Two-tone does that job instead.
- **A different typeface:** Allo stays, as the brief asks. After the restyle, the owner asked for Allo to look "more Inter-like", so its roundness is now `"ROND" 0`, its sharp cut, instead of the brief's 80. Baloo 2 (the Hindi font) is rounded by design and was left as is.

### Tokens (`src/styles/tokens.css`)

- **Colour (placeholders; the owner plans to swap them after studying Lokal's style):**
  - `--bg #FFF7EC` cream, `--ink #2A211B`, `--muted #7B6B5D`
  - `--accent #F0A030` marigold, `--leaf #3E8E5A` for verified and supported
  - `--lakshmi #E8735A`, `--gopal #4A7FC1`
  - Every other colour is mixed from these with `color-mix`.
- **Per-slide theme variables:**
  - set on `.slide`: `--page`, `--fg`, `--fg-soft` (the grey half of two-tone), `--fg-muted`, `--rule`, `--surface`, `--wash`
  - `.slide[data-theme='dark']` swaps them
- **Type scale:**

  | Token | Size | Used for |
  |---|---|---|
  | `--text-display` | 248 px | cover and close only (⚠️ see section 6) |
  | `--text-stat` | 168 px | big numbers |
  | `--text-h1` | 112 px | headlines |
  | `--text-h2` | 88 px | the slide 4 kicker |
  | `--text-lead` | 48 px | supporting lines |
  | `--text-body` | 38 px | quotes and rows |
  | `--text-small` | 32 px | chips, lists, captions |
  | `--text-label` | 24 px | labels, footer, captions |
  | `--text-source` | 18 px | source lines only |

- **Page grid:** `--margin-x 72px`, `--margin-top 64px`, `--gutter 32px`. Most layouts split into two halves, so the right half always starts at the same x.
- **Shape:** cards 28 px radius, phone frames 44 px (scaled down for small frames), hairline `--hair 1.5px` (1 px once scaled to a 1280 px screen).
- **Fonts:**
  - **Allo:** imported as `allo-font/allo.css`, the full variable font. TypeScript 7 rejects the bare `allo-font` import. Axes are `opsz`, `wght` and `ROND`, confirmed in the font file. Set with `font-variation-settings: var(--rond)` on `body`, where `--rond` is `'ROND' 0` (sharp, Inter-like; the owner's choice over the brief's 80).
  - **Baloo 2:** `@fontsource/baloo-2`, weights 400–800. `:lang(hi)` switches the family order to Baloo 2 first so whole Hindi runs shape in Baloo 2.
- **Motion:**
  - `--ease cubic-bezier(0.22, 1, 0.36, 1)`, `--dur 360ms`
  - Elements rise 16 px and fade in, staggered 70 ms (`.rise`); build steps fade and rise (`.build`).
  - Under `prefers-reduced-motion`, everything is opacity only.
  - The only big motion is slide 9's reveal.
- **Text fixes:** `src/lib/typo.ts` curls quotes and apostrophes and adds non-breaking spaces ("2 km", "3 in 4"), so `slides.ts` can be typed with straight quotes.
- **Skill-driven details:**
  - `text-wrap: balance` on headlines and `pretty` on body text
  - `font-variant-numeric: tabular-nums` on numbers
  - logical properties (`inset-inline`, `padding-inline`) in the new CSS
  - font smoothing on the root
  - sentence case throughout

---

## 5. Slide by slide (current)

Headlines are shown with their `*emphasis*` markers.

| # | Slide | Layout and content | Build steps |
|---|---|---|---|
| 1 | Cover (dark) | "Saathi" / "काम का साथी" (grey) / "A companion for finding work"; lead "Finding work should feel like *talking to a friend.*"; rows Concept: Voice-first jobs for Bharat, By: Bimanshu Vatsa, Status: Unofficial concept · not affiliated with Lokal. No footer. | none |
| 2 | Why | "In Bharat, your next job depends on *who you know.*" at the top; "If you can't read the job post and don't know the right person, *work is luck.*" at the bottom | none |
| 3 | Who | "Meet *Sunita* and *Ramesh.*"; two personas with a tall illustration plus a name and three hairline rows of tags | none |
| 4 | Proof | 2×2 stats (3 in 4, 63%, 8 in 10, 1 in 2), each with a caption and an 18 px source line; kicker "The phone is there. *The friend isn't.*" | 0: first stat; 1–3: next stats; 4: kicker |
| 5 | What I'm solving | Hairline table rows: number, icon, problem (grey), marigold arrow, answer; pill "*Not now:* payments, skilling, bulk hiring." | none |
| 6 | What I'm still guessing | Two columns: Supported (leaf chips with checks) and To test (marigold outline chips) | none |
| 7 | What they need | "User stories" label; four story cards with avatar, name label and two-tone quote | none |
| 8 | The approach | Left: "Voice first. / Text second. / *A friend, always.*" and pills SPEAKS FIRST · PICTURES, NOT FORMS · ₹ IN DIGITS. Right: Lakshmi and Gopal illustrations, each with a play button that appears only if the clip exists | none |
| 9 | Climax: Lakshmi meets Sunita | Sunita at about 45% width on the left, a chat column in the middle, a phone on the right with Lakshmi's face, waveform and mic. Each step adds a bubble (Hindi 48 px, English 24 px). The last step clears the chat and the phone steps forward as the Meena Tailors job reel. | 0: empty scene; 1–9: bubbles; 10: job card |
| 10 | The flow | "Every "Haan" becomes a *warm lead.*"; employer lane (Make a reel → Ready-to-call lead → Book a slot) over the seeker lane (seven steps, with the Haan node in marigold showing हाँ / Yes) | 0: lanes; 1: marigold arrow from Haan up to the lead, which highlights |
| 11 | App: seeker side | "Built to be *heard,* not read." on the left; grid of 10 phone frames `s01`–`s10` with numbered captions | 0: all; 1: frames 5 and 7 scale up and the others dim |
| 12 | App: employer side | "The recruiter app gets *people who've already said yes.*"; three frames: `s11`, an avatar picker grid, `s13` | none |
| 13 | How we'll know | Three columns (Seekers, Employers, Guardrails) of hairline metric rows; pill "*First test:* 5 people, 3 screens, 5 minutes." | none |
| 14 | Thank you (dark) | "धन्यवाद" / "Thank you" (grey); Lakshmi and Gopal top-right with a one-time gentle wave; rows Name, Site, Email | none |

---

## 6. Every decision and deviation (for the owner to review)

### ⚠️ Departures from the brief's rules

| What | Brief said | Now | How to revert |
|---|---|---|---|
| Cover and close title size | Headlines 72–120 px (Rule 3) | 248 px, to match the references | `--text-display: 120px` in `tokens.css` |
| Hindi display titles (cover, close) | Hindi about 1.1× the English | 0.8× on those two titles only, because Baloo 2 looks bigger and heavier than Allo at that size. Everywhere else Hindi is 1.1×. | `.display:lang(hi)` in `slides.css` |
| Slide 9 English lines | 22 px | 24 px, to meet Rule 3's 24 px minimum | `.bubble__en` |
| Avatar names inside the slide 12 phone | 24 px minimum | 22 px, so "Electrician" fits; treated as screenshot text | `.avatars__name` |
| Footer | not specified | 24 px, the Rule 3 minimum | `.foot` |
| Headline weight | 700–800 | 700, the lower end, which suits two-tone | `.headline` |
| Allo roundness | `"ROND" 80` (rounded) | `"ROND" 0` (sharp, Inter-like), at the owner's request | `--rond` in `tokens.css` |

### ⚠️ Copy that came from Claude, not the brief

- Slide 3 headline "Meet Sunita and Ramesh." (the brief gave no headline).
- Slide 4 uses the brief's kicker as the headline, shown last.
- Slide 7 "User stories" label, so the quotes don't read as real.
- Cover rows: "Concept: Voice-first jobs for Bharat", "By", "Status". The brief's small line "A voice-first jobs concept for Bharat · Bimanshu Vatsa · Unofficial concept for Lokal" became these rows, and "Unofficial concept for Lokal" became the exact Rule 6 line in the Status row.
- Close rows: labels Name, Site, Email.
- Speaker notes for slides 5, 10, 11, 12, 13 and 14, plus "The job card at the end is sample data, not a real listing." on slide 9. They use only facts from the brief. Notes for 1, 2, 3, 4, 6, 7 and 8 are the brief's own.
- Captions under `s01`–`s10` (guesses at the screens): Meet your guide · Who's using the phone? · What work you know · How far you can go · Job reels · Is it safe? · Say "Haan" · Voice intro · Interview booked · Interview reminder.
- Slide 9 job reel extras:
  - a picture area at the top with Lakshmi presenting the job
  - a "1 of 3" counter
  - a swipe-up chevron
  - the source line "Sample data · not a real listing"
  - pin and clock icons
- Slide 9 mic label "बोलिए / Speak".
- Slide 10 Haan node shows हाँ with "Yes" under it.
- The tagline gloss is "A companion for finding work" (capitalised).

### Other choices

- **Word limits (Rule 1):**
  - `npm run check` counts headlines (≤ 12 words) and the supporting line (≤ 20 words). All slides pass.
  - Cards, chips, stat captions, diagram labels and dialogue are reported separately but not held to 20, because the brief's own copy for those runs past 20 on most slides.
  - Heaviest: slide 7 at 52 words across four cards, and slide 9 at 53 words of dialogue.
  - **No brief copy was cut.**
- **Slide 12:** the middle frame shows an avatar grid built from `lakshmi.png`, `gopal.png`, `barber.png`, `electrician.png` and `plumber.png` instead of `s12.png`. To use the screenshot, delete `avatarGrid` from that screen in `slides.ts`.
- **`s14.png`:** listed in the brief's assets but used nowhere.
- **Audio naming:** Lakshmi's five lines on slide 9 use `lakshmi-01.mp3` to `lakshmi-05.mp3` in speaking order, not numbered by the table's row numbers (1, 2, 4, 6, 8). Change the `audio` paths in `slides.ts` if needed.
- **Proof slide:** step 0 shows the first stat (not a blank grid), so arriving on the slide shows something.
- **Back navigation:** going back onto a slide lands on its last build step.
- **Sources:** each stat's source sits under that stat (bottom-left of its cell) instead of one combined line at the slide's bottom-left.

---

## 7. Assets the owner still has to supply

Drop the files into `public/`. Anything missing shows a soft placeholder with its filename. Play buttons and voice clips hide or skip themselves if a file is missing.

- **`public/illustrations/`** (flat sticker-style PNGs with thick dark outlines): `lakshmi.png`, `gopal.png`, `sunita.png`, `ramesh.png`, `sunita-with-phone.png`, `owner.png`, `barber.png`, `electrician.png`, `plumber.png`
- **`public/screens/`:** `s01.png`–`s10.png` (seeker), `s11.png` and `s13.png` (employer). Frames use a 9:19.5 aspect ratio with `object-fit: cover`.
- **`public/audio/`** (made in ElevenLabs): `lakshmi-hello.mp3` and `gopal-hello.mp3` (slide 8), and `lakshmi-01.mp3`–`lakshmi-05.mp3` (slide 9)

How detection works:
- **Images:** `<img onError>` swaps in the placeholder, with results cached per path.
- **Audio:** a `HEAD` request that also checks for an `audio/*` content type, because the Vite dev server answers missing files with `index.html` and a 200.
- **Without clips:** on slide 9 the waveform still animates for roughly the time the line takes to say. Browser text-to-speech is never used.

---

## 8. Code map

```
src/slides.ts            ALL copy and notes (edit this). Emphasis with *asterisks*.
src/types.ts             Shape of each slide kind (cover, statement, personas, proof, solving,
                         assumptions, needs, approach, climax, flow, screens, metrics, close)
src/App.tsx              Stage scaling, keys, hash, notes panel, grid view, print deck, idle cursor
src/SlideView.tsx        Picks the layout per kind; footer with ticks; data-theme and data-mode
src/layouts/shared.ts    Mode type ('live' | 'static') and maxStep() per slide kind
src/layouts/Act1.tsx     Cover, Statement, Personas, Proof
src/layouts/Act2.tsx     Solving, Assumptions, Needs
src/layouts/Act3.tsx     Approach, Flow, Screens (11 and 12), Metrics, Close
src/layouts/Climax.tsx   Slide 9: live chat (scrolls to keep the newest bubbles, fades old ones),
                         voice playback hook, job reel, and the static two-column transcript
                         version for print and the grid
src/components/          Asset (image or placeholder), Rich (two-tone and auto lang="hi"),
                         Bits (Bi, Build, Eyebrow, Rows, Source, pad, rise), PhoneFrame,
                         PlayButton, Waveform, Icons (hand-drawn line icons and the Saathi mark)
src/lib/assets.ts        assetUrl(), image status cache, audio existence check
src/lib/typo.ts          smart quotes, non-breaking spaces, keepHyphens(), plain()
src/styles/tokens.css    colours, type scale, grid, motion, light and dark theme variables
src/styles/base.css      stage, notes, grid view, print stylesheet
src/styles/slides.css    all slide layouts, climax, reduced motion
scripts/check-words.ts   npm run check (runs on Node's built-in TypeScript support)
```

How the pieces work:
- **Stage:** a 1920×1080 `.stage`, scaled with `transform` to fit the window. Layouts use fixed stage pixels, so text wraps the same at every window size.
- **Build steps:** `maxStep(slide)` gives each slide's last step. Elements wrapped in `<Build step at>` show from that step onward.
- **Static mode:** used by print and the grid. It renders every slide at its last step and turns off all animation (`.slide[data-mode='static']`).
- **Print:** a hidden `.print-deck` always renders all 14 slides. `@media print` shows only that, with `@page { size: 1920px 1080px }`.

---

## 9. Open items and ideas (none started)

1. **Add the real illustrations, screens and audio,** then re-check every slide, especially 3, 8, 9 and 14, where the art is large.
2. **Swap the colour tokens** for Lokal's palette once the owner has studied it (only the seven at the top of `tokens.css`).
3. **Review the ⚠️ items in section 6,** above all the 248 px display titles, the copy Claude wrote, and the screen captions.
4. **Hindi font:** Allo is now sharp, but Baloo 2 is still rounded. If the Hindi should match, try a non-rounded Devanagari font with Latin support (for example Mukta, Hind or Noto Sans Devanagari). The brief named Baloo 2, so this is the owner's call.
5. **Presenter view:** a separate window (for example, `P` opens `?presenter`, synced with `BroadcastChannel`) with notes, the next slide and a timer, so notes never show while screen sharing.
6. **Rehearse against the 6–8 minute runtime.** The notes panel's clock starts when it opens.
7. **Use or drop `s14.png`.**
8. **Small things:**
   - In the grid view, up and down arrows move by 4, ignoring the act rows.
   - Slides 6 and 13 leave a lot of air in the middle (deliberate, Widelab-style).
   - The visual-check scripts below aren't in the repo.

---

## 10. How it was verified (repeat after any change)

- `npm run build` (typecheck plus Vite build) and `npm run check` pass.
- **Fit check (Playwright, headless Chromium):**
  - Visit every slide at every build step, at 1920×1080 and 1280×720, after `document.fonts.ready`.
  - Flag any visible element outside the stage, any element whose content overflows its box, and anything overlapping the footer.
  - Bubbles inside slide 9's chat are checked against the chat window instead.
  - Result: no issues.
- **Print check:** `page.pdf({ preferCSSPageSize: true, printBackground: true })` gives **14 pages of 1440×810 pt** (1920×1080 px). Every element stays inside its `.print-page`.
- **Interaction check:**
  - The arrows, Space, `N`, `G` and `Enter` move through slides and steps and update the hash correctly.
  - `End` and further `→` presses stop at slide 14.
  - No console errors.
- **Audio and asset check:**
  - Done with a temporary test PNG and generated tones, then deleted.
  - The real image replaced its placeholder.
  - The play button appeared only for the clip that existed.
  - After clicking it, arrow keys still navigated. A real bug was fixed here: the button had swallowed key presses.
  - On slide 9 the waveform ran while the clip played and stopped when it ended.
- **Reduced motion:** with `reducedMotion: 'reduce'`, slide 9's phone doesn't move.
- **Hindi:** checked visually in screenshots. Conjuncts render correctly in Baloo 2 (नमस्ते, क्या, नौकरियाँ, धन्यवाद).

In a Claude Code cloud container, Playwright and Chromium come pre-installed (`require('playwright')`). Don't reinstall them.

---

## 11. Working with this owner

- Follows rules strictly and wants to hear about **every** cut, rewrite or departure, listed so they can check it.
- Cares about visual craft. Liked Widelab and cnvrt labs: editorial grotesk type, two-tone text, hairlines, lots of air.
- Asked for the `better-typography`, `better-layout` and `better-writing` skills (by Jakub). Load them if the new account has them.
- Copy voice: warm, respectful, rooted in Bharat, plain and short, sentence case. Honest that the research shows access, not adoption.
- Commit to the working branch and push. Don't open a pull request unless asked.

---

## 12. Prompt to paste into the new account

> I'm continuing a project from another account. Read `HANDOFF.md` in the repo first: it has the full context, the decisions made so far, the open items, and the original brief in Appendix A. The code is a Vite + React + TypeScript presentation deck. All copy is in `src/slides.ts`, and the design tokens are in `src/styles/tokens.css`. Run `npm install`, then `npm run dev`. Check your changes with `npm run build` and `npm run check`, and check that every slide still fits at 1920×1080 and 1280×720. Tell me about any text you cut or any brief rule you break. My next task is: …

---

## Appendix A: the original brief (verbatim)

Some of it has been superseded; see section 6. Where this file and the brief disagree, this file describes the current state, and the owner decides.

````markdown
# Build brief: "Saathi" presentation deck

Paste this whole file into Claude Code (or save it as `BRIEF.md` in an empty folder and say "build the deck in BRIEF.md").

## What this is

A 14-slide story deck for a product design interview at Lokal (Tue 1 Dec). It presents an unofficial concept: a voice-first job app for Bharat, where illustrated guides (Lakshmi and Gopal) help people with low literacy find work, and every "Haan" becomes a warm lead for an employer in Lokal's recruiter app.

Runtime when presented: 6–8 minutes.

## Background (read before building)

You start with no context, so here is everything the deck stands on. Use it to make good judgment calls, not as slide text.

- **Who's presenting:** Bimanshu Vatsa, a product and interaction designer with about 1.5 years of experience, mostly B2B tools at a cybersecurity company. He grew up in Bihar and lives in Vadodara. He's interviewing for a 6-month contract Product Designer role at Lokal, owning their new Jobs Recruiter app from 0 to 1.
- **Lokal:** a startup building focused local-language apps for Tier-2/3+ India; its pitch is "local-language internet + AI". Its jobs products are:
  - **Lokal Jobs:** for job seekers and employers. 50 lakh+ downloads; Telugu, Tamil, Kannada, Marathi and English.
  - **Sahi Jobs:** only verified recruiters can post.
  - **A paid web hiring product for employers** (hire.getlokalapp.com): post a job in about 3 minutes, verification, AI screening, chat with candidates.
  - Lokal's own recruiter job posts target 10 interview lineups for every 1 joining a day, so most effort is lost between "interested" and "joined".
- **What the JD values:** user-first thinking for people with low digital literacy, end-to-end flows rather than isolated screens, visual craft, regional languages, two-sided marketplaces, and motion (they list Claude and After Effects as tools).
- **The concept, Saathi ("companion"):** voice-first, reel-style job discovery for job seekers in villages and small towns.
  - Illustrated guides, Lakshmi and Gopal, talk people through it. Each person picks their own guide.
  - Seekers swipe up and down through job reels, say "Haan" by voice or with a big tap, and apply with a 15-second voice intro instead of a form.
  - Every "Haan" becomes a ready-to-call lead in the recruiter app.
  - Employers either record their own job reel, or let AI make one fronted by an avatar they pick (named Sakhis and Mitras, plus barber, electrician and plumber characters).
  - Interview reminders go by WhatsApp, voice call or SMS, because not everyone has WhatsApp.
- **Personas (proto-personas, not validated yet):**
  - **Sunita:** 30s, knows silai (tailoring), uses her husband's phone, wants work near home.
  - **Ramesh:** early 20s, ready to move to a city, finds work through friends.
- **Field note:** Bimanshu's barber in Vadodara moved from another state and got his job through a friend of a friend. Bimanshu saw the same pattern growing up in Bihar.
- **Research behind the proof slide** (all checked against original sources):

  | Finding | Source |
  |---|---|
  | Outside farming, about 3 in 4 workers do blue- or grey-collar work (~154M vs ~51M white-collar) | Redseer estimate, 2022 |
  | 62.7% of 1,824 interstate migrant workers found work through friends or relatives | South India Interstate Migration Survey, 2026 |
  | 70% of blue-collar jobs in Mumbai were found through referral (about 44% for white-collar) | Munshi & Rosenzweig, 2006 |
  | 82.1% of rural households have a smartphone | NSO telecom survey, Jan–Mar 2025 |
  | 51.6% of rural women aged 15+ don't own a mobile phone | NSO telecom survey, Jan–Mar 2025 |
  | 588M Indians watch short video; rural users slightly outnumber urban | IAMAI–Kantar, 2025 |

- **Assumptions:**
  - **Supported:** jobs travel through friends; phones are shared.
  - **Still to test:** voice beats reading; people trust an illustrated guide; up-down swipe needs no teaching; employers will make a job reel; not everyone has WhatsApp.
- **Tone:** warm, respectful, rooted in Bharat. Say "low literacy" or "prefers voice", never "illiterate". Be honest that this shows access, not adoption.
- **Never:** invent new numbers or real quotes, use Lokal's logo, or suggest Lokal endorses this concept.

## Rules (follow strictly)

1. **One idea per slide.** A headline of at most 12 words, plus at most 20 words of supporting text. No paragraphs, ever.
2. **Explanations go in speaker notes, not on slides.** Each slide has notes (toggle with `N`). If something needs explaining, it belongs in the notes.
3. **Big type, lots of air.** Headlines at 72–120 px on a 1920×1080 stage. Nothing smaller than 24 px except source lines.
4. **Every number gets a source line:** 18 px, muted, bottom-left.
5. **Hindi in Devanagari, with a small English line under it.** Set `lang="hi"` on Hindi text so conjuncts shape correctly.
6. **Mark it as a concept.** The cover and footer say "Unofficial concept · not affiliated with Lokal". Don't use Lokal's logo.
7. **Placeholders, not fake art.** Don't draw or generate the characters or app screens. Render a soft rounded placeholder showing the expected filename until the real file exists in `/public`.
8. **Calm motion.** Fades and gentle rises of 200–400 ms, easing out. The only "big" motion is the climax slide. Respect `prefers-reduced-motion`.
9. **Warm, not corporate.** No stock icons of briefcases, no gradients, no shadows heavier than a soft 8 px blur.

## Tech

- Vite + React + TypeScript. A 1920×1080 stage scaled to fit any window.
- Keys: `←` `→` and `Space` to navigate, with build steps inside a slide; `N` for speaker notes; `F` for fullscreen; `G` for a slide grid. Each slide has its own URL hash.
- **All copy lives in one file, `src/slides.ts`,** so I can edit text without touching components.
- A print stylesheet so "Save as PDF" gives one slide per page, with every build step shown.
- Assets:
  - `/public/illustrations/`: `lakshmi.png`, `gopal.png`, `sunita.png`, `ramesh.png`, `sunita-with-phone.png`, `owner.png`, plus worker and employer avatars `barber.png`, `electrician.png`, `plumber.png` (more may follow). All are flat sticker-style PNGs with thick dark outlines.
  - `/public/screens/`: `s01.png` … `s14.png`
  - `/public/audio/`: voice clips made in ElevenLabs — `lakshmi-01.mp3` … for the climax lines, plus `lakshmi-hello.mp3` and `gopal-hello.mp3`
- If an audio file is missing, the play button hides. Don't use browser text-to-speech.
- On slide 12 ("Pick the face of your video"), show the avatar grid using `lakshmi.png`, `gopal.png`, `barber.png`, `electrician.png` and `plumber.png`.

## Type and colour

- **Fonts: Allo for English, Baloo 2 for Hindi.**
  - Allo (by Josh Puckett, free, OFL) is a variable font with weight and roundness axes. Install it with `npm i allo-font`, or use the files from allo.joshpuckett.me. Set roundness high: `font-variation-settings: "ROND" 80`. Check the axis tag in the font files; if it isn't `ROND`, use whatever tag they define.
  - Allo covers Latin only, so Hindi falls back to **Baloo 2** (Ek Type, rounded, Devanagari + Latin). Install it with `@fontsource/baloo-2`, weights 400–800.
  - Stack: `font-family: "Allo", "Baloo 2", sans-serif;`. The browser picks Baloo 2 for Devanagari automatically. Set Hindi blocks a little larger (about 1.1×), because Devanagari looks smaller at the same size.
  - Headlines 700–800, body 500.
- **Colour tokens are placeholders.** I'll swap them after studying Lokal's style, so keep them as CSS variables in one place:
  - `--bg: #FFF7EC` (warm cream)
  - `--ink: #2A211B`
  - `--muted: #7B6B5D`
  - `--accent: #F0A030` (marigold)
  - `--leaf: #3E8E5A` (for "verified" and "supported")
  - `--lakshmi: #E8735A`
  - `--gopal: #4A7FC1`
- Corner radius 28 px on cards and 44 px on phone frames.

## The story: three acts, 14 slides

Act 1 is quiet and human. Act 2 is honest. Act 3 builds to the reveal on slide 9, then shows the product and how it would be measured.

### Act 1: The world

**1. Cover**
- Saathi
- काम का साथी (a companion for finding work)
- Finding work should feel like talking to a friend.
- Small: A voice-first jobs concept for Bharat · Bimanshu Vatsa · Unofficial concept for Lokal
- Notes: "I spent the weekend on one question: what if finding work was as easy as talking to a friend?"

**2. Why**
- In Bharat, your next job depends on who you know.
- If you can't read the job post and don't know the right person, work is luck.
- Notes: "My barber in Vadodara left his home state with one phone number. A friend of a friend found him his job. I grew up in Bihar, and that's how almost everyone I know found work."

**3. Who**
- Two cards with illustrations (`sunita.png`, `ramesh.png`) and three short tags each:
  - **Sunita:** Knows silai · Shares her husband's phone · Wants work near home
  - **Ramesh:** Early 20s · Ready to move to the city · Finds work through friends
- Notes: "These are proto-personas: built from one conversation, my own experience and research. I'm still testing them."

**4. Proof**
Four big numbers in a 2×2 grid, revealed one per build step:
- **3 in 4** non-farm workers do blue- or grey-collar work. *Source: Redseer estimate, 2022*
- **63%** of migrant workers found their job through friends or relatives. *Source: South India Interstate Migration Survey, 2026*
- **8 in 10** rural households have a smartphone. *Source: NSO telecom survey, 2025*
- **1 in 2** rural women don't own a phone. *Source: NSO telecom survey, 2025*

Kicker, appearing last: **The phone is there. The friend isn't.**

Notes: "This shows access, not adoption. Whether people will use it is what I still need to test."

### Act 2: The problem I picked

**5. What I'm solving**
Three rows, each with an icon, the problem, and an arrow to the answer:
- Can't read the job → Lakshmi says it out loud.
- Can't trust the job → Verified employers, real photos, share with family.
- No friend in the city → Lakshmi and Gopal are that friend.

Small: Not now: payments, skilling, bulk hiring.

**6. What I'm still guessing**
Two columns of rounded chips:
- **Supported** (leaf colour): Jobs travel through friends · Phones are shared
- **To test** (accent outline): Voice beats reading · People trust an illustrated guide · Up-down swipe needs no teaching · Employers will make a job reel · Not everyone has WhatsApp

Notes: "Each 'to test' has a test I'd run in week one."

**7. What they need**
Four quote-style cards with small avatars:
- Sunita: "I want to hear jobs in my language, so I don't have to read."
- Sunita: "I want to know it's safe, so my family says yes."
- Ramesh: "I want a city job through someone I trust, so I don't pay a middleman."
- Shop owner: "I want people who've already said yes, so I stop chasing no-shows."

Notes: "These are user stories, not real quotes."

### Act 3: The answer

**8. The approach**
- Voice first. Text second. A friend, always.
- Lakshmi (a Sakhi) and Gopal (a Mitra) as large illustrations, each with a ▶ play-voice button.
- Three small chips: Speaks first · Pictures, not forms · ₹ in digits

Notes: "People choose their guide; it's never assigned by gender. Both are clearly illustrated, so nobody mistakes them for a real person."

**9. Climax: Lakshmi meets Sunita**
This is the reveal, so give it the most care.
- **Layout:** full-bleed cream scene. On the left, `sunita-with-phone.png` takes about 45% of the width. On the right, a large phone frame shows Lakshmi's face at the top with an animated voice waveform while she "speaks".
- **Animation:** each `→` press adds the next speech bubble. Lakshmi's bubbles come from the phone; Sunita's come from her side.
- **Text:** Hindi in large type (48 px), English underneath (22 px, muted).
- **Audio:** if `lakshmi-0X.mp3` exists, play it when the bubble appears.

| # | Speaker | Hindi | English |
|---|---|---|---|
| 1 | Lakshmi | नमस्ते! मैं लक्ष्मी हूँ। | Namaste! I'm Lakshmi. |
| 2 | Lakshmi | मैं आपकी अगली नौकरी ढूँढने में आपकी मदद करने वाली हूँ। क्या मैं आपका नाम जान सकती हूँ? | I'm here to help you find your next job. May I know your name? |
| 3 | Sunita | मेरा नाम सुनीता है। | My name is Sunita. |
| 4 | Lakshmi | सुनीता जी, आप कौन-सा काम जानती हैं? | Sunita ji, what work do you know? |
| 5 | Sunita | सिलाई का काम। | Tailoring. |
| 6 | Lakshmi | बहुत बढ़िया! आप घर से कितनी दूर तक जा सकती हैं? | Lovely! How far from home can you go? |
| 7 | Sunita | पाँच किलोमीटर तक। | Up to five kilometres. |
| 8 | Lakshmi | मुझे आपके घर के पास सिलाई की तीन नौकरियाँ मिली हैं। देखें? | I found three tailoring jobs near your home. Shall we look? |
| 9 | Sunita | हाँ! | Yes! |

- **Final build step:** the bubbles fade out and the phone screen turns into the first job reel card: **Meena Tailors** · ₹9,000 a month · 2 km away · 10 am–5 pm, with ✓ Verified and Women-run badges, plus big **हाँ** and **नहीं** buttons. Mark it as sample data in the notes.
- Notes: "Everything Sunita did here, she did by speaking. She never had to read."

**10. The flow**
Two lanes, like a swimlane:
- **Seeker:** Meet your guide → Who's using the phone? → About you → Job reels → "Haan" → Voice intro → Interview reminder (WhatsApp, call or SMS)
- **Employer (recruiter app):** Make a reel (yourself or with an AI avatar) → Ready-to-call lead → Book a slot

An arrow from "Haan" goes up to "Ready-to-call lead".

Headline: Every "Haan" becomes a warm lead.

**11. The app: seeker side**
A grid of phone frames for `s01`–`s10`, each with a short caption under it. On a build step, frames 5 and 7 (the reels and the decision screen) scale up slightly.

Headline: Built to be heard, not read.

**12. The app: employer side**
Three phone frames for `s11`–`s13`: Make your job reel · Pick the face of your video · Ready-to-call lead.

Headline: The recruiter app gets people who've already said yes.

**13. How we'll know**
Three columns:
- **Seekers:** finish meeting their guide · "Haan" rate · voice intros sent
- **Employers:** leads called within 24 hours · interview show-up · joinings per posting
- **Guardrails:** fake or unsafe job reports · drop-off on the first screen

Small: First test: 5 people, 3 screens, 5 minutes.

**14. Close**
- धन्यवाद (large), with "Thank you" under it
- Bimanshu Vatsa · bimanshu.com · bimanshuvatsa@gmail.com
- Lakshmi and Gopal illustrations, small, waving.

## Done means

- `npm run dev` works, and every slide fits at both 1280×720 and 1920×1080 with nothing clipped.
- No slide breaks the word limits in Rule 1.
- Hindi renders correctly in Baloo 2, with no broken conjuncts.
- The PDF export works, with one page per slide and all build steps visible.
- Every missing asset shows a tidy placeholder with its filename.
- When you finish, list any slide where you had to cut text to fit, so I can check it.
````
