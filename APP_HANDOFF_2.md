# App handoff 2: building Saathi

This is the build log for the Saathi seeker app. [`APP_HANDOFF.md`](APP_HANDOFF.md) is the spec; this file says what has been built from it, how, why, and what's left, so another session (or another Claude) can carry on without this conversation.

**Status (30 Nov 2026, end of day):** the whole seeker flow is built and working in `app/`, in Hindi, Gujarati and English, one language on screen at a time. Five design iterations from a product review are built on top, and two more are planned (see "Iterations after the product review" and `case-study/ITERATIONS.md`). New and changed lines aren't recorded yet, so they show as text and stay silent. **Committed and pushed** on 30 Nov to `claude/gifted-meitner-0xorx1`, and **live** at https://saathi-three-flax.vercel.app. The GitHub repo is public, and the interview prep notes stay local through `.gitignore` (see `START_HERE.md`, rule 5).

**Next up (30 Nov, late night):** iterations 01, 03–05 and 07–11 are built and live, Hindi and English are fully voiced, the mic fixes are live, and the deck (v18) matches the app. Next: the owner's report from their phone, their design notes, then "What's left". `START_HERE.md` has the ordered list.

**Prompt to carry on in a new session:**

> Read `START_HERE.md`, then `APP_HANDOFF.md` (the spec), then `APP_HANDOFF_2.md` (what's built) and `case-study/ITERATIONS.md` (the design iterations). The app is in `app/`. Carry on from "What's left" in `APP_HANDOFF_2.md`, starting with iteration 08 (visual polish). Keep the rules in `START_HERE.md`, and use the /better-* and /emil-* skills for any interface work.

---

## Iterations after the product review (30 Nov 2026)

The owner went through a product review of the built app and decided five changes. Each is logged, with before/after screenshots and reasons, in [`case-study/ITERATIONS.md`](case-study/ITERATIONS.md), because the project is shown as a design case study and the iterations are part of the story. Five are built (01, 03, 04, 05, 07):

- **01 · Haan is the whole application.** Haan, plus the phone number the first time, goes straight to the congratulations. "How to reach you" comes next (first time only), then proof of skill, which is optional and skippable on every path. Then back to the shelf. Code: `screens/Apply.tsx`, store actions `apply` and `proof`.
- **03 · Pick more than one.** The skills and places questions say "pick all", a hint line stays on screen, and the button counts the picks. Code: `screens/Profile.tsx`, the `skills_*` and `places_*` lines (now version 2).
- **04 · A shelf, then cards.** A new shelf screen (`jobs`) lists matching jobs as picture rows. Tapping one opens the card (`job`). Next and Previous buttons on the photo move between jobs (the guide points them out after the first card), Na hides a job and opens the next, and back returns to the shelf. Haan'd jobs stay on the shelf, marked. Code: `screens/Jobs.tsx` (`ShelfScreen`, `CardScreen`), `lib/recommend.ts`, `backTo()` in `App.tsx`.
- **05 · Language in one tap.** Hindi and Gujarati, with a language chip in every bottom bar and in settings. Code: `lib/i18n.ts`; `useLang`, `useT` and `useLine` in `lib/app.ts`; Gujarati job words in `data/jobs-gu.ts`; `gu` fields in `data/script.ts` and `data/choices.ts`; the mic language in `lib/listen.ts`; Gujarati numbers in `lib/hindi.ts`; the Hind Vadodara font.
- **07 · One language at a time.** The English second line is gone everywhere, and English is a third language (हिंदी | ગુજરાતી | English, a three-way switch in every bottom bar). Text comes from `t(hi, gu, en)` (`useT`); `Btn` shows `hi` or `en` by language. This replaces APP_HANDOFF rule 2.
- **08 · Visual polish, after Duolingo.** Chunky controls, picked states in the guide's colour, the guide on her own tile, a progress bar and a celebrating congratulations screen. Visual changes only. Code: mostly `styles/app.css`.
- **09 · Two columns of tall cards instead of the shelf's rows.** The owner discarded the list of rows because it also felt a little overwhelming. The shelf is now a Pinterest-like grid: a 3:4 workplace photo, then pay, work and distance, with the two cards in each row lined up (the owner preferred this to a staggered right column). The hours moved to the full card. Code: `ShelfCard` in `screens/Jobs.tsx`, `.pins` and `.pin` in `app.css`.
- **Android phone frame (presentation only, not a design iteration).** On a laptop or projector (a wide window with a mouse or trackpad), the app sits inside an Android phone: status bar with a live clock, punch-hole camera, gesture bar and side keys, scaled to fit the window. The settings sheet opens inside the phone's screen. On a phone, the wrappers are `display: contents` and the app is full screen as before. Code: `components/Device.tsx` and the "Device frame" section at the end of `app.css`. Viewport values in the CSS are now `--app-h`, `--safe-t` and `--safe-b`, so the frame can set them.
- **11 · "Change places" and "Add work" in the shelf's sticky bottom bar,** like every other screen's buttons; the "For more jobs" label went with them. Code: `ShelfScreen` in `screens/Jobs.tsx`.
- **10 · The language switch floats in the middle,** just above the main button and outside the bottom bar. On the shelf, which has no button, it floats over the cards. Code: `.dock__langrow` in `app.css`.
- **Mic fixes (30 Nov, after the owner tried the live app on a phone):**
  - A heard word now counts even when the browser never marks it final, as Safari on iPhone often doesn't, and Chrome doesn't when you tap to stop.
  - When speech can't work at all, the mic hides and the guide asks the person to tap instead. That's a refused mic, a language the phone can't hear, or a speech service that's blocked (Brave fails with "network" every time; two in a row count as blocked).
  - Gender words now include Latin spellings ("mahila", "purush"), and Latin words match whole words only, because "woman" used to match "man" too.
  - Code: `lib/listen.ts`, `matchChoices` in `lib/hindi.ts`, `data/choices.ts`.
  - Tested in a browser with a simulated mic. The same tests fail on the old code. Not yet re-tested on a real phone.
- **06 · Change any detail later** is planned, not built.
- **02 · The guide says your name** is planned, not built. It needs speech generated on the spot (cost, delay, an offline fallback, pronunciation).

**How the language works:** `say(id, guide, lang)` returns the line's text in that language, the English and the recording path. Recordings live in `public/audio/{guide}/` for Hindi, `public/audio/{guide}/gu/` for Gujarati and `public/audio/{guide}/en/` for English. A line whose words change gets `v: 2`, which plays `{id}.v2.mp3`, so the old recording is kept as the case study's "before" and never plays under new words.

**Recorded on 30 Nov (evening): every Hindi gap and all of English, 135 files.**
- **How:** in the guides' existing voices, one take per batch, 8,327 credits, on the ElevenLabs flow "Saathi guide voices: Hindi gaps + English (30 Nov)".
- **No ffmpeg needed:** each take was split in a headless browser. It finds the pauses with Web Audio, then cuts the MP3 at frame boundaries without re-encoding. Where pause lengths were ambiguous, it matched each line's expected length; Gopal's commas in "Cleaning, house help" were the one case.
- **Checked:** all 135 files decode (0.7–10.2s long), and a walk through every screen, in Hindi and in English, plays a recording on each.
- **Difference from the older recordings:** these files are 128 kbps and not loudness-normalised (the old ones are 64 kbps at −16 LUFS), so they're about twice the size and may sit slightly louder or quieter.

**Still to record:** only Gujarati, 119 lines (`node scripts/voice-batches.ts --missing`), after a native speaker's review. The owner also wants Lakshmi re-voiced with the ElevenLabs voice **Anika** (`jUjRbhZWoMK4aDciW36V`), which means re-recording all her lines with `node scripts/voice-batches.ts`. `split-voice.ts` needs `ffmpeg` and `ffprobe`, which weren't installed on the owner's Mac.

**Checked:** `tsc` and `npm run build` pass. A click-through at 375×812 covered the welcome screen in both languages, switching language mid-flow, gender, name, age, picking two skills and two places, the shelf, opening a card, moving between jobs, Haan, phone, congratulations, contact, the proof "No" path with skip, back to the shelf, Na, settings and delete. No new console errors. Not checked: anything on a real phone, and Gujarati speech recognition.

---

## The owner's brief for this build

> Based on APP_HANDOFF.md, make the application. Keep in mind it's for Tier 2/3 India; I want it to be warm and welcoming. Use all the /better skills and the necessary /emil skills. You can gather inspiration from Mobbin, and use relevant voices from ElevenLabs. It's an Android app. I need to deploy it through Netlify or Vercel to see it working on a phone screen.

Also: "Make sure to write an app-handoff 2 so I can give everything to another Claude if your limit is over." (This file.)

---

## Run it

```bash
cd app
npm install
npm run dev
```

`npm run dev` serves on the local network (`--host`), so a phone on the same Wi-Fi can open it by the computer's IP. `npm run build` type-checks and builds to `app/dist`. `npm run preview` serves the build.

Voice input needs Chrome on Android (or desktop Chrome). It needs the page on `https://` or `localhost`, so test the mic on the deployed site, not over a LAN IP.

## Deploy it

**Deployed on 30 Nov 2026** to Vercel, project `saathi`: https://saathi-three-flax.vercel.app.
- **Redeploy:** `cd app && npx vercel deploy --prod`. The Vercel CLI is signed in on the owner's Mac, and `app/.vercel/` links the folder to the project. Both `.vercel` and `.env*` are git-ignored.
- **No deploys on push:** Git deploys are switched off for this project on purpose. Vercel had picked the repo root (the deck) and the deck branch as production, so a push could have replaced the app with the deck. To deploy on push, reconnect the repo in Vercel's settings, with Root Directory `app` and production branch `claude/gifted-meitner-0xorx1`.

Other ways, if needed. Both configs are committed:

- **Netlify:** Add new site → Import an existing project → GitHub → `bimanshu/Lokal` → pick the branch. `netlify.toml` at the repo root already sets base `app`, build `npm run build`, publish `dist`. Deploy.
- **Vercel:** Add New → Project → import `bimanshu/Lokal` → set **Root Directory** to `app`. `app/vercel.json` sets the rest (Vite, `dist`). Deploy.

Then open the URL in Chrome on an Android phone. "Add to Home screen" installs it full screen (it's a PWA with a manifest and a service worker).

If a later session gets a Netlify token, a zip deploy works too: build, zip `app/dist`, then `POST https://api.netlify.com/api/v1/sites` to create a site and `POST /api/v1/sites/{id}/deploys` with `Content-Type: application/zip`.

---

## What's built

This section describes the first build. Where a later iteration changed something (for example, iteration 07 replaced the English captions with one language at a time), `case-study/ITERATIONS.md` and "Iterations after the product review" above win.

### Decisions made for this build

- **Where:** `app/` is its own Vite + React 19 + TypeScript project. The deck at the repo root is untouched.
- **What kind of app:** a mobile web app (PWA) built for Android Chrome, so it deploys to Netlify or Vercel and opens on a phone from a link. Max width 440px; on a desktop it shows as a phone-width column.
- **Voice in:** the browser's speech recognition (`webkitSpeechRecognition`, `hi-IN`, 3 alternatives). Chrome on Android supports it; it uses Google's servers, so it needs data. Every step also works by tapping or typing (rule 1). If the mic is refused or recognition isn't there, the mic button disappears and typing or picking takes over.
- **Voice out:** pre-recorded ElevenLabs lines, one voice per guide (below), in `app/public/audio/{lakshmi,gopal}/`. One shared `<audio>` element plays everything, so the first tap (Start) unlocks audio for the rest of the visit on Android and iOS.
- **No names or numbers in the audio.** Every spoken line is fixed, so all of it is recorded ahead of time (APP_HANDOFF section 5: "design the line so it needs no dynamic part"). The name, age and phone show on screen as a big chip instead. So the spoken lines drop `{name} जी` and `{n}` from the drafted script; the congratulations heading still says "बधाई हो, {name} जी!" on screen.
- **Captions are exactly what's spoken.** `src/data/script.ts` is the single source for both the captions and the recordings (`scripts/voice-batches.ts` builds the recording text from it).
- **Gender first, guide pre-picked** (rule 4): woman → Lakshmi, man → Gopal, "prefer not to say" → pick. "Talk to Gopal/Lakshmi instead" on the first guide screen; settings can switch any time. Listener-gendered lines (skills, places) use the woman/man versions when known, neutral otherwise.
- **Data stays on the phone** in `localStorage` (key `saathi:v1`). Settings → "Delete my details" wipes it, with a confirmation step.
- **Hindi drafted by Claude.** A native speaker still needs to review every line (as APP_HANDOFF section 8 says), then re-record any that change.

### Open decisions (APP_HANDOFF section 16): what the prototype does

The handoff says to ask the owner about these. The owner said "let's begin", so the prototype follows each written recommendation. Any of them can be overturned:

| # | Decision | What the prototype does |
|---|---|---|
| 2 | Languages | Hindi first with English captions everywhere. Scripts are data, so other languages can slot in. |
| 3 | Timings | Not asked. |
| 4 | Under 18 | Shows no jobs; the guide explains kindly; one button to change the age. Legal rules on adolescent work still need checking. |
| 5 | Proof of skill | Worked before → photo, short video (camera opens) or "tell me where" by voice or text. Never worked → "how did you learn it?". Haan is always allowed, and "Not now, continue" skips proof. |
| 6 | After congratulations | The first time, "how should the employer reach you?" (WhatsApp, phone call, SMS). Then back to the cards. |
| 8 | Platform | Android-first PWA. |
| 10 | OTP | None. Typed or spoken number with a readback. |
| 11 | Privacy | One-line consent on the welcome screen (Hindi and English), delete in settings, "prefer not to say" always there. |

### The flow, screen by screen

| Screen | File | Notes |
|---|---|---|
| Welcome | `screens/Welcome.tsx` | Both guides on Lokal yellow, the promise, Start, the consent line and the "unofficial concept · sample data" note. Start begins the audio inside the tap. A returning person gets "फिर से नमस्ते, {name} जी" and Carry on / Start again. |
| Gender | `screens/Intro.tsx` | Both guides on one panel; the bubble follows whoever is talking and the other guide dims. Three picture rows. Tapping speaks the label, then moves on. Mic matches महिला/पुरुष/नहीं बताना. |
| Pick guide | `screens/Intro.tsx` | Only for "prefer not to say". Gopal asks; two big guide cards. |
| Name | `screens/Profile.tsx` + `screens/Ask.tsx` | The guide's intro line. Speak (mic) or type (keyboard icon). The heard name shows as a chip; the guide asks "क्या मैंने सही सुना?"; "हाँ, सही है" or "फिर से बोलें"; tap the chip to edit. Two misses → "नीचे लिखकर बता दीजिए" and the keyboard opens. "Talk to Gopal instead" link. |
| Age | same | Number pad. Parses digits and Hindi number words 1–100. 10–80 accepted. Under 18 → Under-18 screen. |
| Skills | `screens/Profile.tsx` | 12 picture tiles, several allowed; each speaks its label when picked. Mic matches keywords (Hindi and English, `data/choices.ts`); anything unmatched becomes "कुछ और" with what was said. |
| Places | same | Near home (2/5/10 km chips, 5 by default), my town, another city (city chips; none picked means any city). Mic matches places, cities and "5 किलोमीटर". |
| Job cards | `screens/Jobs.tsx` | One card at a time: photo "reel" with a slow pan while the guide reads the job, with subtitles; AI-made label; 1/3 count; replay and sound toggle. Employer, Verified and Women-run badges, ₹ pay in digits, distance, hours, "room provided". Share with family (Web Share with the guide's recording where the phone supports files, else a WhatsApp link). Report. **ना / Na** and **हाँ / Haan**. Next and Previous buttons on the photo move between jobs. |
| Phone | `screens/Apply.tsx` | First Haan only. Spoken digits (including "डबल") or typed; 10-digit Indian mobile check; readback grouped as 98765 43210. |
| Proof | same | "Have you done this work before?" → yes/no (buttons or mic). See decision 5 above. |
| Congratulations | same | Green check seal, "बधाई हो, {name} जी!", sent to {employer}, the guide large. |
| How to reach you | same | First congratulations only. WhatsApp, phone call or SMS. |
| No more jobs | same | The guide says she'll tell them when new jobs come in; the list of jobs they said Haan to; Change places / Add work. |
| Settings sheet | `screens/Menu.tsx` | Person icon, top right. Their details, switch guide, sound on/off, delete everything (with confirm), the unofficial-concept and AI-photo note. |

Android's back button walks back through screens (`App.tsx` keeps its own history stack).

### Recommendation rules (`src/lib/recommend.ts`)

As APP_HANDOFF section 10: verified only, skill match, place fit, not yet answered, nearest first. "Near home" = within the chosen radius. "My town" = within 15 km. "Another city" = the listed cities, or any city if none were picked. A round is fixed when it starts, so the "1 / 3" count holds.

### Sample jobs (`src/data/jobs.ts`)

12 jobs, so every skill except "something else" has at least one: Meena Tailors (the deck's sample card: ₹9,000, 2 km, 10 am–5 pm, Verified, Women-run), Shree Boutique, Annapurna Tiffin Centre, Green Park Society, Gupta Kirana Store, Tez Parcel, Suraksha Security Services, Jyoti Electricals, Shubh Plumbing Works, Roop Beauty Parlour, Shiv Travels (Ahmedabad, room provided), Sai Logistics (Surat, room provided). All are labelled "Sample data · not a real listing". Names are made up; "Apna" was avoided because it's a real jobs app.

---

## Voices (ElevenLabs)

- **Lakshmi:** "Ritu Rathore – Natural Conversational", voice id `fTfuemKGBjYqG4ni4gw3`. Library description: "like a trusted friend patiently guiding you", simple Hindi.
- **Gopal:** "Shubham", voice id `3aVSYngN97kYGwRG442x`. Young, warm, relaxed Hindi (Khariboli).
- **Model:** `eleven_v4`, with a `[warmly]` tag at the start of each batch.
- **ElevenLabs flow:** "Saathi guide voices", id `hUTs1IpSrcbvf3m77KtZ`. Every take is there.
- **How they were made:** each guide's lines were recorded in four batches (onboarding, apply, jobs, labels) with `[long pause]` between lines. `scripts/split-voice.ts` cut each batch at its N−1 longest silences (pauses inside lines were ≤0.47s, gaps between lines ≥0.62s), trimmed, loudness-normalised (−16 LUFS) and saved 64 kbps mono mp3. It refuses to write if the count doesn't match.
- **Files:** 59 for Lakshmi, 56 for Gopal, 4 MB in all. Lakshmi also has the three gender labels and the gender question; Gopal has "pick a guide".
- **To change a line:** edit `src/data/script.ts` (or `choices.ts`/`jobs.ts`), run `node scripts/voice-batches.ts > batches.json`, record that batch's text in ElevenLabs with the same voice and model, download it, and run `node scripts/split-voice.ts <file.mp3> <guide> <batch> batches.json`. Or record just the one line and save it as `public/audio/{guide}/{id}.mp3`.
- **Credits used:** about 15,800 for speech (two takes per batch, the tool's default) and about 9,100 for the 48 photos below. The usage endpoint wasn't readable with the connector's permissions, so the balance wasn't checked.

## Photos (ElevenLabs image)

- **Model:** `gpt-image-2.5-sunburst`, 4 takes per job, one prompt per job: a candid documentary phone photo of a small-town Indian workplace, no text or logos. They came out 16:9, not the 4:5 asked for.
- **Picks:** meena 2, shree 1, annapurna 1, greenpark 1, gupta 2, tez 2, and take 1 for the rest. Saved as 960×540 WebP in `app/public/media/jobs/`, 730 KB in all.
- **Cropping:** `PHOTO_FOCUS` in `jobs.ts` sets where the portrait reel crops each one.
- **Labels:** every card says "AI-made photo".
- **What's missing:** real job videos. The reel is a still with a slow pan plus the guide reading the job, which stands in for the employer video until there are real clips.

## Design

**Skills used:** better-interface, better-accessibility, better-layout, better-writing, better-typography, better-colors, better-ui, better-motion, emil-mobile-native, emil-unslop-design, emil-forms-and-inputs.

**Mobbin references:**
- **Guide and speech bubble:** Duolingo, Speak, Flo and Yazio onboarding (a character with a speech bubble and one action at the bottom).
- **Mic:** YouTube Music and CVS voice search (a big mic, the live transcript shown large).
- **Cards:** Facebook Reels' "Interested / Not interested" for Haan/Na on a full-bleed reel.
- **Picture pickers:** Reddit and Uber Eats.

**The look:**
- **Signature:** the guide's bust sits on the bottom edge of their colour panel, with a white speech bubble beside them. The panel tint follows the guide: peach `#f5dcce` for Lakshmi, lavender `#e3d7eb` for Gopal.
- **Welcome:** both guides on Lokal yellow.
- **Tokens:** the deck's (`#F4F4F4` surface, black ink, yellow `#FDB100` for the one action, orange and purple for the guides), all in `src/styles/app.css`.
- **Pictures:** hand-drawn SVGs in `components/Pictures.tsx` in the guides' style: flat colour, thick navy `#1F1446` outlines, a warm round backdrop. There are 25: 12 skills, 3 places, 3 genders, 3 contact ways, 4 proof ways. They include a kirana shop with an awning, an auto-rickshaw for "my town" and a train for "another city".
- **Type:** Hind (bundled, 400/500/600) for Devanagari; Author (Fontshare CDN, as the deck does) for Latin. Hindi runs about 10% larger than the English under it. The guide's line is 22px, buttons 21px Hindi with 13px English, inputs 24px (never under 16px).
- **Contrast, measured:**

  | Pair | Ratio | Note |
  |---|---|---|
  | Grey `#646464` on `#F4F4F4` | 5.4:1 | |
  | `#545454` on both guide tints | 5.5:1 | The standard grey only scrapes past on Lakshmi's tint (4.51) and fails on Gopal's (4.28), so the tint uses a darker grey. |
  | Black on yellow | 11.5:1 | |
  | Verified text `#0E6B36` on white | 6.6:1 | The brand green `#13914A` is 4.1:1, so it's used only for the badge icon. |
  | Input borders `#8A8A8A` | 3.4:1 | |

- **Motion:** calm `cubic-bezier(0.22,1,0.36,1)` at 360ms. Screens fade and rise 8px, and so does the guide's "talking" breath. The mic shows listening rings, and presses scale to 0.96. All movement sits behind `prefers-reduced-motion: no-preference`.
- **Mobile-native details:**
  - `viewport-fit=cover`, with safe-area padding on the fixed bottom dock.
  - `100dvh`.
  - `interactive-widget=resizes-content`, so Android's keyboard doesn't cover the dock.
  - No tap highlight; `touch-action: manipulation`.
  - Hover styles only on hover-capable pointers.
  - `user-select: none` on controls only.
  - `overscroll-behavior: none`.
  - 16px+ inputs.
  - A native `<dialog>` for the settings sheet.
- **Accessibility:**
  - Every icon button has an accessible name.
  - The bubble is a polite live region.
  - Picture choices use `aria-pressed`, and selected states carry a check, not just colour.
  - Focus rings use `:focus-visible`.
  - Images have alt text; the art is labelled as an illustrated character.
  - Typed errors sit next to the field with `aria-describedby`.

## Testing done

- `npm run build` passes (TypeScript and Vite). JS is 93 KB gzipped; CSS 7 KB gzipped.
- A Playwright walk through the whole flow on a 393×852 touch viewport (welcome → gender → name → age → skills → places → job card → Haan → phone → proof → congratulations → contact → next job → settings → Na to the end → no more jobs) ran with no page errors. Screens were checked by eye. That pass caught a bug where the screen entrance animation trapped the fixed bottom dock; it's fixed by animating the screen's children instead.
- The script is in the session scratchpad, not the repo. It's worth adding as an e2e test.

### Not verified yet

- **On a real Android phone:** speech recognition in Hindi (names, Hindi number words, phone digits), audio autoplay after the first tap, the keyboard and dock, safe areas, the camera for proof, Web Share with the audio file, and "Add to Home screen".
- **iOS Safari:** no `SpeechRecognition` in most versions, so it falls back to typing. Not tested.
- **The Hindi:** a native speaker's review of the lines and the recordings.

## What's left

In order:

1. **Iteration 08: visual polish, after Duolingo.** First pass built on 30 Nov, visual changes only. See `case-study/ITERATIONS.md`, 08.
   - **What changed:** chunky controls with a 4px lip, picked states in the guide's colour, white screens, the guide on her own tile beside a bordered bubble, a thick progress bar, a wide "बोलिए" mic button, tick and cross on Haan and Na, and a celebrating congratulations screen.
   - **Where:** almost all of it is in `src/styles/app.css`, rewritten with the same class names. Small markup changes are in `Bits.tsx` (the progress bar), `Mic.tsx` (the wide and square mic), `Ask.tsx` (dock layout), `Jobs.tsx` (Haan and Na icons), `Apply.tsx` (the congratulations tiles), `Stage.tsx` and `Icons.tsx` (`Sparkle`).
   - **Still to do:** the owner's **Agentation** notes. Agentation is a dev-only feedback toolbar: the round button at the bottom right on `npm run dev`, in `src/main.tsx`, not in production builds. Ask for the notes, then fix what they raise and log it under 08.
   - **Screenshots:** to retake all 17 screens at 375×812, the session used a Playwright script driving Brave headless. It isn't in the repo.
2. **Commit and push, when the owner asks.** Everything up to iteration 09 and the deck images was pushed on 30 Nov. Use `claude/gifted-meitner-0xorx1`; the interview prep notes stay out (`.gitignore`). Don't deploy until the owner says so.
3. **Voices.**
   - Re-voice Lakshmi with the ElevenLabs voice **Anika** (`jUjRbhZWoMK4aDciW36V`). That's a full re-record of her lines.
   - Record what's missing: `node scripts/voice-batches.ts --missing` lists 254 lines, about 17,800 characters, covering the version-2 Hindi lines, `shelf_intro` and `proof_offer`, and all the Gujarati and English, for both guides.
   - **Blockers on the owner's Mac:** the ElevenLabs connector isn't connected in local sessions, and `ffmpeg` and `ffprobe` (needed by `split-voice.ts`) aren't installed, with no Homebrew either. The proposed fix was ffmpeg from npm into a temporary folder. Ask first.
   - Record once the words are final, all in one session.
4. **Native-speaker review** of the Hindi and the Gujarati: `src/data/script.ts`, `choices.ts`, `jobs.ts`, `jobs-gu.ts`, the Gujarati number words in `lib/hindi.ts`, and every `t('…', '…', '…')` in `src/screens/`. Then listen to the recordings, and re-record any line that changes.
5. **Test the live app** (https://saathi-three-flax.vercel.app) on a real low-end Android phone on mobile data, including Hindi, Gujarati and English speech recognition.
6. **Iterations 02 and 06** (planned in `case-study/ITERATIONS.md`): the guide saying the person's name, and changing any detail later from settings.
7. **Screen-reader labels** (`aria-label`s) are still English in every language.
8. **The deck** still shows the first flow: slides 11 and 14 have the 15-second voice intro and "Voice intros sent". Update it, or say in the interview that the prototype is where the flow went after review.
9. **Guide states.** The concept doc's "system sheet": talking, listening and happy poses. The app uses the one namaste pose with a gentle breathing animation while talking. Drop new art in `public/illustrations/` and switch it in `components/Stage.tsx`.
10. **Real job videos** from employers (or AI videos with an "AI-made" label) in place of the photo reel.
11. **Speech-to-text vendor** (open decision 7). Test the browser's recognition against a server STT on real voices.
12. **Back end:** applications currently stay on the phone. The employer side (APP_HANDOFF section 13) needs somewhere for each Haan to land.
13. **Open decisions** above, if the owner wants different answers. Also decide whether to update deck slides 11 and 12 to this flow (open decision 9).
14. **Metrics** (APP_HANDOFF section 14): nothing is tracked yet. Add events for each step, Haan rate, proof sent, guide switches and reports.

## Where things are

```text
app/
  index.html                 meta for phones, Fontshare link, preloads
  public/
    audio/{lakshmi,gopal}/   Hindi recordings: {lineId}[.v2].mp3, {skill|place|contact}_{id}.mp3, job_{id}.mp3
    audio/{guide}/gu/, en/   Gujarati and English recordings (none yet)
    illustrations/           lakshmi.webp, gopal.webp (420px, from the deck's PNGs)
    media/jobs/              {jobId}.webp sample photos
    icons/, manifest.webmanifest, sw.js
  scripts/
    voice-batches.ts         prints the recording batches from the script
    split-voice.ts           cuts a recorded batch into one file per line
  src/
    data/script.ts           every guide line in Hindi, Gujarati and English, with Gopal variants and versions
    data/choices.ts          genders, skills, places, cities, contact ways, with speech keywords in all three
    data/jobs.ts             the 12 sample jobs (Hindi and English words) and photo focus points
    data/jobs-gu.ts          the jobs' Gujarati words, and jobWords() for any language
    lib/i18n.ts              languages, names, speech codes, default language, pick()
    lib/voice.ts             playback, captions, prefetch
    lib/listen.ts            speech recognition hook
    lib/hindi.ts             folding, number words, phone and name parsing, ₹ formatting
    lib/store.ts             state, persistence, actions
    lib/recommend.ts         card rules
    lib/app.ts               app context, useLang, useT (t(hi, gu, en)), useLine, useIntro, backTo
    components/              Stage (guide and bubble), Mic, Bits (buttons, top bar, dock, language switch), Icons, Pictures, Device (the Android frame on desktop)
    screens/                 Welcome, Intro, Profile, Ask, Jobs (shelf and card), Apply, Menu
    main.tsx                 entry; fonts; Agentation in development only
    styles/app.css           tokens and all styles
case-study/
  ITERATIONS.md              every design iteration: before, after, why, status
  deck-images/               slide-ready before/after images per iteration (1920×1080, transparent) and the user flow
  iterations/<nn>-<name>/    before/ and after/ screenshots for each
  INTERVIEW_PREP.md, .pdf    interview coaching notes (the PDF adds what changed after the coaching)
START_HERE.md                read first: what this is, where things are, rules
netlify.toml                 Netlify config (base app)
app/vercel.json              Vercel config (set Root Directory to app)
```
