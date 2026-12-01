# Start here: Saathi

Saathi is a voice-first jobs app concept for blue- and grey-collar job seekers in small-town and village India. An illustrated guide, Lakshmi or Gopal, walks people through finding work, and saying "Haan" is the whole application. It's a **design case study** for a recruitment interview at Lokal (Tue 1 Dec 2026). It's an unofficial concept, not affiliated with Lokal, and every job in it is sample data.

This repo holds the interview deck (repo root), the working prototype of the seeker app (`app/`), and the case study's design iterations (`case-study/`).

## Read these, in this order

1. **This file.** It covers the state and the rules.
2. [`APP_HANDOFF.md`](APP_HANDOFF.md): the spec. Problem, evidence, people, flow, scripts and look. Its rule 2 ("English under the Hindi") was replaced by iteration 07.
3. [`APP_HANDOFF_2.md`](APP_HANDOFF_2.md): the build log. What's built, how, and **"What's left"**, which is the to-do list in order.
4. [`case-study/ITERATIONS.md`](case-study/ITERATIONS.md): every design change, with before and after screenshots in `case-study/iterations/`.
5. [`case-study/INTERVIEW_PREP.pdf`](case-study/INTERVIEW_PREP.pdf): interview coaching notes. Read this one only if you're helping with the interview.

## Where it stands (30 Nov 2026, late night, before the interview)

- **Branch:** `claude/gifted-meitner-0xorx1` (the default branch has only the deck). Repo: `github.com/bimanshu/Lokal`.
- **Everything from 30 Nov is committed and pushed** to `claude/gifted-meitner-0xorx1`, except the interview prep notes, which `.gitignore` keeps on the owner's Mac (rule 5).
- **Live app:** https://saathi-three-flax.vercel.app (Vercel project `saathi`). It doesn't deploy on push; to redeploy, run `npx vercel deploy --prod` in `app/`.
- **Live deck:** https://saathi-deck-iota.vercel.app (Vercel project `saathi-deck`). It's deployed from the repo root with `npx vercel deploy --prod`. `.vercelignore` leaves out `app/` and `case-study/`, so the private prep notes are never uploaded.
- **Deck (v18, `HANDOFF.md`):** it matches the app as built. Slide 11 shows the real flow with no voice intro, slide 12 has ten real screenshots, the new slide 13 shows four before → after iterations, and slide 15 has the new metrics. 16 slides then; 15 since 1 Dec, when the Lakshmi meets Sunita slide was removed. `npm run check` passes.
- **Mic fixes:** heard words now count without a final mark (Safari), blocked or refused speech falls back to tapping, and "mahila"/"purush" in English letters match. Tested with a fake recogniser (`tools/mictest.cjs`); not yet confirmed on a real phone.
- **Tools:** the scripts behind the screenshots, recordings and checks are in `tools/` (see `tools/README.md`).
- **Built:** the full seeker flow, plus these iterations:
  - 01: Haan plus a phone number is the whole application, and proof of skill is optional, afterwards.
  - 03: people are told they can pick more than one skill or place.
  - 04: a shelf of matching jobs first, then one full-screen card at a time.
  - 05: Hindi and Gujarati.
  - 07: one language on screen at a time, with English added as a third.
  - 08, first pass: visual polish after Duolingo. Chunky controls, picked states in the guide's colour, the guide on her own tile, a progress bar, a celebrating congratulations screen. Visual changes only.
  - 09: the shelf is two columns of tall photo cards (Pinterest-like). The list of rows was discarded because it also felt a little overwhelming.
  - 10: the language switch floats in the middle, just above the main button.
  - 11: "Change places" and "Add work" sit in the shelf's sticky bottom bar.
  - 15 (1 Dec): a ⋯ at the end of the language switch opens more languages, each in its own script; the ones beyond हिंदी, ગુજરાતી and English are a demo marked "coming soon". Hindi and English stay in view on every screen as a way back.
  - On a laptop, the app shows inside an Android phone frame, for presenting. On a phone it's full screen.
- **Built 1 Dec:** 12 and 14, sign in or create an account after the first Haan, with a phone number and a 4-digit PIN (`app/src/screens/SignIn.tsx`; accounts stay in the browser, as there's no server yet).
- **Built 1 Dec:** 17, subtitles fill from grey to black as the guide speaks (`app/src/components/Spoken.tsx`).
- **Built 1 Dec:** 13, turn the guide off with "मैं खुद कर लूँगी · I'll do it myself" under her bubble (from the age question on) or "Off" in settings; her face waits in the top bar and one tap brings her back (`app/src/lib/guide.ts`, `GuideAvatar` in `app/src/components/Stage.tsx`). Its new line, `guide_off`, isn't recorded yet.
- **Sound fix, 1 Dec:** on the live app the guide was sometimes silent, mostly on iPhones. Two causes, both fixed: the service worker answered the audio player's byte-range requests with the whole cached file, which Safari won't play (fixed with a 206 first, then the service worker was retired the same day, because Safari also hung on loading after the update: `app/public/sw.js` now only removes itself and its caches, and `main.tsx` unregisters any left; recordings are still cached by the browser, immutable for a year); and "Carry on" after a reload played nothing in the tap, so the first tap anywhere now unlocks sound (`unlock()` in `app/src/lib/voice.ts`). Still silent until recorded: 16 English lines (the PIN lines, the Next/Previous tip and `guide_off`).
- **Planned, not built:** 02 (the guide says the person's name aloud) and 06 (change any detail later from settings). 12–14 are on the deck's user-flow slide (11).
- **Next, in order:**
  1. The owner tries the live app on their phone in Safari or Chrome, and reports the mic and narration.
  2. The owner's design notes, possibly through **Agentation**, a dev-only toolbar at the bottom right when running `npm run dev`.
  3. A small fix the owner was offered: on the skills screen, the greyed "कोई काम चुनिए" button wraps onto two lines beside the wide बोलिए button.
  4. Then "What's left" in `APP_HANDOFF_2.md`: Gujarati recordings after a native speaker's review, iterations 02 and 06, and testing on a real low-end phone.
- **Voices:** Hindi and English are fully recorded, in both guides' voices (the last 135 lines on 30 Nov). Gujarati (119 lines) is silent until it's recorded and reviewed: run `node app/scripts/voice-batches.ts --missing`. The owner also wants Lakshmi re-voiced with the ElevenLabs voice Anika (`jUjRbhZWoMK4aDciW36V`).

## Run it

```bash
cd app
npm install
npm run dev
```

It serves on the local network as well, so a phone on the same Wi-Fi can open it. On the owner's Mac it runs on port 5190 (other apps use 5173 and 5174), set in `../.claude/launch.json` in the parent folder. Voice input needs Chrome, on `https://` or `localhost`. `npm run build` type-checks and builds.

## Rules for working on it

1. **Log every design change for the case study.** Before changing a screen, capture "before" screenshots at 375×812 into `case-study/iterations/<nn>-<name>/before/`. Then add an entry to `case-study/ITERATIONS.md` (before, after, why, status) and "after" screenshots. The people reading the case study should see how the design moved, not just where it ended.
2. **One language on screen at a time.** Never bring back an English line under the Hindi; the owner rejected that. Every new piece of text needs all three languages, `t('हिंदी', 'ગુજરાતી', 'English')` (from `useT()`), and every new choice needs `hi`, `gu` and `en`.
3. **Never play a recording under new words.** When a spoken line's wording changes, bump its `v` in `src/data/script.ts`, so the new recording is `{id}.v{n}.mp3` and the old one stays as the "before". Record when the words are final, in one session.
4. **The spec's rules (APP_HANDOFF section 0) still hold:**
   - voice first, never voice only;
   - pictures, not forms, and ₹ in digits;
   - the guide matches the person, who can switch in one tap;
   - phone owners only;
   - say "low literacy" or "prefers voice", never "illiterate";
   - unofficial and not affiliated with Lokal;
   - numbers need sources, and sample jobs are labelled as sample data.
5. **Commit and push only when the owner asks.** The GitHub repo (`bimanshu/Lokal`) is **public**, so anything pushed is visible to anyone.
   - `case-study/INTERVIEW_PREP.md` and `.pdf` are private interview coaching notes. The owner chose to keep them out of the repo, so `.gitignore` lists `case-study/INTERVIEW_PREP.*`. Never force-add them.
   - Use `claude/gifted-meitner-0xorx1`, the app's branch.
   - Don't deploy or publish anything without the owner's go-ahead.

   Also ask the owner before spending ElevenLabs credits, adding a dependency, or installing tools (ffmpeg is needed for `split-voice.ts` and isn't on the owner's Mac).
6. **Ignore `~/Downloads/CLAUDE.md`.** It's the brief for a different project (EUCLID.AI), and it only loads because this folder sits inside Downloads.
7. **Use the `/better-*` and `/emil-*` skills** for interface work. The owner asked for warm, welcoming and beautiful, within the deck's Lokal-inspired tokens.
