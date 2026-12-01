# Handoff: Saathi presentation deck

Read this file first. It has everything another session needs to pick up the work: what the deck is, where the code is, how it was built, every decision made so far, what's unfinished, and the original brief (Appendix A).

Last updated: Mon 30 Nov 2026. The interview is **Tue 1 Dec**.

**Building the app?** Start with [`APP_HANDOFF.md`](APP_HANDOFF.md): the seeker app's flow, scripts, data and open decisions. This file covers the deck.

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

Rounds of work so far (see `git log`):

1. **v1, "Build the Saathi presentation deck":** all 14 slides from the brief in Appendix A, in the brief's style: cream cards, rounded chips, the Allo and Baloo 2 fonts.
2. **v2, "Restyle the deck: two-tone type…":** the owner shared four reference images (Widelab brand guidelines, cnvrt labs) and asked to use the `better-typography`, `better-layout` and `better-writing` skills ("the better skills by Jakub"). The result was two-tone headlines, hairline rows and a footer with tick progress.
3. **"Tap to navigate…" and "Use Allo's sharp cut…":** tap navigation, safe behaviour inside embedded previews, and Allo switched from rounded to sharp.
4. **v3, "Match the deck to Lokal's brand language":** the owner asked for the deck "to match lokalapps.com's brand language completely". Section 4 describes it. Allo and Baloo 2 are gone; the type is now Author plus Hind.
5. **v4, "Tell the why as a story with charts":** the owner shared their concept doc (a 13-page PDF) and asked for three things: a clearer "why" story for the interviewers, saying outright that Saathi targets blue- and grey-collar jobs, and the doc's charts.
   - Slide 2 became a three-beat "why", followed by three chart slides that replaced the proof slide.
   - "Not everyone has WhatsApp" was removed from the assumptions slide.
   - Blue- and grey-collar targeting was written into the cover byline, the why, the personas and the notes.
6. **v5, "Bring back the four-number proof slide":** the owner preferred the old research-numbers slide to the three chart slides ("not one by one").
   - The proof slide is back, now straight after the why (slide 3), so the story runs claim → numbers → people.
   - The chart slides and their code are gone. Everything else from v4 stays.
   - The deck is 14 slides again.
7. **v6, "Use the owner's why and add two numbers":** the owner gave their own "why" paragraph and three more research points.
   - Slide 2 now tells that story in five numbered rows (the work, the barrier, the workaround, the cost, the opening). The brief's "work is luck" line was dropped, because row 4 says it more concretely.
   - Slide 3 has six numbers instead of four, three across: the ASER reading figure and the NSO email figure were added and checked against the original reports.
   - The Kantar voice-search point couldn't be checked, so it's in speaker notes only. Section 5 has the details.
8. **v7, "Show the owner's why word for word":** the owner asked for their paragraph exactly as written, and for a new heading.
   - Slide 2's heading is now "Why", with the line "Rethinking interfaces for *Tier 2/3 India.*" under it. "Tier 2/3 India." carries Lokal's gradient, the slide's only brand-colour highlight. The owner dropped "In Bharat, your next job depends on who you know."
   - The five rows are gone. The owner's paragraph is on the slide in full, word for word, as one block (key words white, the rest grey).
   - This breaks the brief's "no paragraphs" rule on purpose, at the owner's request.
9. **v8, "A personal why":** the owner replaced the why with a new, personal one in two short paragraphs (small towns, the barber in Vadodara, Bihar, and the closing question "So who helps them when there's no friend to ask?").
   - It has no numbers, so slide 2 no longer has a source line. The numbers all live on slide 3.
   - The barber story is now on the slide, so the speaker note is a short cue instead.
10. **v9, "Fix the flow; phone owners only":** the owner said the user flow was wrong, and ruled shared phones out of scope ("we'll design for the people who own the phone"), because a shared phone makes every screen more complex.
   - **Slide 10 (the flow)** now follows the concept doc's hero flow. Seeker: Meet your guide → About you → Job reels → Haan → Voice intro → How to reach you → Interview invite. Three hand-offs link the lanes: the employer's job reel feeds the seeker's reels, the Haan plus voice intro becomes the ready-to-call lead (the orange build-step arrow), and booking a slot sends the invite. Before, the lead came straight from the Haan, the reel and the booking weren't connected to the seeker, and the flow had a "Who's using the phone?" step.
   - **Slide 11 (seeker screens)** now uses the doc's ten screens, minus "Who's using the phone?": Meet your guide · About you · Lakshmi's summary · Job reels · Ramesh with Gopal · Share with family · Say "Haan" · Voice intro · How to reach you · Interview invite. Screens 4 and 7 scale up on the build step.
   - **Shared phones are out:** Sunita's tag "Shares her husband's phone" is now "Has her own phone"; the Supported chip "Phones are shared" is now "Most rural homes have a smartphone"; slide 5's pill reads "Not now: shared phones, payments, skilling, bulk hiring."
   - The "1 in 2 rural women don't own a phone" stat stays on slide 3. Its speaker note now says why shared phones come later.
   - The appendix below still shows the brief as written, so its shared-phone lines are out of date.
11. **v10, "Friends who know only a few jobs":** the owner pointed out that Saathi also helps people who do have a friend in the city, by being a friend who knows more jobs.
   - Slide 5 has a fourth row: "A friend knows only a few jobs → Lakshmi and Gopal know far more.", with a new person-and-speech-bubble icon (`FriendIcon`).
   - Row 3 ("No friend in the city → Lakshmi and Gopal are that friend.") stays, so the slide covers both cases.
12. **v11, "Four numbers":** the owner removed "1 in 4 rural 14–18-year-olds can't fluently read a Class 2 text" and "1 in 2 rural women don't own a phone" from slide 3.
   - Slide 3 is back to a 2×2 grid: 3 in 4 · 43.5% · 63% · 8 in 10, then the kicker.
   - The speaker note dropped both figures and the shared-phone line that went with the women's number.
13. **v12, "Worker counts":** the owner shared the Redseer chart from their concept doc and asked for the percentage instead of "3 in 4", the counts as a chart, and no 43.5%.
   - Slide 3, cell 1 is now "39% of India's workers do blue- or grey-collar work" (154M of the ~395M working people in Redseer's split).
   - Cell 2 is a small emphasis bar chart titled "India has about 154 million blue- and grey-collar workers": White-collar ~51M, Blue & grey-collar ~154M (magenta), Agriculture ~190M, each with example jobs. The bars grow in when the cell appears; with reduced motion they don't move.
   - "43.5% can send or receive an email" is gone.
   - The owner's wording rule: say "India has about 154 million blue- and grey-collar workers (Redseer estimate, all-India)". Don't say they were surveyed, and don't say they're all from Tier 2/3. Their answer if asked is in the speaker note.
   - The chart tokens `--chart-accent` (magenta) and `--chart-muted` are back in `tokens.css`. The chart is `MiniBars` in `Act1.tsx`, and a proof cell is a chart when it has `bars` (`ProofChart` in `types.ts`).
14. **v13, "Three numbers and two new assumptions":**
   - The worker-count chart on slide 3 is gone at the owner's request. Slide 3 is now three numbers in one row (39% · 63% · 8 in 10), larger and centred above the kicker. The chart code and its colour tokens were removed.
   - Slide 6 has two new statements from the owner: "Literacy ≠ digital literacy" (Supported, backed by the NSO email figure in the speaker note) and "Regional language alone isn't enough" (To test, with the test in the note).
15. **v14, "Blur the answers first":** the owner wants to talk through the problems before showing the solutions.
   - "What I'm solving" is now two slides, 5 and 6, with the same content. On slide 5 the answers are blurred; on slide 6 they come into focus, row by row, while the rest of the slide stays still.
   - Slide 5's speaker note is new (set the context, ask the room); slide 6 keeps the original note.
   - The deck is 15 slides; every slide after 5 moved up by one. The history entries above keep the numbers they had at the time.
16. **v15, "Meet the guides on slide 9":** the owner didn't want Lakshmi and Gopal named before slide 9, where their pictures first appear.
   - Slides 5–6 answers: "A voice guide says it out loud." · "Verified employers, real photos, share with family." · "The guide becomes that friend." · "The guide knows far more."
   - The notes for slides 6 and 7 say "the guide" instead of the names, and slide 6's note ends "You'll meet the guides in a moment."
17. **v16, "Lakshmi and Gopal's art":** the owner shared the guides' illustration (both in a namaste pose).
   - `public/illustrations/lakshmi.png` and `gopal.png` now exist, so the guides show on slides 9 (tiles), 10 (the call screen and the job reel), 13 (the avatar picker) and 15 (on the steps). Section 7 says how they were cut.
   - The other illustrations (Sunita, Ramesh, the owner, barber, electrician, plumber) are still placeholders.
18. **v17, "The app handoff":** the owner moved on to the app.
   - `APP_HANDOFF.md` now holds the seeker app's flow, scripts, data and open decisions.
   - The owner decided the app asks gender and pre-picks the matching guide (women get Lakshmi, men get Gopal), with a one-tap switch. Slide 9's speaker note now says so; the brief had said the guide is never assigned by gender.
19. **v18, "The deck matches the app as built" (30 Nov, night before the interview):**
   - **Slide 11, the flow:** the seeker lane is the built flow. Meet your guide → About you (name, age, work, places) → Job shelf → Haan → Phone number (first Haan only) → How to reach you (then optional proof of skill) → Interview invite (next phase). The employer's ready-to-call lead is "Haan plus a phone number". The 15-second voice intro is gone from every slide and note.
   - **Slide 12, seeker screens:** ten real screenshots of the live app in Hindi, from welcome to optional proof, in `public/screens/s01–s10.jpg`. The build step highlights the job shelf and the job card.
   - **Slide 13, new: "What changed after I built it."** Four before → after pairs from `case-study/iterations/`: 01 (Haan is the whole application), 04 and 09 (a shelf of photo cards), 07 (one language at a time) and 08 (visual polish). It's a new slide kind, `iterations` (`types.ts`, `Iterations` in `layouts/Act3.tsx`). The images are in `public/iterations/`, and 07's "after" has the dev-only Agentation button covered. The notes tell each story and list the other iterations.
   - **Slide 15, metrics:** "Haan in the first session" and "Proof of skill added" replace "Haan rate" and "Voice intros sent".
   - **Smaller fixes:**
     - Slide 10's job card says "ना", as the app does.
     - Slide 14's note says "given a phone number" instead of "sent a voice intro".
     - The phone frame has an Android punch-hole camera instead of an island.
   - The deck is now 16 slides, and `npm run check` passes.
   - **Live:** https://saathi-deck-iota.vercel.app (Vercel project `saathi-deck`, Git deploys off). To redeploy, run `npx vercel deploy --prod` from the repo root.
20. **v19, the current state, "The user flow, sign in and guide off" (1 Dec, the day of the interview):**
   - **Slide 12, new: "From hello to *Haan.*"** The whole seeker flow in three stops (Meet your guide · Find a job · Say Haan), redrawn in the deck's style from the owner's user-flow image. A new slide kind, `userflow` (`types.ts`, `UserFlow` in `layouts/Act3.tsx`, styles under "12 · The user flow" in `slides.css`). The boxes sit at fixed stage positions and the arrows are drawn in SVG between them; all words are in `slides.ts`.
   - **Two new boxes:** sign in is built in the app (later on 1 Dec, a prototype with no server); guide off was designed here and built later the same day (iteration 13):
     - **Sign in or create account** after the first Haan, with a phone number and a 4-digit PIN (iterations 12 and 14; it was a password until 14). It replaces the prototype's phone-number-only step.
     - **Guide off**, from any screen, for people comfortable with apps; her face waits in the top bar and one tap brings her back (iteration 13).
   - **Iteration 14, same day:** sign in asks for a 4-digit PIN instead of a password, because a password is hard for people who prefer voice. Slides 11 and 12 and the notes say PIN; the password versions are kept as 14's "before" in `case-study/iterations/14-pin-not-password/before/`.
   - **Build steps:** 0 shows the whole flow; 1 spotlights sign in, with the pill "*Sign in* saves their details, but adds a step"; 2 spotlights guide off, with "*Guide off* for people comfortable with apps". Print and the grid show both boxes lit and no pill.
   - **Slide 11:** the seeker lane's "Phone number" step is now "Sign in · First Haan: phone and PIN", and the note says sign in was added after the build.
   - **Notes:** slide 13 (seeker screens) says sign in with a PIN follows screen 8; slide 14 (iterations) says 12 and 14 are built and 13 isn't.
   - **Slide 16, metrics:** Guardrails gained "Drop-off at sign in".
   - The deck is now 17 slides; every slide after 11 moved up by one. `npm run build` and `npm run check` pass, and slides 11, 12 (all steps) and 16 fit at 1920×1080 and 1280×720.
   - **Later on 1 Dec:** slide 11, "Every “Haan” becomes a *warm lead.*" (the two-lane `flow` slide), was removed at the owner's request; the user-flow slide is enough. Its point, that every Haan reaches the recruiter app as a ready-to-call lead, is now in the user-flow slide's notes. The deck is 16 slides; the `flow` layout code is still there, unused.
   - **"What changed" is now two slides,** with the "after" screens retaken from today's app (images in `public/iterations/`). 07 (one language at a time) was taken off.
     - **Slide 13, "What changed, and *why.*"** (was "What changed after I built it."): 00 (a guide, not a voice logo, from the concept stage), 01, 04 · 09 and 08.
     - **Slide 14, "What changed, *continued.*"** (new): 12 · 14 (sign in with a PIN), 15 (a way back from any language) and 17 (her words, written as she speaks; the "before" is the guide's voice alone, recreated).
     - **Layout:** phones are 180px for four items and 220px for three, on rows shared across the items, centred under the headline. The deck is 17 slides again.
   - **Later still on 1 Dec, at the owner's request:**
     - **The employer-side slide is gone** ("The recruiter app gets people who've already said yes": job reel, avatar picker, lead). The owner has dropped the video idea. Its point about Lokal's 10 interview lineups per joining is now in the user-flow notes.
     - **Slide 7's "To test" chip "Employers will make a job reel"** is removed, and slide 9's note starts "Why voice:" instead of "Why voice and video:".
     - **The user-flow slide has no build steps any more.** The sign-in and guide-off spotlights and their pills are gone, and so are the "New" tags; guide off keeps "Any screen". The owner won't talk about them there. `spotlights` is now optional in the `userflow` type.
     - The deck is 16 slides.
   - **Last changes on 1 Dec, at the owner's request:**
     - **Slide 15, "How we'll know", has no Employers column.** It shows Seekers and Guardrails side by side (`metrics__cols` now takes its column count from the slide), and its note no longer covers employer metrics.
     - **Slide 12's headline is "Built to be *heard* and read."** (was "heard, not read"), because everything the guide says is now written on screen too (iteration 17). Its note says every line is spoken and written.
     - **Slide 12 has no build step any more.** The Job shelf and Say “Haan” screens no longer scale up while the rest dim; all ten screens show at once.
     - **Guide off (iteration 13) is built in the app,** and slide 14 now shows it as a fourth item, "13 · Turn the guide off" (before: the skills question with her on; after: the same question as a plain heading, her face in the top bar; images `public/iterations/13-before.jpg` and `13-after.jpg`). Its note says why, and slide 13's note now says eight changes. The user-flow slide's "Guide off" box was already right.
     - **Slide 4: Sunita has two new tags,** "Low digital literacy" and "Speaks and listens, but can't read or write any language", and the note says so: everything has to work by voice and pictures. Slides 8 ("so I don't have to read") and 10 ("She never had to read") already agree.
     - **Slide 8: the shop owner's story is gone** (the employer side is out of the talk). In its place, a second one from Ramesh: "I want to *hear about more jobs than my friends know,* so I'm not stuck with a few." It ties to the 63% on slide 3 and the fourth problem on slides 5 and 6. `owner.png` is no longer needed.
     - **Slide 7's note tells the owner's Google Pay story** at "Literacy ≠ digital literacy": their mother reads Hindi fine but still needed them to show her Google Pay. At the owner's request, the note has no numbers: the 43.5% email figure is gone from it. Told once only; in Q&A, point back to it.
     - **Slide 15: "“Haan” in the first session" is the first Seekers metric,** as the primary one, and the note opens with it. "Finish meeting their guide" is gone, so Seekers has two metrics: first-session Haan and proof of skill.
     - **Slide 10 has no phone any more.** The conversation between Lakshmi and Sunita stands alone, centred, one bubble per step (9 steps; the last one was the job card). Print shows the whole transcript centred. The job card, mic, source line, the `job`/`micLabel`/`jobSource` fields and the `JobCard` type are gone; `Waveform.tsx` is now unused.
     - **Slide 3's 63% now says who it's about:** "of interstate migrant workers in South India found work through friends or relatives" (it said "of migrant workers"). The figure was checked against the survey's write-ups, and the note has the answer if someone asks about it.
     - **The user-flow note no longer mentions the recruiter app** or Lokal's 10 interview lineups per joining, since the recruiter side is out of the talk.
     - **Slide 10, Lakshmi meets Sunita, is gone.** The owner doesn't want to show the conversation in the interview, so the deck is 15 slides: 9 The approach, then 10 The user flow, 11 App screens, 12–13 What changed, 14 How we'll know, 15 Thank you. Its layout (`Climax.tsx`, the `climax` kind) and recordings (`lakshmi-01…05.mp3`) are still in the code, unused, so it can come back by restoring the slide object in `slides.ts`.
     - **The user-flow headline is "User *flow*"** (was "From hello to *Haan.*").
     - **"What I'm still guessing" now comes before "What I'm solving"**, at the owner's request: 4 Who, 5 Still guessing, 6–7 Solving (blurred, then revealed), 8 What they need. The dated bullets above keep the numbers of their day, so their slides 5–6 are now 6–7 and their slide 7 is now 5. No note needed changing: the guessing note stands on its own, and the solving notes still lead to the guides.
     - **Sunita and Ramesh have illustrations** (slides 4 and 8). No art had been supplied, so at the owner's request Claude drew them in SVG, in the guides' sticker style and palette (14 px indigo outline, flat fills, the same eyes). Sunita: green cotton saree with a pink border, plait, arms at her sides. The brief said mustard, but her tile on slide 4 is the brand yellow and mustard vanished on it. Ramesh: deep-brown skin, short hair, teal t-shirt, backpack straps, a budget phone in his hand. The sources and a render script are in `tools/illustrations/`; the PNGs are 1168×1670 (2x). On slide 8 the 64 px avatars are cropped to head and shoulders, on the same colour as that person's slide 4 tile.
   - **Slide 10 has no illustration of Sunita any more,** at the owner's request: the conversation and the phone are centred as one group, and at the last step the phone moves to the exact centre as the job card. Print centres the transcript and the job card the same way. `sunita-with-phone.png` is no longer needed. The slide's voice is unchanged (no clips yet); the owner chose to leave it for now.

---

## 2. The project in one page

- **What:** a 16-slide story deck for a product design interview at **Lokal**, presented in 6–8 minutes. It pitches an **unofficial concept, "Saathi"** (companion), a voice-first job app for Bharat.
- **Who presents:** Bimanshu Vatsa, product and interaction designer, about 1.5 years in, mostly B2B tools at a cybersecurity company. Grew up in Bihar, lives in Vadodara. Interviewing for a 6-month contract Product Designer role that owns Lokal's new Jobs Recruiter app from 0 to 1.
- **The concept:**
  - Illustrated guides, **Lakshmi** (a Sakhi) and **Gopal** (a Mitra), talk people with low literacy through finding work. The app asks gender first and pre-picks the matching guide (women get Lakshmi, men get Gopal); anyone can switch with one tap.
  - Seekers browse a shelf of job cards and move between them with **Next** and **Previous** buttons, which the guide points out. They say **"Haan"** by voice or with a big tap; Haan is the whole application, and the first time they sign in with a phone number and a 4-digit PIN.
  - Every "Haan" becomes a ready-to-call lead in the recruiter app.
  - Employers record their own job reel or have AI make one fronted by an avatar they pick.
  - Interview reminders go by WhatsApp, voice call or SMS.
- **Story:** three acts.
  - Act 1, the world: cover, why, proof, who.
  - Act 2, the problem I picked: what I'm still guessing, what I'm solving, what they need.
  - Act 3, the answer: approach, user flow, app screens, what changed, metrics, close. (The climax, Lakshmi meets Sunita, was removed on 1 Dec.)
- **Hard rules that still apply:**
  - Never say "illiterate"; say "low literacy" or "prefers voice".
  - Never invent numbers or real quotes.
  - **Never use Lokal's logo or logomark** (the "lokal" wordmark, the four-petal "K", the diamond), and never suggest Lokal endorses the concept.
  - Mark it as a concept: "Unofficial concept · not affiliated with Lokal" appears on every slide.
  - Hindi in Devanagari with an English line under it.
  - Every number gets a source line.
  - Placeholders, not fake art: never draw or generate the characters or app screens. (One exception, at the owner's request on 1 Dec: Sunita and Ramesh, drawn in SVG.)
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

- **URLs:** `#/4` is slide 4, and `#/10/3` is slide 10 at build step 3. The deck updates the address with `replaceState`, so build steps don't fill the browser history.
- **Cursor:** hides after 2.5 s without mouse movement.
- **PDF:** in Chrome, Print → Save as PDF. The page size is set to 1920×1080 in CSS. You get one page per slide with every build step shown, and slide 10 shows the whole conversation next to the job card.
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
  - Dark: 2 (Why), 5 and 6 (What I'm solving), 14 (How we'll know).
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
  - Lakshmi on orange, Gopal on purple: flat tiles on slide 9.
  - Sunita on yellow, Ramesh on orange: arch-topped tiles on slide 4.
- **Big numbers** on slide 3 are Author Light: 210 px for three in a row (the current layout), 180 px in a 2×2, 150 px for six.
- **Pills:** solid black with white text by default, or 1.5 px outline (`.pill--outline`). Uppercase with normal tracking.
- **Chips (slide 5):** Supported chips are solid black with a yellow check; To test chips are black outlines.
- **Accents:**
  - Yellow `#FDB100` is the action colour: the Haan button and node, the mic, the selected avatar ring and the lead highlight.
  - Orange draws the Haan → lead arrow, since yellow is too faint as a thin line.
  - Green stays only for the "Verified" badge inside the app mock-up.
- **Footer** (every slide except the cover and close):
  - a hairline
  - `03  The world  Proof` (page, act, slide title)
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
  | `--text-h2` | 88 px | the slide 3 kicker |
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
- The only big motion is slide 10's reveal.

---

## 5. Slide by slide (current)

Headlines are shown with their `*emphasis*` markers.

| # | Slide | Layout and content | Build steps |
|---|---|---|---|
| 1 | Cover (light hero) | Disclaimer pill; "काम का साथी" / "A companion for finding work" / "Saathi"; "Finding work should feel like *talking to a friend.*"; byline "A voice-first jobs concept for blue- and grey-collar Bharat · Bimanshu Vatsa"; yellow Saathi tile; spectrum bar. No footer. | none |
| 2 | Why (dark) | "Why", with "Rethinking interfaces for *Tier 2/3 India.*" under it in white, "Tier 2/3 India." in Lokal's gradient; below a hairline, the owner's two paragraphs word for word at 44 px, key words and the closing question white, the rest grey; no source line (no numbers) | none |
| 3 | Proof | Three light-weight stats in one row, at 210 px: "39%" of India's workers do blue- or grey-collar work; "63%" of migrant workers found their job through friends or relatives; "8 in 10" rural households have a smartphone. Each has a caption and an 18 px source line; kicker "The phone is there. *The friend isn't.*" | 0: first stat; 1–2: next stats; 3: kicker |
| 4 | Who | "Meet two of them: *Sunita* and *Ramesh.*"; each on an arch-topped colour tile with tags, including the work they want (tailoring near home; driver, helper or warehouse work). Sunita "Has her own phone" (shared phones are out of scope). | none |
| 5 | What I'm still guessing | Supported (solid black chips, yellow checks): Jobs travel through friends · Most rural homes have a smartphone · Literacy ≠ digital literacy. To test (outline chips): Voice beats reading · Regional language alone isn't enough · People trust an illustrated guide. "Not everyone has WhatsApp" and "Phones are shared" and "Employers will make a job reel" were removed at the owner's request. Moved ahead of What I'm solving on 1 Dec. | none |
| 6 | What I'm solving, answers blurred (dark) | Four hairline table rows (can't read, can't trust, no friend in the city, a friend knows only a few jobs): number, icon, problem (grey), yellow arrow, answer; outline pill "*Not now:* shared phones, payments, skilling, bulk hiring." | none |
| 7 | What I'm solving, answers revealed (dark) | The same slide (one `solving` object in `slides.ts`, used twice). Slide 6 has `answers: 'blurred'`: the answers are blurred (14 px) so the presenter can talk through the problems first. Slide 7 has `answers: 'reveal'`: nothing re-enters, and the answers come into focus one row after another. The PDF has both pages. | none (the reveal is the next slide) |
| 8 | What they need | "User stories" label; four story cards with avatar, name label and two-tone quote | none |
| 9 | The approach | Left: "Voice first. / Text second. / *A friend, always.*" and outline pills SPEAKS FIRST · PICTURES, NOT FORMS · ₹ IN DIGITS. Right: Lakshmi (orange tile) and Gopal (purple tile), each with a play button that appears only if the clip exists | none |
| 10 | The user flow | "User *flow*" (was "From hello to *Haan.*"); the whole seeker flow in three stages (Meet your guide · Find a job · Say Haan): Welcome, Gender, Pick a guide, Name and age, Under 18, Work and places, Job shelf, Job card, That's all for now, Sign in or create account, Congratulations, How to reach you, Proof of skill (dashed), plus a dashed "Guide off" box for any screen; the Haan node in yellow, हाँ / Haan | none |
| 11 | App: seeker side | "Built to be *heard* and read."; grid of 10 phone frames `s01`–`s10` with numbered captions, in the concept doc's order | none (the owner asked for no highlight on 1 Dec) |
| 12 | What changed | "What changed, and *why.*"; four iterations, before and after, each with one line on why: 00 A guide, not a voice logo · 01 Haan is the whole application · 04 · 09 A shelf of photo cards · 08 Warmer, chunkier, clearer | none |
| 13 | What changed, continued | "What changed, *continued.*"; four more: 12 · 14 Sign in with a PIN · 13 Turn the guide off · 15 A way back from any language · 17 Her words, written as she speaks | none |
| 14 | How we'll know (dark) | Two columns: Seekers (“Haan” in the first session, the primary metric, on top · Proof of skill added) and Guardrails in yellow (fake or unsafe job reports · drop-off on the first screen · drop-off at sign in); outline pill "*First test:* 5 people, 3 screens, 5 minutes." | none |
| 15 | Thank you | "धन्यवाद" / gradient "Thank you"; contact rows; stepped colour blocks with Lakshmi and Gopal on them; disclaimer pill. No footer. | none |

### The why story and the proof slide (slides 2–3)

Slide 2 is the owner's own "why", shown on the slide word for word, under the heading "Why" and the line "Rethinking interfaces for Tier 2/3 India.":

> In small towns and villages, most jobs aren't found on job boards. They're found through people. My barber here in Vadodara left his home state and got his job through a friend of a friend. Back home in Bihar, I've seen the same story again and again.
>
> If you have that friend in the right city, you find work. If you don't, you wait, or pay a middleman and hope the job is real. So who helps them when there's no friend to ask?

Don't edit its words: only the `*emphasis*` marks in `slides.ts` are ours. It makes no numeric claims, so it has no source line. Slide 3 then backs it with numbers:

| # | Figure | Caption | Source | Checked |
|---|---|---|---|---|
| 1 | 39% | of India's workers do blue- or grey-collar work | Redseer estimate, all-India, 2022 | yes: "The Next Frontiers: Skilling & Employability for the Next Half Billion" (Omidyar Network India, Redseer analysis from PLFS and CMIE), Figure 1: labour force ~443M = grey/blue collar ~154M, white collar ~51M, agriculture ~190M, temporarily unemployed ~48M. 154 of the ~395M working = 39.0%. |
| 2 | 63% | of interstate migrant workers in South India found work through friends or relatives | South India Interstate Migration Survey, 2026 | yes, on 1 Dec: 62.7% of 1,824 interstate migrant workers in 33 districts of Karnataka, Tamil Nadu and Kerala (IIMAD, released 28 Sep 2026; The Policy Edge, Down To Earth). Another 21.5% found work through middlemen. The Policy Edge notes each state's sample covered a different sector, so it doesn't represent all interstate migrants. The caption named South India from 1 Dec, at the owner's request. |
| 3 | 8 in 10 | rural households have a smartphone | NSO telecom survey, 2025 | brief's own |

- **Removed in v13 at the owner's request:** the bar chart "India has about 154 million blue- and grey-collar workers" (~51M white-collar, ~154M blue & grey-collar, ~190M agriculture; same report, Figure 1). Its numbers stay in the speaker note. The report's "580 million" is the group it targets for skilling (it includes people outside the labour force), not a count of workers or a survey. `git show 626b9a1` has the chart code (`MiniBars`).
- **Removed in v12 at the owner's request:** "43.5% of people aged 15+ can send or receive an email" (NSO telecom survey, 2025; checked: yes: NSS Report No. 593, CMS: Telecom 2025, Statement 11, all-India persons 15+ = 43.5 (male 50.9, female 35.9). Rural 15+ is 36.9 (Fig. 9.1).).
- **Not checked:** the owner's answer in the speaker note, "Most of these workers come from villages and small towns. That second part is from the PLFS rural data, not from Redseer." The owner sent the PLFS 2022–23 *Additional Tables* (MoSPI), but that volume has no industry shares and no rural count of these workers: its Table 4 lists sample counts, not population estimates. PLFS splits only rural and urban, so "small towns" isn't one of its categories. Check the main PLFS Annual Report 2022–23 before relying on the line.
- **Removed in v11 at the owner's request:** "1 in 4 rural 14–18-year-olds can't fluently read a Class 2 text" (ASER 2023, Beyond Basics; checked: yes: "About 25% of this age group still cannot read a Std II level text fluently in their regional language." The survey covered 28 rural districts.) and "1 in 2 rural women don't own a phone" (NSO telecom survey, 2025; the brief's own).
- **Kantar point (not on a slide):** the owner also shared that a Kantar director told Business Standard (March 2024) that English proficiency in rural India is very low while the internet is English-heavy, and that voice searches mostly end in a video. The article blocks automated access, so the wording couldn't be checked, and the IAMAI–Kantar "Internet in India 2024" report doesn't contain it. It's in slide 9's speaker notes only, credited to the article.
- **Verified alternatives from that report** (IAMAI–Kantar, ICUBE 2024), if a slide line is wanted: 98% of internet users accessed the internet in Indic languages in 2024; watching videos is the top activity done in Indic languages (81%); 1 in 5 internet users use voice commands (140M), and 55% of those voice users are rural.
- **History:** v4 split the why into three chart slides from the owner's concept doc. The owner preferred the single numbers slide ("not one by one"), so v5 brought it back and removed the chart code (`git show c66975f` has it). v6 replaced the three-beat why with the owner's own story in five rows and added numbers 2 and 3. v7 put that paragraph on the slide word for word under the new "Why" heading (`git show 637a0e7` has it). v8 replaced it with the owner's personal why in two paragraphs.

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
| Slide 10 English lines | 22 px | 24 px, to meet Rule 3's minimum | `.bubble__en` |
| Avatar names inside the slide 13 phone | 24 px minimum | 22 px, so "Electrician" fits; treated as screenshot text | `.avatars__name` |
| Close footer | the footer carries the disclaimer | no footer on the close (the stepped blocks fill the bottom); the disclaimer is a pill top-right instead | `SlideView.tsx`, `Close` in `Act3.tsx` |

### ⚠️ Copy and visuals that came from Claude, not the brief

- **Slide 2 (the why story):** the heading, the line and the paragraph are all the owner's words. Only the emphasis (which words are white) is Claude's.
- **Slide 3:** uses the brief's kicker as the headline, shown last. "63%" and "8 in 10" are the brief's. The 39% is from the owner's concept-doc chart (Redseer); its caption is Claude's.
- **Slide 7, new chips:** "Literacy ≠ digital literacy" and "Regional language alone isn't enough" are the owner's statements. Putting the first under Supported (the NSO email figure backs it) and the second under To test is Claude's call, and so is the speaker note on both.
- **Slide 4:** headline "Meet two of them: Sunita and Ramesh." The brief gave no headline. The tags "Wants tailoring work near home" and "Wants driver, helper or warehouse work" come from the doc's persona table.
- **Slide 8:** "User stories" label, so the quotes don't read as real.
- **Cover:**
  - The byline is the brief's small line, minus "Unofficial concept for Lokal", because the disclaimer pill says it exactly.
  - The Saathi product tile and the speech-bubble mark are Claude's.
- **Close:** row labels Name, Site, Email.
- **Speaker notes:**
  - Claude wrote the notes for slides 5, 6, 11, 12, 13, 14 and 15.
  - Slide 10 adds "The job card at the end is sample data, not a real listing."
  - The notes for 1, 2 and 4 add a line on blue- and grey-collar targeting.
  - Slide 2's note is a cue by Claude: read the paragraphs as they are, let the closing question hang, then go to the numbers.
  - Slide 3 keeps the brief's note and adds each number's fuller figure (154M of ~395M working, 62.7% of 1,824 workers, and so on), plus the owner's own answer for "are these Tier 2/3 numbers?".
  - Slide 9 adds the Kantar voice-search point, credited to Business Standard (not checked).
  - Everything else is the brief's own.
- **Captions under `s01`–`s10`:** the concept doc's hero flow, minus "Who's using the phone?" (shared phones are out of scope): Meet your guide · About you · Lakshmi's summary · Job reels · Ramesh with Gopal · Share with family · Say "Haan" · Voice intro · How to reach you · Interview invite. Design the screens in that order.
- **Slide 11 node subtitles** are Claude's, condensed from the doc: "Lakshmi or Gopal", "Work, distance and timings, by voice", "Share with family in one tap", "15 seconds", "WhatsApp, call or SMS", "And a reminder, the same way", "Haan plus a voice intro".
- **Slides 5–6, row 4:** "A friend knows only a few jobs" and "The guide knows far more." are Claude's wording of the owner's point, and so is the friend icon.
- **Slides 5–6, answers without names:** the brief's answers named the guides ("Lakshmi says it out loud.", "Lakshmi and Gopal are that friend."). At the owner's request, nothing names Lakshmi or Gopal before slide 9, where their pictures first appear. The answers now read "A voice guide says it out loud.", "The guide becomes that friend." and "The guide knows far more." (Claude's wording), and the notes for slides 6 and 7 say "the guide" too.
- **Phone-owner scope wording:** "Has her own phone" (slide 4), "Most rural homes have a smartphone" (slide 7, from the NSO number on slide 3) and "shared phones" in the slides 5–6 pill are Claude's wording of the owner's decision.
- **Slide 10 job reel extras:**
  - a picture area with Lakshmi presenting the job
  - a "1 of 3" counter
  - a "Next" button on the picture
  - pin and clock icons
  - the source line "Sample data · not a real listing"
  - the mic label "बोलिए / Speak"
- **Slide 11:** the Haan node shows हाँ with "Yes" under it.
- **Tagline gloss:** "A companion for finding work" (capitalised).
- **Tile colours** for each guide and persona.
- **Which slides are dark:** 2, 5 and 13.

### Other choices

- **Word limits (Rule 1):**
  - `npm run check` counts headlines (≤ 12 words) and the supporting line (≤ 20 words). All slides pass.
  - **The one exception:** the owner's 84-word why on slide 2. The owner asked for it word for word, so the check lists it with the items instead of holding it to 20.
  - Cards, chips, stat captions, diagram labels and dialogue are reported separately but not held to 20, because the brief's own copy for those runs past 20 on most slides.
  - **No brief copy was cut.**
- **Slide 13:** the middle frame shows an avatar grid instead of `s12.png`. To use the screenshot, delete `avatarGrid` from that screen in `slides.ts`.
- **`s14.png`:** listed in the brief's assets but used nowhere.
- **Audio naming:** Lakshmi's five slide 10 lines use `lakshmi-01.mp3` to `lakshmi-05.mp3` in speaking order.
- **Proof slide:** step 0 shows the first stat.
- **Back navigation:** going back onto a slide lands on its last build step.
- **Sources:** each stat's source sits under that stat.
- **Not borrowed from Lokal:** their logo, wordmark, four-petal "K" mark, diamond motif, photography and product logos.

---

## 7. Assets the owner still has to supply

Drop the files into `public/`. Anything missing shows a soft placeholder with its filename. Play buttons and voice clips hide or skip themselves if a file is missing.

- **`public/illustrations/`** (flat sticker-style PNGs with thick dark outlines): `sunita-with-phone.png` (no longer used: slide 10 dropped it on 1 Dec), `owner.png`, `barber.png`, `electrician.png`, `plumber.png`
  - **Done:** `sunita.png` and `ramesh.png` (1 Dec, drawn by Claude from `tools/illustrations/*.svg`; replace them by dropping new PNGs with the same names).
  - **Done:** `lakshmi.png` and `gopal.png` (v16). They were cut from the owner's side-by-side namaste image: transparent background, edge pixels recoloured to the outline navy (#1F1446) so there's no white halo on coloured tiles, the enclosed white gaps (by Lakshmi's neck, the earrings) cleared, and the dark ground line under both figures cropped off so the busts sit flat on a tile or step. Each is 584×~834 px. To replace them, drop new PNGs with the same names; transparent busts cut flat at the bottom work best.
- **`public/screens/`:** `s01.jpg`–`s10.jpg` (seeker, real screens from the built app since v18), `s11.png` and `s13.png` (employer; no longer needed, as the employer slide was removed on 1 Dec). Frames use a 9:19.5 aspect ratio with `object-fit: cover`.
- **`public/audio/`** (made in ElevenLabs): `lakshmi-hello.mp3` and `gopal-hello.mp3` (slide 9), and `lakshmi-01.mp3`–`lakshmi-05.mp3` (slide 10)

How detection works:
- **Images:** `<img onError>` swaps in the placeholder, with results cached per path.
- **Audio:** a `HEAD` request that also checks for an `audio/*` content type, because the Vite dev server answers missing files with `index.html` and a 200.
- **Without clips:** on slide 10 the waveform still animates for roughly the time the line takes to say. Browser text-to-speech is never used.

---

## 8. Code map

```
src/slides.ts            ALL copy and notes (edit this). Emphasis with *asterisks*.
src/types.ts             Shape of each slide kind (cover, statement, personas, proof, solving,
                         assumptions, needs, approach, climax, flow, screens, metrics, close)
src/App.tsx              Stage scaling, keys, hash, notes panel, grid view, print deck, idle cursor
src/SlideView.tsx        Picks the layout per kind; footer with ticks; data-theme and data-mode
src/layouts/shared.ts    Mode type ('live' | 'static') and maxStep() per slide kind
src/layouts/Act1.tsx     Cover, Statement (with story beats), Personas, Proof
src/layouts/Act2.tsx     Solving, Assumptions, Needs
src/layouts/Act3.tsx     Approach, Flow, Screens (11 and 12), Metrics, Close
src/layouts/Climax.tsx   Slide 10: live chat (scrolls to keep the newest bubbles, fades old ones),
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
- **Print:** a hidden `.print-deck` always renders all 15 slides. `@media print` shows only that, with `@page { size: 1920px 1080px }`.

---

## 9. Open items and ideas (none started)

1. **Add the real illustrations, screens and audio,** then re-check every slide, especially 4, 8, 9 and 14, where the art is large.
2. **Colour tokens are now Lokal's.** Adjust them in `tokens.css` if the owner finds closer values (for example, the Lokal Jobs app's own colours).
3. **Review the ⚠️ items in section 6,** above all the 248 px display titles, the copy Claude wrote, and the screen captions.
4. **Check against Lokal's own decks if possible.** This brand study came from lokalapps.com only. Their app UI and pitch decks may differ: for example, how they set Indian-language type or use photography.
5. **Presenter view:** a separate window (for example, `P` opens `?presenter`, synced with `BroadcastChannel`) with notes, the next slide and a timer, so notes never show while screen sharing.
6. **Rehearse against the 6–8 minute runtime.** The notes panel's clock starts when it opens.
7. **Use or drop `s14.png`.**
8. **Small things:**
   - In the grid view, up and down arrows move by 4, ignoring the act rows.
   - Slides 4 and 12 leave a lot of air in the middle (deliberate, Widelab-style).
   - The visual-check scripts below aren't in the repo.

---

## 10. How it was verified (repeat after any change)

- `npm run build` (typecheck plus Vite build) and `npm run check` pass.
- In a cloud container, headless Chromium needs `chromium.launch({ proxy: { server: process.env.HTTPS_PROXY, bypass: 'localhost,127.0.0.1' } })` to reach Fontshare. Without it, Author doesn't load and you are checking the fallback font.
- **Fit check (Playwright, headless Chromium):**
  - Visit every slide at every build step, at 1920×1080 and 1280×720, after `document.fonts.ready`.
  - Flag any visible element outside the stage, any element whose content overflows its box, and anything overlapping the footer.
  - Bubbles inside slide 10's chat are checked against the chat window instead.
  - Result: no issues.
- **Print check:** `page.pdf({ preferCSSPageSize: true, printBackground: true })` gives **15 pages of 1440×810 pt** (1920×1080 px). Every element stays inside its `.print-page`.
- **Interaction check:**
  - The arrows, Space, `N`, `G` and `Enter` move through slides and steps and update the hash correctly.
  - `End` and further `→` presses stop at slide 15.
  - No console errors.
- **Audio and asset check:**
  - Done with a temporary test PNG and generated tones, then deleted.
  - The real image replaced its placeholder.
  - The play button appeared only for the clip that existed.
  - After clicking it, arrow keys still navigated. A real bug was fixed here: the button had swallowed key presses.
  - On the climax slide the waveform ran while the clip played and stopped when it ended.
- **Reduced motion:** with `reducedMotion: 'reduce'`, slide 10's phone doesn't move.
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

Some of it has been superseded; see section 6. Where this file and the brief disagree, this file describes the current state, and the owner decides. In particular, there's no swipe: people move between jobs with Next and Previous buttons, and "Up-down swipe needs no teaching" is no longer on the "still guessing" slide.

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
7. **Placeholders, not fake art.** Don't draw or generate the characters or app screens (the owner made one exception on 1 Dec: Sunita and Ramesh). Render a soft rounded placeholder showing the expected filename until the real file exists in `/public`.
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

Headline: Built to be heard and read.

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
