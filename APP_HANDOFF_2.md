# App handoff 2: building Saathi

This is the build log for the Saathi seeker app. [`APP_HANDOFF.md`](APP_HANDOFF.md) is the spec; this file says what has been built from it, how, why, and what's left, so another session (or another Claude) can carry on without this conversation.

**Status (30 Nov 2026):** the whole seeker flow is built, voiced and working in `app/`. It isn't deployed yet: the owner chose not to give a Netlify token, so deploying is a few clicks in the Netlify or Vercel dashboard (see "Deploy it").

**Prompt to carry on in a new session:**

> Read `APP_HANDOFF.md` (the spec) and then `APP_HANDOFF_2.md` (what's built) in this repo. The app is in `app/`. Carry on from "What's left" in `APP_HANDOFF_2.md`. Keep the rules in APP_HANDOFF section 0, and use the /better-* and /emil-* skills for any interface work.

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

Both configs are committed. Pick one:

- **Netlify:** Add new site → Import an existing project → GitHub → `bimanshu/Lokal` → pick the branch. `netlify.toml` at the repo root already sets base `app`, build `npm run build`, publish `dist`. Deploy.
- **Vercel:** Add New → Project → import `bimanshu/Lokal` → set **Root Directory** to `app`. `app/vercel.json` sets the rest (Vite, `dist`). Deploy.

Then open the URL in Chrome on an Android phone. "Add to Home screen" installs it full screen (it's a PWA with a manifest and a service worker).

If a later session gets a Netlify token, a zip deploy works too: build, zip `app/dist`, then `POST https://api.netlify.com/api/v1/sites` to create a site and `POST /api/v1/sites/{id}/deploys` with `Content-Type: application/zip`.

---

## What's built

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
| Job cards | `screens/Jobs.tsx` | One card at a time: photo "reel" with a slow pan while the guide reads the job, with subtitles; AI-made label; 1/3 count; replay and sound toggle. Employer, Verified and Women-run badges, ₹ pay in digits, distance, hours, "room provided". Share with family (Web Share with the guide's recording where the phone supports files, else a WhatsApp link). Report. **ना / Na** and **हाँ / Haan**. Swipe up on the reel = Na. |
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

1. **Deploy** (above) and test on a real low-end Android phone on mobile data.
2. **A native Hindi speaker reviews** `src/data/script.ts`, `choices.ts` and the job lines, and listens to the recordings. Re-record any that change.
3. **Guide states.** The concept doc's "system sheet": talking, listening and happy poses. The app uses the one namaste pose with a gentle breathing animation while talking. Drop new art in `public/illustrations/` and switch it in `components/Stage.tsx`.
4. **Real job videos** from employers (or AI videos with an "AI-made" label) in place of the photo reel.
5. **Speech-to-text vendor** (open decision 7). Test the browser's recognition against a server STT on real voices.
6. **Back end:** applications currently stay on the phone. The employer side (APP_HANDOFF section 13) needs somewhere for each Haan to land.
7. **Open decisions** above, if the owner wants different answers. Also decide whether to update deck slides 11 and 12 to this flow (open decision 9).
8. **Metrics** (APP_HANDOFF section 14): nothing is tracked yet. Add events for each step, Haan rate, proof sent, guide switches and reports.

## Where things are

```text
app/
  index.html                 meta for phones, Fontshare link, preloads
  public/
    audio/{lakshmi,gopal}/   recorded lines, {lineId}.mp3, {skill|place|contact}_{id}.mp3, job_{id}.mp3
    illustrations/           lakshmi.webp, gopal.webp (420px, from the deck's PNGs)
    media/jobs/              {jobId}.webp sample photos
    icons/, manifest.webmanifest, sw.js
  scripts/
    voice-batches.ts         prints the recording batches from the script
    split-voice.ts           cuts a recorded batch into one file per line
  src/
    data/script.ts           every guide line, Hindi and English, with Gopal variants
    data/choices.ts          genders, skills, places, cities, contact ways, with speech keywords
    data/jobs.ts             the 12 sample jobs and photo focus points
    lib/voice.ts             playback, captions, prefetch
    lib/listen.ts            speech recognition hook
    lib/hindi.ts             folding, number words, phone and name parsing, ₹ formatting
    lib/store.ts             state, persistence, actions
    lib/recommend.ts         card rules
    lib/app.ts               app context, useLine, useIntro
    components/              Stage (guide and bubble), Mic, Bits (buttons, top bar, dock), Icons, Pictures
    screens/                 Welcome, Intro, Profile, Ask, Jobs, Apply, Menu
    styles/app.css           tokens and all styles
netlify.toml                 Netlify config (base app)
app/vercel.json              Vercel config (set Root Directory to app)
```
