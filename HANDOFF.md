# Handoff: Saathi presentation deck

Read this file first. It has everything another session needs to pick up the work: what the deck is, where the code is, how it was built, every decision made so far, what's unfinished, and the original brief (Appendix A).

Last updated: Sat 28 Nov 2026. The interview is **Tue 1 Dec**.

---

## 1. Where things stand

**Status:**
- The deck is built, styled in Lokal's brand language, verified and pushed. Nothing is broken or half-done.
- Before the interview it still needs the real art, screens and voice clips, plus the owner's review of the choices marked ⚠️ below.

| | |
|---|---|
| Repo | `github.com/bimanshu/Lokal` |
| Branch | `claude/laughing-brahmagupta-a5m2jy` (the only branch; no pull request) |
| Stack | Vite 8, React 19, TypeScript 7, Node 22 |
| Run | `npm install`, then `npm run dev` (needs internet for the Author font) |
| Check words | `npm run check` |
| Typecheck and build | `npm run build` |

Four rounds of work so far (see `git log`):

1. **v1, "Build the Saathi presentation deck":** all 14 slides from the brief in Appendix A, in the brief's style: cream cards, rounded chips, the Allo and Baloo 2 fonts.
2. **v2, "Restyle the deck: two-tone type…":** the owner shared four reference images (Widelab brand guidelines, cnvrt labs) and asked to use the `better-typography`, `better-layout` and `better-writing` skills ("the better skills by Jakub"). The result was two-tone headlines, hairline rows and a footer with tick progress.
3. **"Tap to navigate…" and "Use Allo's sharp cut…":** tap navigation, safe behaviour inside embedded previews, and Allo switched from rounded to sharp.
4. **v3, "Match the deck to Lokal's brand language":** the owner asked for the deck "to match lokalapps.com's brand language completely". Section 4 describes it. Allo and Baloo 2 are gone; the type is now Author plus Hind.
5. **v4, the current state, "Tell the why as a story with charts":** the owner shared their concept doc (a 13-page PDF) and asked for three things: a clearer "why" story for the interviewers, saying outright that Saathi targets blue- and grey-collar jobs, and the doc's charts.
   - Slides 2–5 now tell that story: a three-beat "why", then three chart slides.
   - The old four-number proof slide is gone; its numbers live in the charts.
   - "Not everyone has WhatsApp" was removed from the assumptions slide.
   - The deck is now 16 slides.

---

## 2. The project in one page

- **What:** a 16-slide story deck for a product design interview at **Lokal**, presented in 6–8 minutes. It pitches an **unofficial concept, "Saathi"** (companion), a voice-first job app for Bharat.
- **Who presents:** Bimanshu Vatsa, product and interaction designer, about 1.5 years in, mostly B2B tools at a cybersecurity company. Grew up in Bihar, lives in Vadodara. Interviewing for a 6-month contract Product Designer role that owns Lokal's new Jobs Recruiter app from 0 to 1.
- **The concept:**
  - Illustrated guides, **Lakshmi** (a Sakhi) and **Gopal** (a Mitra), talk people with low literacy through finding work. People pick their own guide; it's never assigned by gender.
  - Seekers swipe up and down through job reels, say **"Haan"** by voice or with a big tap, and apply with a 15-second voice intro instead of a form.
  - Every "Haan" becomes a ready-to-call lead in the recruiter app.
  - Employers record their own job reel or have AI make one fronted by an avatar they pick.
  - Interview reminders go by WhatsApp, voice call or SMS.
- **Story:** three acts.
  - Act 1, the world: cover, why, who, proof.
  - Act 2, the problem I picked: what I'm solving, what I'm still guessing, what they need.
  - Act 3, the answer: approach, the climax where Lakshmi meets Sunita, flow, app screens, metrics, close.
- **Hard rules that still apply:**
  - Never say "illiterate"; say "low literacy" or "prefers voice".
  - Never invent numbers or real quotes.
  - **Never use Lokal's logo or logomark** (the "lokal" wordmark, the four-petal "K", the diamond), and never suggest Lokal endorses the concept.
  - Mark it as a concept: "Unofficial concept · not affiliated with Lokal" appears on every slide.
  - Hindi in Devanagari with an English line under it.
  - Every number gets a source line.
  - Placeholders, not fake art: never draw or generate the characters or app screens.
  - No browser text-to-speech.
  - Calm motion that respects reduced-motion settings.
  - The brief's "no gradients" rule now has one exception: Lokal's gradient key words (see section 6).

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

- **URLs:** `#/4` is slide 4, and `#/11/3` is slide 11 at build step 3. The deck updates the address with `replaceState`, so build steps don't fill the browser history.
- **Cursor:** hides after 2.5 s without mouse movement.
- **PDF:** in Chrome, Print → Save as PDF. The page size is set to 1920×1080 in CSS. You get one page per slide with every build step shown, and slide 11 shows the whole conversation next to the job card.
- ⚠️ **Internet:** Author loads from Fontshare. Offline, English text falls back to Hind and then Arial. Present with a connection, or open the deck once beforehand so the browser caches the font.
- ⚠️ **Screen sharing:** the notes panel (`N`) is drawn over the slide in the same window, so if you share that window, the audience sees your notes. There is no separate presenter window yet (see section 9).

---

## 4. Current design system (v3: Lokal's brand language)

### Where it comes from

Studied from lokalapps.com: the home, `/brands` and `/about-us` pages, rendered in a browser with computed styles extracted.

- **Typeface:** **Author** by Indian Type Foundry (Fontshare) everywhere.
  - Headlines in medium (500) with slight negative tracking, about -0.02em.
  - Body in regular (400).
  - Big numbers in light (300), as in their "60 M+ users across all platforms".
- **Surfaces:**
  - Light-grey `#F4F4F4` panels with 40 px rounded corners, stacked over a near-black `#242424` page, so the dark shows as a frame around each panel.
  - Some sections are fully dark `#242424` with white text.
- **Text colour:** pure black on light, white on dark. Secondary text is `#646464`; hairlines are `#C9C9C9`.
- **Brand spectrum:** yellow `#FDB100`, orange `#FD5C05`, magenta `#CB005B`, purple `#6500AA`.
  - Used as a four-segment bar under their hero.
  - As stepped colour blocks in the "Build with us" section.
  - As flat product tiles (the Lokal app tile is yellow).
- **Gradient key words:** one or two words of a headline in a gradient.
  - On light: `linear-gradient(90deg, #FD5C05, #CB005B 50%, #6500AA)`.
  - On dark: `linear-gradient(90deg, #FDB100, #FD5C05 20%, #DD03F5)`.
- **Small parts:**
  - uppercase labels ("BRANDS", "HONOURS AND ACHIEVEMENTS") with normal tracking
  - black pill buttons and 1 px outline pills with uppercase text
  - hairline list rows
  - hairline grid lines with quarter-circle arcs crossing into a four-point star
  - a long paragraph that fades from black to grey
- **Photography:** real Indian users with phones, cropped into petal and arch shapes. Not used here: the deck has illustrations, not photos.

### How the deck uses it

- **Frame:** light slides are rounded `#F4F4F4` panels inset 12 px inside the `#242424` frame. Dark slides run edge to edge.
  - Dark: 2 (Why), 7 (What I'm solving), 15 (How we'll know).
  - Light: everything else, including the cover and close.
- **Two-tone text**, controlled with `*asterisks*` in `src/slides.ts`:
  - In **headlines and display titles**, the marked words take Lokal's gradient and the rest stays solid ink.
  - In **supporting lines and quotes**, the marked words stay ink and the rest turns grey, like their fading paragraph.
  - In **pills and lists**, the marked words stay ink and the rest is muted.
  - `src/components/Rich.tsx` renders the marks and wraps any Devanagari run in `lang="hi"`.
- **Cover**, a lokalapps.com-style hero:
  - outline pill "UNOFFICIAL CONCEPT · NOT AFFILIATED WITH LOKAL" top-left
  - hairline grid lines with the four-point arc star
  - "काम का साथी" with "A companion for finding work" over a big "Saathi" low-left
  - the two-tone line and byline in the middle
  - a yellow product tile on the right with the white Saathi speech-bubble mark and "Saathi"
  - the four-colour spectrum bar along the bottom
- **Close:**
  - "धन्यवाद" over a gradient "Thank you"
  - contact rows bottom-left
  - Lokal's stepped colour blocks bottom-right, with Lakshmi and Gopal standing on the magenta and purple steps
  - the disclaimer as an outline pill top-right
  - no footer
- **Colour tiles:** guides and personas stand on brand-colour tiles, like Lokal's product tiles.
  - Lakshmi on orange, Gopal on purple: flat tiles on slide 10.
  - Sunita on yellow, Ramesh on orange: arch-topped tiles on slide 6.
- **Big numbers** (the 63% on slide 4) are Author Light, at 180 px.
- **Pills:** solid black with white text by default, or 1.5 px outline (`.pill--outline`). Uppercase with normal tracking.
- **Chips (slide 8):** Supported chips are solid black with a yellow check; To test chips are black outlines.
- **Accents:**
  - Yellow `#FDB100` is the action colour: the Haan button and node, the mic, the selected avatar ring and the lead highlight.
  - Orange draws the Haan → lead arrow, since yellow is too faint as a thin line.
  - Green stays only for the "Verified" badge inside the app mock-up.
- **Footer** (every slide except the cover and close):
  - a hairline
  - `04  The world  Proof` (page, act, slide title)
  - the disclaimer on the right
  - one tick mark per slide, with the current one tall
- **Numbers:** Author defaults to old-style figures, so `body` sets `font-variant-numeric: lining-nums`; changing numbers also get `tabular-nums`.

### Tokens (`src/styles/tokens.css`)

- **Neutrals:** `--bg #F4F4F4`, `--ink #000`, `--night #242424`, `--muted #646464`, `--line #C9C9C9`, `--card #FFF`
- **Spectrum:** `--yellow`, `--orange`, `--magenta`, `--purple`, `--violet #DD03F5` (end of the dark gradient)
- **Gradients:** `--gradient` (light) and `--gradient-dark`. Each slide sets `--key` to the right one.
- **Roles:** `--accent` (yellow), `--leaf #13914A` (verified), `--lakshmi` (orange), `--gopal` (purple)
- **Per-slide theme variables:**
  - set on `.slide`: `--page`, `--fg`, `--fg-soft`, `--fg-muted`, `--rule`, `--surface`, `--wash`, `--key`
  - `.slide[data-theme='dark']` swaps them
- **Shape:** `--radius-panel 40px`, `--panel-inset 12px`, `--radius-card 24px`, `--radius-phone 44px`, hairline `--hair 1.5px`
- **Weights:** `--weight-head 500`, `--weight-stat 300`
- **Type scale:**

  | Token | Size | Used for |
  |---|---|---|
  | `--text-display` | 248 px | cover and close only (⚠️ see section 6) |
  | `--text-stat` | 180 px | big numbers |
  | `--text-h1` | 112 px | headlines |
  | `--text-h2` | 88 px | secondary headlines (unused since v4) |
  | `--text-lead` | 44 px | supporting lines |
  | `--text-body` | 38 px | quotes and rows |
  | `--text-small` | 32 px | chips, lists, captions |
  | `--text-label` | 24 px | labels, footer, pills, captions |
  | `--text-source` | 18 px | source lines only |

- **Page grid:** `--margin-x 72px`, `--margin-top 64px`, `--gutter 32px`. Most layouts split into two halves.

### Fonts and their licences

- **Author** (Latin) loads from the Fontshare API through a `<link>` in `index.html`, weights 300–700.
  - Its ITF Free Font License allows commercial use, self-hosting for your own sites, and embedding in PDFs.
  - It does **not** allow putting the font files in a repository or other public place, or embedding them so they can be extracted.
  - So: don't commit Author's files, and don't inline them into a shareable HTML file. Keep the Fontshare link.
- **Hind** (Devanagari, also by ITF, OFL licence) is installed from `@fontsource/hind`, weights 300–700. It's paired with Author because Author has no Devanagari.
- **Font order:**
  - `--font: 'Author', 'Hind', Arial, sans-serif`
  - `--font-hi: 'Hind', 'Author', …`, which `:lang(hi)` puts first so whole Hindi runs shape in Hind
- **Removed:** Allo and Baloo 2, the brief's choices. Both packages are uninstalled.

### Kept from v2

- Hairline rows, headline at the top with content at the bottom, the footer with tick progress.
- `text-wrap: balance` on headlines and `pretty` on body text.
- Logical properties in the CSS, sentence case throughout, curly quotes and non-breaking spaces from `src/lib/typo.ts`.

### Motion

- `--ease cubic-bezier(0.22, 1, 0.36, 1)`, `--dur 360ms`.
- Elements rise 16 px and fade in, staggered 70 ms.
- Build steps fade and rise.
- Reduced motion means opacity only.
- The only big motion is slide 9's reveal.

---

## 5. Slide by slide (current)

Headlines are shown with their `*emphasis*` markers.

| # | Slide | Layout and content | Build steps |
|---|---|---|---|
| 1 | Cover (light hero) | Disclaimer pill; "काम का साथी" / "A companion for finding work" / "Saathi"; "Finding work should feel like *talking to a friend.*"; byline "A voice-first jobs concept for blue- and grey-collar Bharat · Bimanshu Vatsa"; yellow Saathi tile; spectrum bar. No footer. | none |
| 2 | Why (dark) | "In Bharat, your next job depends on *who you know.*"; the story in three numbered beats (01 The work · 02 How it's found · 03 The gap), each proved on slides 3–5; "If you can't read the job post and don't know the right person, *work is luck.*" | none |
| 3 | 01 · The work (chart) | "Outside farming, 3 in 4 workers are *blue- or grey-collar.*"; "Security guards, electricians, house helps, drivers, tailors. *Saathi is built for them.*"; two bar charts: kind of work (Redseer 2022) and industry share (PLFS 2022–23) | none |
| 4 | 02 · How it's found (chart) | "These jobs travel through *friends, not job boards.*"; "*Lakshmi and Gopal are that friend* for people who don't have one."; big 63% (South India migrant survey) beside a bar chart of referral share, blue- vs white-collar (Mumbai) | none |
| 5 | 03 · The gap (chart) | "The phone is there. *The friend isn't.*"; "So Saathi is voice-first, made for reels and for the shared family phone."; columns of rural smartphone households 2018 → 2024 (ASER) beside women vs men phone ownership (NSO) | none |
| 6 | Who | "Meet two of them: *Sunita* and *Ramesh.*"; each on an arch-topped colour tile with tags, including the work they want (tailoring near home; driver, helper or warehouse work) | none |
| 7 | What I'm solving (dark) | Hairline table rows: number, icon, problem (grey), yellow arrow, answer; outline pill "*Not now:* payments, skilling, bulk hiring." | none |
| 8 | What I'm still guessing | Supported (solid black chips, yellow checks) and To test (outline chips). "Not everyone has WhatsApp" was removed at the owner's request. | none |
| 9 | What they need | "User stories" label; four story cards with avatar, name label and two-tone quote | none |
| 10 | The approach | Left: "Voice first. / Text second. / *A friend, always.*" and outline pills SPEAKS FIRST · PICTURES, NOT FORMS · ₹ IN DIGITS. Right: Lakshmi (orange tile) and Gopal (purple tile), each with a play button that appears only if the clip exists | none |
| 11 | Climax: Lakshmi meets Sunita | Sunita at about 45% width on the left, a chat column in the middle, a phone on the right with Lakshmi's face, waveform and yellow mic. Each step adds a bubble (Hindi 48 px, English 24 px). The last step clears the chat and the phone steps forward as the Meena Tailors job reel. | 0: empty scene; 1–9: bubbles; 10: job card |
| 12 | The flow | "Every "Haan" becomes a *warm lead.*"; employer lane over the seeker lane; the Haan node in yellow showing हाँ / Yes | 0: lanes; 1: orange arrow from Haan up to the lead, which highlights |
| 13 | App: seeker side | "Built to be *heard,* not read."; grid of 10 phone frames `s01`–`s10` with numbered captions | 0: all; 1: frames 5 and 7 scale up and the others dim |
| 14 | App: employer side | "The recruiter app gets *people who've already said yes.*"; three frames: `s11`, an avatar picker grid, `s13` | none |
| 15 | How we'll know (dark) | Three columns (Seekers, Employers, Guardrails in yellow) of hairline metric rows; outline pill "*First test:* 5 people, 3 screens, 5 minutes." | none |
| 16 | Thank you | "धन्यवाद" / gradient "Thank you"; contact rows; stepped colour blocks with Lakshmi and Gopal on them; disclaimer pill. No footer. | none |

### The charts (slides 3–5)

All numbers come from the owner's concept doc ("Concept project: Saathi, voice-first jobs for rural India"), which lists its sources:

- **Slide 3:**
  - Kind of work, share of employed workers, 2022 (Redseer estimate from CMIE and PLFS data, Omidyar Network India): blue- and grey-collar ~154M, 39.0%; white-collar ~51M, 12.9%; agriculture ~190M, 48.1%. Blue/grey vs white-collar outside farming is about 3 to 1, which gives the "3 in 4".
  - Industry, share of all workers, 2022–23 (PLFS, Ministry of Labour press note): agriculture 45.8, construction 13.0, trade/hotels/restaurants 12.1, manufacturing 11.4, other services 11.4, transport/storage 5.4, electricity/water 0.5, mining 0.3.
- **Slide 4:**
  - 62.7% (shown as 63%) of 1,824 interstate migrant workers in South India found work through friends or relatives (South India Interstate Migration Survey, Dec 2025–Mar 2026).
  - Mumbai: 70% of blue-collar jobs vs about 44% of white-collar jobs came through referrals (Munshi & Rosenzweig 2006, cited in Torsvik 2011).
- **Slide 5:**
  - Rural households with a smartphone, 36% (2018) → 74% (2022) → 84% (2024) (ASER 2024); NSO puts it at 82.1% (Jan–Mar 2025).
  - Rural adults (15+) who own a mobile phone: women ~48% (51.6% don't), men 80.7% (NSO, Jan–Mar 2025).

**Design:**
- Emphasis bar charts built in HTML/CSS (`src/layouts/Charts.tsx`), following the dataviz skill.
- The bars that make the point are magenta (`--chart-accent`); context bars are grey (`--chart-muted`).
- Every value is printed at the bar tip, so there is no axis or legend.
- Bars are 24 px thick, 4 px rounded at the data end and square at the baseline.
- Every chart has its own 18 px source line.
- Bars grow in once on arrival; under reduced motion, they don't.
- Chart data lives in `slides.ts` (`kind: 'chart'`).

---

## 6. Every decision and deviation (for the owner to review)

### ⚠️ Departures from the brief's rules

| What | Brief said | Now | How to revert |
|---|---|---|---|
| Fonts | Allo (English), Baloo 2 (Hindi) | Author (Lokal's typeface) and Hind, to match Lokal's brand | `index.html` link, `main.tsx` imports, `--font` / `--font-hi` |
| Gradients | Rule 9: no gradients | Lokal's gradient on headline key words only; no gradient fills anywhere else | `:is(.display, .headline) .em` in `slides.css` |
| Headline weight | 700–800 | 500, Lokal's medium | `--weight-head` |
| Colour tokens | cream, brown ink, marigold placeholders | Lokal's own colours (see section 4) | `tokens.css` |
| Cover and close title size | Headlines 72–120 px (Rule 3) | 248 px | `--text-display: 120px` |
| Hindi display title on the close | Hindi about 1.1× the English | 0.9× on that title only, to match "Thank you" by eye; elsewhere Hindi is 1.1× | `.display:lang(hi)` |
| Slide 11 English lines | 22 px | 24 px, to meet Rule 3's minimum | `.bubble__en` |
| Avatar names inside the slide 14 phone | 24 px minimum | 22 px, so "Electrician" fits; treated as screenshot text | `.avatars__name` |
| Close footer | the footer carries the disclaimer | no footer on the close (the stepped blocks fill the bottom); the disclaimer is a pill top-right instead | `SlideView.tsx`, `Close` in `Act3.tsx` |

### ⚠️ Copy and visuals that came from Claude, not the brief

- **Slides 2–5 (the why story):** the beats, chart headlines, chart titles and the support lines are Claude's, built from the owner's concept doc. "The phone is there. The friend isn't." is the brief's kicker; "Lakshmi and Gopal are that friend for people who don't have one." and "voice-first, for reels, and for the shared family phone" come from the doc's slide lines.
- **Slide 6:** headline "Meet two of them: Sunita and Ramesh." The brief gave no headline. The tags "Wants tailoring work near home" and "Wants driver, helper or warehouse work" come from the doc's persona table.
- **Slide 9:** "User stories" label, so the quotes don't read as real.
- **Cover:**
  - The byline is the brief's small line, minus "Unofficial concept for Lokal", because the disclaimer pill says it exactly.
  - The Saathi product tile and the speech-bubble mark are Claude's.
- **Close:** row labels Name, Site, Email.
- **Speaker notes:**
  - Claude wrote the notes for slides 3–5 (from the doc's facts and slide lines), 7, 12, 13, 14, 15 and 16.
  - Slide 11 adds "The job card at the end is sample data, not a real listing."
  - The notes for 1, 2 and 6 add a line on blue- and grey-collar targeting.
  - Everything else is the brief's own.
- **Captions under `s01`–`s10`** (guesses at the screens): Meet your guide · Who's using the phone? · What work you know · How far you can go · Job reels · Is it safe? · Say "Haan" · Voice intro · Interview booked · Interview reminder.
- **Slide 11 job reel extras:**
  - a picture area with Lakshmi presenting the job
  - a "1 of 3" counter
  - a swipe-up chevron
  - pin and clock icons
  - the source line "Sample data · not a real listing"
  - the mic label "बोलिए / Speak"
- **Slide 12:** the Haan node shows हाँ with "Yes" under it.
- **Tagline gloss:** "A companion for finding work" (capitalised).
- **Tile colours** for each guide and persona.
- **Which slides are dark:** 2, 7 and 15.

### Other choices

- **Word limits (Rule 1):**
  - `npm run check` counts headlines (≤ 12 words) and the supporting line (≤ 20 words). All slides pass.
  - Cards, chips, stat captions, diagram labels and dialogue are reported separately but not held to 20, because the brief's own copy for those runs past 20 on most slides.
  - **No brief copy was cut.**
- **Slide 12:** the middle frame shows an avatar grid instead of `s12.png`. To use the screenshot, delete `avatarGrid` from that screen in `slides.ts`.
- **`s14.png`:** listed in the brief's assets but used nowhere.
- **Audio naming:** Lakshmi's five slide 11 lines use `lakshmi-01.mp3` to `lakshmi-05.mp3` in speaking order.
- **Proof slide:** step 0 shows the first stat.
- **Back navigation:** going back onto a slide lands on its last build step.
- **Sources:** each stat's source sits under that stat.
- **Not borrowed from Lokal:** their logo, wordmark, four-petal "K" mark, diamond motif, photography and product logos.

---

## 7. Assets the owner still has to supply

Drop the files into `public/`. Anything missing shows a soft placeholder with its filename. Play buttons and voice clips hide or skip themselves if a file is missing.

- **`public/illustrations/`** (flat sticker-style PNGs with thick dark outlines): `lakshmi.png`, `gopal.png`, `sunita.png`, `ramesh.png`, `sunita-with-phone.png`, `owner.png`, `barber.png`, `electrician.png`, `plumber.png`
- **`public/screens/`:** `s01.png`–`s10.png` (seeker), `s11.png` and `s13.png` (employer). Frames use a 9:19.5 aspect ratio with `object-fit: cover`.
- **`public/audio/`** (made in ElevenLabs): `lakshmi-hello.mp3` and `gopal-hello.mp3` (slide 8), and `lakshmi-01.mp3`–`lakshmi-05.mp3` (slide 9)

How detection works:
- **Images:** `<img onError>` swaps in the placeholder, with results cached per path.
- **Audio:** a `HEAD` request that also checks for an `audio/*` content type, because the Vite dev server answers missing files with `index.html` and a 200.
- **Without clips:** on slide 11 the waveform still animates for roughly the time the line takes to say. Browser text-to-speech is never used.

---

## 8. Code map

```
src/slides.ts            ALL copy and notes (edit this). Emphasis with *asterisks*.
src/types.ts             Shape of each slide kind (cover, statement, personas, proof, solving,
                         assumptions, needs, approach, climax, flow, screens, metrics, close)
src/App.tsx              Stage scaling, keys, hash, notes panel, grid view, print deck, idle cursor
src/SlideView.tsx        Picks the layout per kind; footer with ticks; data-theme and data-mode
src/layouts/shared.ts    Mode type ('live' | 'static') and maxStep() per slide kind
src/layouts/Act1.tsx     Cover, Statement (with story beats), Personas
src/layouts/Charts.tsx   Slides 3–5: emphasis bar and column charts, hero stat
src/layouts/Act2.tsx     Solving, Assumptions, Needs
src/layouts/Act3.tsx     Approach, Flow, Screens (11 and 12), Metrics, Close
src/layouts/Climax.tsx   Slide 11: live chat (scrolls to keep the newest bubbles, fades old ones),
                         voice playback hook, job reel, and the static two-column transcript
                         version for print and the grid
src/components/          Asset (image or placeholder), Rich (two-tone and auto lang="hi"),
                         Bits (Bi, Build, Eyebrow, Rows, Source, pad, rise), Brand (spectrum
                         bar, stepped blocks, grid arcs, tile colours), PhoneFrame, PlayButton,
                         Waveform, Icons (hand-drawn line icons and the Saathi mark)
src/lib/assets.ts        assetUrl(), image status cache, audio existence check
src/lib/typo.ts          smart quotes, non-breaking spaces, keepHyphens(), plain()
src/styles/tokens.css    Lokal's colours and gradients, type scale, grid, motion, light/dark themes
index.html               loads Author from Fontshare (licence: link it, don't commit the files)
src/styles/base.css      stage, notes, grid view, print stylesheet
src/styles/slides.css    all slide layouts, climax, reduced motion
scripts/check-words.ts   npm run check (runs on Node's built-in TypeScript support)
```

How the pieces work:
- **Stage:** a 1920×1080 `.stage`, scaled with `transform` to fit the window. Layouts use fixed stage pixels, so text wraps the same at every window size.
- **Build steps:** `maxStep(slide)` gives each slide's last step. Elements wrapped in `<Build step at>` show from that step onward.
- **Static mode:** used by print and the grid. It renders every slide at its last step and turns off all animation (`.slide[data-mode='static']`).
- **Print:** a hidden `.print-deck` always renders all 16 slides. `@media print` shows only that, with `@page { size: 1920px 1080px }`.

---

## 9. Open items and ideas (none started)

1. **Add the real illustrations, screens and audio,** then re-check every slide, especially 6, 10, 11 and 16, where the art is large.
2. **Colour tokens are now Lokal's.** Adjust them in `tokens.css` if the owner finds closer values (for example, the Lokal Jobs app's own colours).
3. **Review the ⚠️ items in section 6,** above all the 248 px display titles, the copy Claude wrote, and the screen captions.
4. **Check against Lokal's own decks if possible.** This brand study came from lokalapps.com only. Their app UI and pitch decks may differ: for example, how they set Indian-language type or use photography.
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
- In a cloud container, headless Chromium needs `chromium.launch({ proxy: { server: process.env.HTTPS_PROXY, bypass: 'localhost,127.0.0.1' } })` to reach Fontshare. Without it, Author doesn't load and you are checking the fallback font.
- **Fit check (Playwright, headless Chromium):**
  - Visit every slide at every build step, at 1920×1080 and 1280×720, after `document.fonts.ready`.
  - Flag any visible element outside the stage, any element whose content overflows its box, and anything overlapping the footer.
  - Bubbles inside slide 9's chat are checked against the chat window instead.
  - Result: no issues.
- **Print check:** `page.pdf({ preferCSSPageSize: true, printBackground: true })` gives **16 pages of 1440×810 pt** (1920×1080 px). Every element stays inside its `.print-page`.
- **Interaction check:**
  - The arrows, Space, `N`, `G` and `Enter` move through slides and steps and update the hash correctly.
  - `End` and further `→` presses stop at slide 16.
  - No console errors.
- **Audio and asset check:**
  - Done with a temporary test PNG and generated tones, then deleted.
  - The real image replaced its placeholder.
  - The play button appeared only for the clip that existed.
  - After clicking it, arrow keys still navigated. A real bug was fixed here: the button had swallowed key presses.
  - On the climax slide the waveform ran while the clip played and stopped when it ended.
- **Reduced motion:** with `reducedMotion: 'reduce'`, slide 9's phone doesn't move.
- **Hindi:** checked visually in screenshots. Conjuncts render correctly in Hind (नमस्ते, क्या, बढ़िया, धन्यवाद).

In a Claude Code cloud container, Playwright and Chromium come pre-installed (`require('playwright')`). Don't reinstall them.

---

## 11. Working with this owner

- Follows rules strictly and wants to hear about **every** cut, rewrite or departure, listed so they can check it.
- Cares about visual craft. Liked Widelab and cnvrt labs: editorial grotesk type, two-tone text, hairlines, lots of air.
- Then asked for the deck to match **Lokal's brand language completely** (lokalapps.com). That is now the governing style; keep new work consistent with section 4.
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
