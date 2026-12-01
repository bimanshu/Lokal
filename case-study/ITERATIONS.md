# Saathi: iterations for the case study

Each change to the seeker flow is logged here with what it was before, what it became, and why, so the case study can show how the design moved. Screenshots are kept in `iterations/<nn>-<name>/before/` and `after/`.

**Recordings:** every line whose words changed got a new file name (`{id}.v2.mp3`), so the old recording is kept as the "before" and never plays under new words. Until the new lines and the Gujarati are recorded, those lines show as captions and stay silent. `node app/scripts/voice-batches.ts --missing` lists exactly what to record: 135 lines, about 10,200 characters, on 30 Nov 2026.

The baseline is the build in commit `85c6d2c` (branch `claude/gifted-meitner-0xorx1`, 30 Nov 2026). Checking out that commit and running the app recreates any "before" screen at full resolution.

---

## 00 · A guide, not a voice logo (before the build)

**Status:** decided by the owner at the concept stage, before the first build. Screenshots in `iterations/00-voice-logo-to-guide/`. The "before" is recreated for the case study: the same screen today, with the guide's tile swapped for a pulsing voice logo, since the concept never had its own screens.

**Before:** the voice was going to be a logo that moves while it talks, like a voice assistant: the Saathi mark (a speech bubble with three dots) pulsing with sound bars.

**After:** an illustrated guide does the talking: Lakshmi (a sakhi) or Gopal (a mitra), on every screen, with her speech bubble beside her.

**Why** (the owner's reasoning): when people here look for work, they lean on someone they rely on: a son, a daughter, a brother, a sister, a mother, a father. That person is the friend in the city the deck talks about. A moving logo can talk, but it doesn't feel like someone you can rely on. A face, with a name and a voice, builds the warmth and trust a logo can't, and makes the app feel like help from a person, not a machine.

**What it led to:**

- Gender picks the guide (Lakshmi for women, Gopal for men), and anyone can switch in one tap.
- Both are clearly illustrated, so nobody mistakes them for a real person.
- The deck's "To test" list keeps "People trust an illustrated guide", because this is still a guess to test with people.

---

## 01 · Haan is the whole application

**Status:** built on 30 Nov 2026. Screenshots in `iterations/01-haan-flow/after/`.

**Before** (commit `85c6d2c`, screenshots in `iterations/01-haan-flow/before/`):

1. Job card → **हाँ Haan**
2. Phone number (first Haan only)
3. "Have you done this work before?"
   - **Yes:** photo, short video, or say where you worked. "Not now, continue" skips it.
   - **No:** "How did you learn this work?" **No way to skip:** the person has to speak or type an answer.
4. Congratulations
5. How should the employer reach you? (first time only)
6. Next card

So after Haan there were up to four more steps before the congratulations.

**After (proposed):**

1. Job card → **हाँ Haan**
2. Phone number (first Haan only)
3. **Congratulations:** the application is complete here.
4. How should the employer reach you? (first time only)
5. **Make your Haan stronger (optional):** proof of skill, which can be skipped on every path, including "I haven't done this before".
6. Next card

**Why:**

- The deck promises that "saying Haan is the whole application". The old flow broke that promise.
- Proof of skill mostly serves the employer, by giving them stronger candidates to choose from. The seeker should never have to get past a step the employer put there, so it becomes optional and comes after the application is done.
- On the "No" path someone who prefers voice, on a phone with no speech recognition, had to type before they could carry on. That's a dead end for the people Saathi is built for.
- Proof of skill doesn't reduce no-shows: having the skill and turning up are different things. No-shows go down with a confirmed time, reminders and short distances, which belong to "how to reach you" and what comes after (open decision 6).
- "Adding proof increases your chances" is only shown to the seeker once the employer side actually puts Haans with proof at the top of the list.

**Where it came from:** a product review of the built flow on 30 Nov 2026, plus a walk-through of the running app that found the missing skip on the "No" path.

**As built:**

- Haan, plus the phone number the first time, completes the application and goes straight to the congratulations. Later Haans skip the phone step.
- The proof screen is marked **"ज़रूरी नहीं · Optional"** and has **"अभी नहीं, आगे बढ़ें · Skip for now"** on every path, including "No, I haven't".
- The guide introduces it with a new line: "चाहें तो काम देने वाले को अपने काम के बारे में थोड़ा और बताइए।" ("If you like, tell the employer a little more about your work.") It deliberately doesn't promise better chances (see Why).
- After proof, or a skip, the person returns to the jobs shelf (04), where the guide asks "अब अगली नौकरी देखें?" and the job they applied for is marked "हाँ कहा".

---

## 02 · Lakshmi says your name

**Status:** planned by the owner, not built yet.

**Before:** every spoken line is pre-recorded, so the guide never says the person's name. The name only appears on screen ("बधाई हो, Sunita जी!").

**After:** the guide addresses the person by name, as a friend would.

**Trade-offs to settle while building it:**

- Saying a name out loud needs speech generated on the spot, so it costs money per person, adds a delay, needs a data connection, and has to fall back to the recorded line when there's no connection.
- The voice has to say real names correctly, such as Phoolmati and Bhagwanti, not only Sunita. A friend who gets your name wrong feels less like a friend than one who never says it. Check pronunciation before shipping.
- The generated name has to sound like the same voice as the recorded lines around it.

---

## 03 · Tell people they can pick more than one

**Status:** built on 30 Nov 2026. The new spoken lines still need recording. Screenshots in `iterations/03-choose-more-than-one/after/`.

**Found by:** the owner, while testing the app on 30 Nov 2026.

**Before** (commit `85c6d2c`, screenshots in `iterations/03-choose-more-than-one/before/`):

The skill tiles and place options already allow several picks, but nothing tells the person so, and the words point the other way:

- **Skills:** "आप कौन-सा काम जानती हैं? … नीचे तस्वीर चुनिए।" ("Which work do you know? … pick *a* picture below.") Both "कौन-सा" and "तस्वीर" are singular.
- **Places:** "घर के पास, अपने शहर में, **या** किसी दूसरे शहर में?" ("Near home, in your town, **or** in another city?") The "or" reads as "choose one".
- The only hint is "Pick at least one" on the disabled button, which is in English only and disappears after the first pick. Someone who prefers voice and Hindi gets no hint at all.

So someone who knows tailoring *and* cooking picks one, sees fewer jobs, and never learns they could have picked both.

**After (proposed):**

- **Spoken and shown:** the guide's question says it, in listener-neutral Hindi so it works for any listener. For example:
  - Skills: "जो-जो काम आता है, सब चुनिए।" ("Pick all the work you know.")
  - Places: "जहाँ-जहाँ काम करना ठीक लगे, सब चुनिए।" ("Pick every place that works for you.")
  - A native speaker reviews the wording before it's recorded.
- **A short line under the question,** shown the whole time the screen is open, not only before the first pick: "एक से ज़्यादा चुन सकते हैं · You can pick more than one" (wording to be reviewed).
- **The button counts the picks,** for example "आगे बढ़ें · 2 चुने" / "Continue · 2 picked", so each extra tap visibly adds up.

**Cost:** the spoken skills and places lines change, so `skills_n/w/m` and `places_n/w/m` have to be re-recorded for both guides: 6 lines each. Do Lakshmi's together with her move to the new voice, and record Gopal's 6 in his existing voice.

**Why:** rule 1 says every step works by speaking or tapping, and a choice nobody knows about only works for people who stumble on it. Fewer skills picked means fewer jobs shown, which lowers the Haan rate in the first session, the main metric.

**As built:**

- **Spoken:** the questions use the plural that Hindi speakers use naturally. "आप कौन-कौन से काम जानती हैं? … नीचे की तस्वीरों में से सब चुनिए।" ("Which kinds of work… pick all"), and "आप कहाँ-कहाँ काम करना चाहेंगी? … जितनी जगहें ठीक लगें, सब चुनिए।" The "or" between the places is gone.
- **Shown:** a line under the question the whole time, with two overlapping "picked" checks: **"जितने चाहें, उतने चुनिए · Pick as many as you like"**.
- **Counted:** the button reads "आगे बढ़ें · 2 चुने / Continue · 2 picked" and "नौकरियाँ देखें · 2 चुनीं / See jobs · 2 picked". Before the first pick it says "कोई काम चुनिए" / "कोई जगह चुनिए" in Hindi as well, not only in English.

---

## 04 · A shelf of jobs first, then one card at a time

**Status:** built on 30 Nov 2026. The shelf's spoken line still needs recording. Screenshots in `iterations/04-shelf-then-cards/after/`.

**Later:** the shelf's list of rows was discarded in **09**: to the owner it also felt a little overwhelming. The idea stays (all the matching jobs in one place, then one full card to decide on); only the layout changed, to two columns of tall cards.

**Before** (commit `85c6d2c`, screenshots in `iterations/04-shelf-then-cards/before/`):

- After the places step, the person goes straight into **one full-screen job card at a time** ("1 / 3").
- **Na removes the job for good.** There's no way back to a job they passed.
- There's no overview of the jobs that matched. The only list appears at the very end and shows just the jobs they said Haan to.

**After (decided):**

1. **The shelf:** all the jobs that match their work and places, in one scrollable list. The guide says how many she found.
2. **Tap a job** to open it as a full-screen **card**: the photo, details, Haan and Na, as before.
3. **Next and Previous buttons on the card** go to the next / previous job. Moving between jobs is separate from deciding.
4. **Back** returns to the shelf, to the same place in the list.

**Why:**

- One job at a time takes too long when someone wants to see everything on offer.
- Every Na in a one-way stream is a likely drop-off point: if the next card doesn't appeal, the person leaves. A shelf always shows what's left, so a Na isn't a dead end. This is a hypothesis; the Na and exit rates per card will show whether it holds.
- It matches why Saathi is an app and not a WhatsApp chat: one place to explore all the options. The old design moved in one direction only, like a chat.
- Opening a job still gives the single full-screen card, so the decision itself stays one job at a time, which keeps it easy.

**How the shelf avoids overload (decided):** overload was the reason for choosing a stream in the first place, so the shelf is designed to be read without reading.

- **Each row** has a photo of the workplace, a picture icon for the type of work, the pay in big digits, distance and hours as icons, and a Verified mark.
- **At most five or six rows** when the shelf opens.
- **The guide introduces the shelf** with one line. The owner's draft: "ये रहे कुछ कार्ड आपके स्किल्स और लोकेशन के बेसिस पे। कोई भी चुनिए, और मैं अधिक जानकारी दे सकती हूँ।" ("Here are some jobs based on your skills and location. Pick any one and I can tell you more.")
  - It needs a Gopal version ("दे सकता हूँ").
  - "अधिक जानकारी" is formal, written Hindi. A friend would say something like "उसके बारे में पूरा बताऊँगी". A native speaker should review it.
  - How many jobs there are, and which is nearest, are shown on screen rather than spoken, because the recorded lines contain no numbers (see 02 for what spoken numbers and names would cost).
- **No reading aloud on the shelf itself.** Tapping a row opens the full card, and the guide reads that job there.

**To settle while building it:**

- **What Na means now.** Proposed: Na means "not for me". It hides the job from the shelf and opens the next card, so the decision signal is kept. Next and Previous only move between jobs and record nothing.
- **Metrics change meaning.** "Haan rate per card shown" turns into how many jobs are opened from the shelf, and Haans per opened job. The main metric, at least one Haan in the first session, stays the same.
- **The new shelf line** has to be recorded for both guides, so batch it with the other re-recordings (03 and Lakshmi's new voice).

**As built:**

- **The shelf** shows "3 नौकरियाँ मिलीं · 3 jobs found" and one row per job: photo, the work as a picture in the photo's corner, pay in big digits, distance and hours as icons, and the Verified mark. The nearest job is tagged "सबसे पास". Six rows show at first, then "See n more".
- **Jobs the person said Haan to stay on the shelf,** marked "✓ हाँ कहा", so the shelf really is one place for all their options. Jobs they said Na to leave it. This changes recommendation rule 4 in APP_HANDOFF section 10, which used to hide every answered job.
- **"Change places / Add work" moved from the bottom bar to the end of the list.** The shelf's main action is opening a job, so its bottom bar holds only the language chip. With the buttons in the bar, only two rows fitted on a 375×812 phone; now three fit.
- **The card:** Next and Previous buttons on the photo go to the next job and the one before; after reading the first job, the guide tells the person about them. The card slides in from the side it came from. "2 / 3" shows its place on the shelf. Back returns to the shelf.
- **Na means "not for me":** the job leaves the shelf, the next one opens, and the guide says "कोई बात नहीं। यह रही अगली नौकरी।". A job already applied for shows "आपने हाँ कहा · You said Haan" and a "Next job" button instead of Haan and Na.

---

## 05 · Change language in one tap, from any screen

**Status:** built on 30 Nov 2026 with Hindi and Gujarati. The Gujarati is silent until it's recorded, and needs a native speaker's review. Screenshots in `iterations/05-language-button/after/`.

**Before** (commit `85c6d2c`, screenshots in `iterations/05-language-button/before/`):

- The language is fixed: the guide speaks Hindi, an English caption sits under it, and speech recognition listens for Hindi.
- There's no way to change it anywhere, not even in the settings sheet.

**After (decided):**

- **One language button, on every screen,** in the bottom bar alongside the main buttons. It isn't hidden in a menu.
- **One tap** changes the guide's voice, the captions and the language the mic listens for.

**Why:**

- Saathi is for people who aren't comfortable with apps, whether or not they can read. For them, the wrong language is the first wall, and a setting tucked inside a menu might as well not exist.
- It follows the same rule as the mic and the picture choices: everything a person needs is on the screen, one tap away.

**To settle while building it:**

- **Mis-taps in the bottom bar.** That bar holds each screen's one main action (the mic, Haan, Continue), right under the thumb. A stray tap on the language button mid-flow would switch everything, for exactly the people least able to find their way back. Keep the button small and to the side, away from the main action, and make switching easy to undo: for example, after a tap the guide asks in the new language, with one tap to go back.
- **Languages: Hindi and Gujarati** (decided 30 Nov 2026). Gujarati fits the sample jobs and cities already in the app (Ahmedabad, Surat) and the owner's own city (Vadodara). Nothing about the jobs needs to move. Adding it means:
  - **Every line in Gujarati:** the guide's script, the skill, place and contact labels, and each job's spoken line, all reviewed by a native Gujarati speaker before recording.
  - **Both guides' voices in Gujarati,** about 7,700 characters per take. Decide whether Lakshmi and Gopal keep the same voice, speaking Gujarati through ElevenLabs' multilingual model so the character stays the same person, or get a native Gujarati voice each. Try a few lines in the same voice first, and only switch if it sounds non-native.
  - **The mic listens in Gujarati** (`gu-IN` in Chrome), and the number reading handles Gujarati number words for age, phone and distance, as it already does for Hindi.
  - **A font for Gujarati script.** Hind covers only Devanagari. Hind Vadodara is the same family's Gujarati cut (ITF), so both scripts would look like one family. That's a new font package to add.
  - **Money stays in 0–9 digits** (₹9,000), not Gujarati digits, as Gujarati apps and papers mostly do for prices. This keeps rule 3 the same in both languages.
- **The second line under each caption.** Today it's Hindi large with English small underneath. With another language chosen, what goes underneath: Hindi, English, or nothing?
- **The default.** Start in the phone's own language when there's a recording for it, and remember the choice between visits.

---

**As built:**

- **The chip** names the other language in its own script ("ગુજરાતી" / "हिंदी") next to a round glyph (ગ / अ). One tap switches everything: words, the guide's voice, the mic (`gu-IN`) and number reading. Tapping it again switches back.
- **Where it sits:** on every screen it has its own row at the top of the bottom bar, at the left, away from the main button. The welcome screen has it just above Start. Settings also has a "भाषा · Language" choice.
- **First version, and why it changed:** the chip first floated just above the bottom bar. On the gender screen it then sat on top of "Prefer not to say", which is exactly the mis-tap risk noted above. It moved into the bar. The bar got taller as a result, so the job photo was shortened (52% → 45% of the screen height) to keep pay, distance and hours visible. On phones under 880px tall, the two guides and the gender answers also got a little smaller, so all three answers stay in view.
- **Switching mid-screen** repeats the current question, or the job being read, in the new language, so the switch is heard straight away.
- **English stayed as the second line** in both languages (removed in 07). Money stays in 0–9 digits.
- **Gujarati forms of address:** the congratulations say "અભિનંદન, Sunita બેન!" (or ભાઈ), the way people speak in Gujarat, instead of Hindi's "जी".
- **Defaults:** the app starts in Gujarati when the phone's language is Gujarati, otherwise Hindi. "Delete my details" keeps the language, because it's a preference, not personal data.
- **Font:** Hind Vadodara for Gujarati, the same family as Hind (added as `@fontsource/hind-vadodara`, OFL).

---

## 06 · Change any detail you've given, at any time

**Status:** planned by the owner on 30 Nov 2026 (raised during interview prep), not built yet.

**Before** (current build, screenshots in `iterations/06-change-your-details/before/`):

- **The settings sheet** ("आपकी जानकारी · Your details") shows name, age, phone and skills as read-only text. Nothing there can be changed. Places, gender and how to be reached aren't shown at all.
- **Where things can be changed today:**
  - **Name, age, phone:** only through the readback chip ("बदलें") while the question is being asked. After that, the only way back is pressing Back repeatedly through the screens, which nobody would find.
  - **Skills and places:** "Add work" and "Change places", under the job list (iteration 04) and on the "no more jobs" screen.
  - **Age:** also "Change my age" on the under-18 screen.
  - **Gender:** can't be changed. Switching the guide in settings doesn't change it, so the listener forms (जानती/जानते) stay as first answered.
  - **How to be reached:** can't be changed.

**After (proposed):**

- **Each detail in the settings sheet becomes a row** (name, age, phone, gender, skills, places, how to be reached), each with a **"बदलें · Change"** button.
- **Change reopens just that one question,** on the same speak-or-tap screen, then **returns the person to where they were** (the shelf, a card, wherever they opened settings from), not through the rest of onboarding.
- **Changing skills or places refreshes the job list** (iteration 04), and the guide says what changed, for example how many jobs fit now.

**Why:**

- People make mistakes and change their minds: a misheard name, a new phone, a new skill, being ready to move to a city. A friend lets you correct what you said. A form that locks your answers doesn't.
- It lowers the cost of asking before showing any jobs: six answers and about 32 seconds before the first job weigh less if any answer can be fixed later in one tap.
- Settings already change the guide and the language in one tap. The person's own answers deserve the same.

**To settle while building it:**

- **Phone:** Haans already sent carry the old number. Do employers get the new one for past Haans, or only for future ones? Tell the person which, in the guide's words.
- **Age:** editing it is an easy way past the under-18 gate. Age is self-reported anyway, so it's no weaker than asking up front, but the case study should say so plainly instead of implying the gate is a safeguard.
- **Gender:** changing it changes the listener forms and could re-suggest a guide. Don't switch the guide automatically: the person may have chosen theirs.
- **Places in the sheet:** show them as the same pictures (home, auto, train) with the radius or cities, not as text.
- **Haans already sent:** changing skills or places doesn't withdraw them. They stay marked on the job list.

---

## 07 · One language on screen at a time, and English as a choice

**Status:** built on 30 Nov 2026. English is silent until it's recorded. Screenshots in `iterations/07-one-language/`.

**Before** (screenshots in `before/`):

- Every line came in two languages: the chosen one large, and English small underneath (APP_HANDOFF rule 2: "Hindi first, English under it"). That applied to buttons, the guide's bubble, every picture label, hints, facts on the job card, badges and settings.
- The language chip switched between Hindi and Gujarati only.

**After:**

- **Only the chosen language is on screen.** The English second line is gone everywhere. Buttons, labels, hints, the job card, badges, the "sample data" notes and settings all speak one language.
- **English is now one of the languages,** alongside हिंदी and ગુજરાતી, with its own words throughout: the guide's lines, the labels, the jobs, and the "unofficial concept, not affiliated with Lokal, sample data" note.
- **The chip became a three-way switch,** "हिंदी | ગુજરાતી | English", each written in its own script and each one tap away. It's the same switch in every bottom bar, on the welcome screen and in settings.
- **Words that only existed in English now exist in every language,** for example the place hints ("पैदल / बस या ऑटो से / शहर बदलने को तैयार"), "AI से बनी फ़ोटो", "शिकायत करें", and the delete warning.
- **Type:** in English the page uses Author, the Latin face, and the big labels are about 10% smaller than in Hindi or Gujarati (APP_HANDOFF section 11's "Hindi runs about 10% larger"). That lets "Yes, that's right" fit on one line.
- **The default** stays Gujarati on a Gujarati phone and Hindi otherwise, never English. Most phones in India ship set to English whatever their owner reads.

**Why:**

- The owner's call: two languages at once is noise. People pick their language, and everything should then be in it.
- With one line per label, every button, tile and row is shorter and calmer, and more of the screen goes to the content: more skill tiles fit, and job cards read in one line per fact.
- English as a choice keeps the prototype readable by anyone who doesn't read Hindi or Gujarati, including an interview panel, and keeps the disclaimer readable for them.

**Cost:** every guide line, label and job now needs recording in English too, in both voices. `voice-batches.ts --missing` now lists 254 lines, about 17,800 characters, across the changed Hindi lines, Gujarati and English.

**Not done yet:** labels read by screen readers (`aria-label`s) are still in English in every language.

---

## 08 · Visual polish, after Duolingo

**Status:** built on 30 Nov 2026. Visual changes only: the flow, the behaviour and every word stay the same. Screenshots of all 17 screens are in `iterations/08-visual-polish/before/` and `after/` (Hindi), plus `after/english/` and two screens in `after/gujarati/`.

**Found by:** the owner, looking at the built app: "our app looks too mid." The owner picked Duolingo as the reference, because it does what Saathi needs: a friendly guide character who asks one thing at a time, for people who aren't experts.

**References (Mobbin, Duolingo iOS):** the [onboarding flow](https://mobbin.com/flows/b0b4f93f-5637-46ec-9d77-49ecda6b991d) (guide plus speech bubble, outlined answers, one big button), [picture choices](https://mobbin.com/screens/e7b65408-549c-4369-8c6d-6f7c97b2bfc8), the [lesson-complete celebration](https://mobbin.com/screens/fe966528-929c-475b-b917-9b342e3868a5) and the [correct-answer banner](https://mobbin.com/screens/ef9d6413-1e91-4f2c-8317-25d63ceee5bf). Saathi borrows Duolingo's patterns, not its look. It keeps Lokal's colours and its own guides, and copies no Duolingo art, colours or type.

**Before** (`before/`):

- Flat, pill-shaped buttons and soft-shadowed white cards on grey, so nothing looked pressable or picked with any confidence.
- A large peach panel at the top of every screen, with the guide small inside it.
- Progress as four small dots.
- The mic as a round button with its word underneath, so it read as an icon, not the main action.
- A congratulations screen that was the same peach panel with a tick.
- On the job card, the guide's face in the top bar was cropped to just her hair.

**After** (`after/`):

- **Chunky controls.** Every button, card and tile has a 2px edge and a solid 4px lip underneath, and pressing pushes it down into the lip. The primary button is Lokal yellow with a darker yellow lip. Corners are 16px instead of pills.
- **Picked means the guide's colour.** A picked tile, place, chip or readback takes the guide's tint, edge and text colour, with a check that pops in: orange for Lakshmi, purple for Gopal. Colour is never the only cue, because the check stays.
- **White screens.** #F4F4F4 is now the well colour: the progress track, the language switch and disabled buttons.
- **The guide on their own tile, beside a bordered bubble** with a tail, in place of the full-width panel. The replay button is a speaker in the guide's colour. With both guides on screen, the bubble's tail points at whoever is talking.
- **A thick progress bar** with a light streak along the top, in place of the dots. The newest part grows in when a question opens, and the bar is never full while a question is still open.
- **The mic is a wide "बोलिए" button** with the mic icon inside, like Duolingo's "Tap to speak". "लिखें" sits beside it as a chunky button. Where picking is the main way to answer (skills, places, proof), the mic is a square button beside Continue. While listening, it turns the guide's colour and a ring breathes out from it.
- **Haan and Na carry a tick and a cross**, so the choice reads without the word.
- **Congratulations celebrate.** The guide is on a big tile with sparkles and the green seal on its corner, and the title is in the guide's colour. The job they said Haan to shows as three tiles in Lokal's spectrum: pay (yellow), where (magenta) and hours (purple). The tiles are labelled by icons, so no new words were needed. The guide, the words and the tiles enter 100ms apart, and the sparkles twinkle three times and stop.
- **Welcome** is full-bleed Lokal yellow, like a splash screen, with a bolder wordmark and bigger guides.
- **Type is bolder:** buttons, labels and titles are at 700. The font files are the bold cuts of Hind and Hind Vadodara (already installed) and Author's bold, from the same Fontshare link.

**Why:**

- Saathi is for people who aren't comfortable with apps. A button that looks pressable and a card that looks picked carry meaning without reading, which is the same job the pictures and the voice do.
- The guide is the product's warmth, and the peach panel had made her small. On her own tile beside the bubble she's the clear speaker, and the question gets more room.
- Saying Haan is the moment Saathi exists for, and the old congratulations didn't feel like one. The tiles also show, in pictures and numbers, what the person just said yes to.

**Accessibility and motion, checked:**

- **Contrast**, measured:

  | Pair | Ratio |
  |---|---|
  | Picked text on Lakshmi's tint, `#B23E00` on `#FFEDE2` | 5.2:1 |
  | Picked text on Gopal's tint, `#6500AA` on `#F3E9FA` | 8.4:1 |
  | The title in Lakshmi's colour, `#D64B00` on white | 4.3:1 (it's large text) |
  | White on the magenta tile band | 5.7:1 |
  | White on the purple tile band | 9.8:1 |
  | A disabled button's words, `#6B6B6B` on the well | 4.9:1, so "Pick at least one" still reads |

  Text fields keep their darker 3.4:1 edge.
- **Reduced motion:** the press, the check pop, the progress growth, the celebration entrance and the sparkles all sit behind `prefers-reduced-motion`.
- **Screen readers:** the progress bar is a `progressbar` with its value, and the recap tiles are one labelled image.

**Not verified:**

- The listening state, which can't be triggered in a headless browser.
- Everything on a real phone.
- Gujarati beyond two screens (skills and the job card).
- The owner's Agentation notes, which haven't arrived yet. This pass was done without them.

---

## 09 · Two columns of tall cards instead of the shelf's rows

**Status:** built on 30 Nov 2026. Visual change only: the same jobs, in the same order, still open the same full card. Screenshots in `iterations/09-two-column-cards/before/` and `after/` (Hindi, plus one in English).

**Discarded:** the shelf as a list of rows (04, restyled in 08). In the owner's words, it "also felt a little overwhelming". The one-card-at-a-time stream it replaced was overwhelming in its own way, and so was a list where each row packed a small photo, the pay, the work, the distance and the hours side by side.

**Before** (`before/`): one job per row, with a small square photo on the left. Beside it were the pay, the work, the distance, the hours, the Verified mark and the Nearest tag: seven things to read per row, at three rows a screen.

**After** (`after/`), a Pinterest-like grid:

- **Two columns of tall cards.** Each is a 3:4 photo of the workplace with three lines under it: the pay in big digits, the work, and how far. The photo carries the type-of-work picture, the Verified mark and the Nearest or Applied tag. The first screen shows two whole cards, and the next one peeks in below to show there's more.
- **The two cards in a row line up** and share a height, so the photos sit side by side. A first version had the right column sitting lower, like a Pinterest wall; the owner asked for the rows aligned instead. The order doesn't change (left, right, left, right), so a screen reader still hears the nearest job first.
- **The hours moved to the full card.** It shows them, and the guide reads them out when the job opens.

**Why:**

- The photo is what someone who prefers pictures can read at a glance, so it gets most of the card, as on Pinterest and in reels.
- Fewer things per card, and fewer cards a screen, means less to take in at once. Each tap still opens one full card to decide on, so deciding stays one job at a time.

**To watch:** how many jobs people open from the shelf, against the list it replaced. Two cards a screen means more scrolling to reach the sixth job.

---

## 10 · The language switch floats in the middle, above the main button

**Status:** built on 30 Nov 2026. Visual change only. Screenshots in `iterations/10-language-switch-floats/before/` and `after/`.

**Asked for by:** the owner: "keep the language chooser in the middle, floating above the button but outside the card, just above it."

**Before** (`before/`): the switch had its own row inside the bottom bar, pushed to the left, sharing the bar's white band with the main button.

**After** (`after/`):

- **Centred** and floating 12px above the bottom bar, as a white pill with a soft shadow and a 2px edge. It's outside the bar, directly above the main button.
- **On the shelf,** which has no main button, there's no bar at all: the switch floats near the bottom of the screen, over the cards.
- **On welcome,** it's centred above Start.
- **Space:** every screen keeps room below its content for the switch, so the last answer can always be scrolled clear of it.

**Why:** in the middle, it reads as part of the screen's controls rather than a stray chip in a corner, and it's in reach of either thumb.

**Kept in mind from 05:** 05's first version floated above the bar and sat on top of "Prefer not to say". This time the switch sits above the bar's edge, not over the answers, and the gender screen's three answers stay clear of it on a 375×812 phone. The gap above the main button is 12px. Each option's tap area reaches 5px beyond it, which leaves 7px between the switch and the button. Watch for mis-taps between them in the first tests.

---

## 11 · "Change places" and "Add work" in the sticky bottom bar

**Status:** built on 30 Nov 2026. Visual change only. Screenshots in `iterations/11-sticky-shelf-buttons/before/` and `after/`, each with the first screen and the whole page.

**Asked for by:** the owner: "why are these not sticky buttons like the rest of the screens?"

**Before** (`before/`):
- **Placement:** "Change places" and "Add work" sat at the end of the shelf, under "For more jobs", and scrolled away with the cards.
- **Where it came from:** iteration 04 put them there. The shelf was a list of rows then, and with the buttons in the bar only two rows fitted on a 375×812 phone.

**After** (`after/`):
- **Placement:** both buttons are in the bottom bar, sticky, side by side, as every other screen's buttons are.
- **Language switch:** it floats above them (10).
- **The "For more jobs" label is gone.** The two buttons say what they do.

**Why:**
- **One pattern everywhere:** every screen keeps its actions in the same place, at the bottom, so nobody has to scroll to find them.
- **The space problem is gone:** two columns of cards (09) leave room for the bar. Both cards in the first row are still fully in view above it.

---

## 12 · Sign in or create an account after the first Haan

**Status:** decided by the owner and built on 1 Dec 2026, as a prototype with no server yet (see "As built"). Screenshots in `iterations/12-sign-in/before/` and `after/`. The deck's user-flow slides show the step.

**Asked for by:** the owner: "I realised I needed to store their data somewhere. However, it does create a point of friction."

**Before** (current build, `before/`):

1. Job card → **हाँ Haan**
2. **Phone number** (first Haan only): "बहुत बढ़िया! आगे बढ़ने से पहले अपना फ़ोन नंबर बताइए।" ("Great! Before we go on, tell me your phone number.") Spoken or typed. Nothing checks it, and no account is made.
3. Congratulations

Everything the person tells the guide (name, age, gender, work, places, every Haan, how to reach them) is kept only in this phone's browser (`localStorage`, key `saathi:v1`). A new phone or a cleared browser loses all of it, and the employer gets a number that's tied to nobody.

**After (proposed):**

1. Job card → **हाँ Haan**
2. **Sign in or create an account** (first Haan only): **phone number and password.** (Changed to a 4-digit PIN in 14.)
   - **A new number creates an account.** The person sets a password, and everything they've told the guide so far is saved to it.
   - **A number that already has an account signs in.** Their details and earlier Haans come back.
3. **Congratulations:** the application goes out under that account.
4. How to reach you (first time only), optional proof of skill, then back to the shelf, as in 01.

They stay signed in on their own phone, so later Haans skip step 2.

**Why:**

- **The data has to live somewhere.** The profile, the Haans and how to reach the person need to outlive one browser on one phone, so a new phone doesn't mean starting over.
- **Employers get a real person.** A Haan tied to an account is a lead that can be followed up, not a typed number.
- **After the first Haan, not before.** The person has met the guide, seen the shelf and chosen a job before being asked for anything. Asking at the start would put the friction before any value.

**The cost: friction.**

- **One more step between Haan and congratulations,** so it weakens 01's "Haan is the whole application". Watch drop-off between Haan and the congratulations; it's the guardrail for this change.
- **A password is the hardest part for people who prefer voice.** They have to make one, remember it and type it, and a password said aloud can be overheard.

**As built** (`after/`, in Hindi):

- **After the first Haan,** the guide asks for the phone number as before, spoken or typed. Then a new screen asks for a PIN, typed on a big number pad, like a UPI PIN. It's never spoken, and the guide never says the digits. At the fourth digit it moves on by itself. On a laptop, the number keys work too.
- **A new number: "खाता बनाइए" (Create your account).**
  - The guide says: "अब अपना खाता बनाइए। चार अंकों का एक नया PIN चुनिए, और इसे याद रखिए।" ("Now let's make your account. Choose a new 4-digit PIN, and remember it.")
  - Then "PIN फिर से डालिए": "एक बार फिर वही PIN डालिए।"
  - If the two PINs differ, the dots turn red and she says "दोनों PIN अलग हैं। फिर से नया PIN चुनिए।"
  - The bottom button is "नंबर बदलें" (Change number).
- **A number with an account: "साइन इन करें" (Sign in).**
  - "इस नंबर का खाता पहले से है। अपना PIN डालिए।"
  - A wrong PIN turns the dots red, and she says "यह PIN सही नहीं है। फिर से डालिए।"
  - The bottom button is "PIN भूल गए?" (Forgot your PIN?), which lets them choose a new one.
- **Then Congratulations,** as before. Later Haans skip the step, because they're signed in. "Delete my details" also deletes the account.
- **The screen says nothing about it being a prototype,** at the owner's request: to the person, it's an account.
- **Fits** without scrolling at 375×812 and 360×740, using the smaller guide tile and a tighter pad on short screens. At 320×640, the bottom row of the pad needs a short scroll.

**Prototype limits** (not shown in the app): accounts are kept in this phone's browser, since there's no server yet. The PIN is stored as typed, wrong tries aren't limited, and "Forgot PIN" skips the one-time code a real app would send first. The points below still apply.

**To settle while building it:**

- **What a password is here.** Letters are hard to type for someone who prefers voice. Digits only on a big number pad, like a UPI PIN, is one option to test. **Settled in 14: a 4-digit PIN.**
- **Forgotten password.** People need a way back in without help, for example a code sent to their phone.
- **Checking the number.** Should the number be confirmed (with a one-time code) when the account is made, so employers never get a wrong one?
- **Quitting at this step.** Keep the Haan on the phone and ask again next time, rather than losing it.
- **Every new line needs all three languages and a recording,** under new script IDs (rule 3).

---

## 13 · Turn the guide off, and back on from the top bar

**Status:** decided by the owner and built on 1 Dec 2026 (see "As built"). Edge-case handling for people with high digital literacy. Screenshots in `iterations/13-guide-off/before/` and `after/`; the "before" shots were retaken from the build just before this change.

**Asked for by:** the owner: give people with high digital literacy a way to turn Lakshmi off, "as the constant guidance might get annoying". One tap brings her back.

**Before** (current build, `before/`):

- **The guide is always there.** Her tile and speech bubble sit at the top of every screen, and she speaks every line.
- **The only escape is sound.** "आवाज़ · Sound: On / Off" in the settings sheet, and the speaker button on the job card, stop her voice. Her tile and bubble stay, and the switch is buried in a sheet.

**After (proposed):**

- **A tertiary button turns the guide off.** It's low-key, a text button rather than a main one, so nobody who relies on the guide taps it by accident.
- **Off, the guide leaves the main interface.** She stops speaking, and her tile and bubble go. Each question shows as a plain heading in its place, and the answers, the mic and typing work exactly as before. Voice input stays: voice first, never voice only.
- **She waits as a small avatar in the top bar,** in her colour, beside the details button.
- **Tapping that avatar turns her back on.** She returns on the current screen and reads its line, so the person loses nothing by trying the app without her.
- **The choice is remembered** until it's changed. It works the same for Gopal.

**Why:**

- **Saathi is for people who aren't comfortable with apps,** but some of the people looking for this work are. For them, a guide reading every line out loud slows them down and gets annoying.
- **Making them sit through it is its own kind of friction.** A friend who never stops talking isn't a friend you keep.
- **The way back is always in sight.** Her face in the top bar, one tap away, makes turning her off safe to try.

**To settle while building it:**

- **Where the button goes, and its words.** Under her speech bubble on every screen, or only after the first few screens, once the person has seen what she does? Possible words: "मैं खुद कर लूँगी · I'll do it myself", in the person's gender form (जानती/जानते).
- **What she says as she goes.** One short line, such as "मैं यहाँ ऊपर हूँ, जब चाहें बुला लीजिए" ("I'm up here, call me any time"), with the avatar briefly highlighted so people see where she went.
- **Turned off by mistake.** Watch how many people turn her off and then back on within a minute. If it's many, the button is too easy to hit.
- **Moments where she still speaks up.** Probably none, but decide this for the under-18 screen, the Haan confirmation and sign-in (12), where a wrong tap costs the most.
- **Settings.** The sheet's "आपके साथी · Your guide" row gets a third option, off, next to Lakshmi and Gopal, so the choice can also be found there.
- **New lines** need all three languages and recordings, under new script IDs (rule 3).

**As built** (`after/`, in Hindi):

- **The button:** "मैं खुद कर लूँगी" ("I'll do it myself"), plain underlined words in the muted ink at the end of her speech bubble.
  - It's in the person's own form: "मैं खुद कर लूँगा" for a man, and "मुझे खुद करना है" for someone who'd rather not say. In Gujarati it's "હું જાતે કરી લઈશ" and in English "I'll do it myself".
  - Screen readers also hear "लक्ष्मी को बंद करें" ("turn Lakshmi off") after the words, so the button says what it does.
- **Where it shows:** on every screen with her bubble, from the age question on. Not on the name question: she has only just introduced herself there, and "Talk to Gopal instead" already sits under her. That settles "where the button goes".
- **Tapping it:** she stops at once, and her tile and bubble go.
  - Her face moves to the top bar, beside your details, in her colour, and a ring around it pulses three times (it stays still under reduced motion).
  - A small bubble under her face shows her one line, and she says it: "मैं यहाँ ऊपर हूँ। जब भी ज़रूरत हो, मुझे बुला लीजिए।" ("I'll be up here. Tap me whenever you need me.") It goes after about five seconds. That settles "what she says as she goes".
- **Off:** the question she was asking stays as a plain heading where she was, in large bold type.
  - It follows the lines she would have said, so "Did I hear that right?" or "Type it below" still show.
  - If she's turned off mid-sentence, the heading jumps to the question, not the half-said first line.
  - The pictures, the mic and typing work exactly as before. Voice input stays.
  - Nothing plays, not even a picture's label. The job card has a plain title instead of her small bubble, and no replay, mute or subtitles over the photo. Next and Previous still work.
  - Congratulations celebrates with the green seal on its own.
- **Tapping her face:** she's back on the same screen, reading its line (on a job card, the job). The sound setting is as it was.
- **Settings:** "आपके साथी · Your guide" has a third choice, "बंद · Off", next to Lakshmi and Gopal. Picking either guide brings one back, with a hello. While she's off, the sound row is hidden, since there's nothing to hear.
- **Remembered** until it's changed, across reloads. "Start again" and "Delete my details" bring her back, so a new start always meets her first.
- **Moments where she still speaks up: none.** Under 18, the Haan and sign in stay quiet too. Their words are all on screen as the heading, so nothing is lost by her silence. That settles the last open point.
- **Fits:** at 375×812 and 360×740, the PIN pad and the shelf's first two cards still fit above the language switch with the button under her bubble. At 320×640 they already needed a short scroll, and the button adds 34px to it.
- **New line:** `guide_off`, in all three languages, for both guides. It isn't recorded yet, so it shows silently until it is.

---

## 14 · A 4-digit PIN instead of a password

**Status:** decided by the owner and built on 1 Dec 2026, with 12. Changes the sign-in step from 12. "Before" is the deck's user-flow slide with a password (`iterations/14-pin-not-password/before/`); "after" is the same slide with the PIN (`after/`).

**Asked for by:** the owner, who chose a PIN over a password for the reason 12 gives: a password is the hardest part of sign-in for people who prefer voice.

**Before** (12, as first decided): sign in or create an account with a **phone number and password**.

**After (proposed):** a **phone number and a 4-digit PIN**.

- **Creating an account:** the person picks four digits on a big number pad, then enters them again to confirm. The guide asks for it in one line, and nudges them to remember it.
- **Signing in:** phone number, then the same four digits.
- **Typed, not spoken.** The PIN goes in on the number pad, so nobody nearby hears it. The guide can still read the screen out, but never the digits.

**Why:**

- **The same reason as 12's friction:** a password means making one, remembering it and typing letters, which is hard for someone who prefers voice. Four digits on a big pad is the shortest version of the step.
- **It's already familiar.** Most people with a smartphone in India have set a UPI PIN, so "a 4-digit PIN" needs no teaching.
- **Digits work in every language.** No keyboard switching between Hindi, Gujarati and English letters.

**The cost:**

- **A 4-digit PIN is weaker than a password.** There are only 10,000 of them. It needs a limit on wrong tries, then a pause, and a way back in by a one-time code to the phone.
- **People reuse their UPI PIN.** Comparing it to UPI may lead some to type their actual UPI PIN, so the guide's line doesn't mention UPI at all. The owner chose a plain nudge instead: choose a new PIN, and remember it.

**To settle while building it:**

- **Four or six digits.** Four is shorter to remember; six is harder to guess. UPI uses both.
- **Weak PINs.** Block 1234, 0000 and the like, or only warn?
- **Forgotten PIN.** A one-time code to the phone, then a new PIN, all on the number pad.
- **New lines** need all three languages and recordings, under new script IDs (rule 3).

---

## 15 · More languages behind ⋯, with Hindi and English always a tap away

**Status:** built on 1 Dec 2026. The extra languages are a demo: they're listed, but picking one only says it's coming. Screenshots in `iterations/15-more-languages/before/` and `after/`.

**Where it came from:** the owner's own experience. To understand the visual and design language of Lokal's apps, the owner installed Lokal's app in Gujarat. It asked for location permission straight away; once given, the app switched to Gujarati. That was a fair guess, but the owner couldn't find a way back to Hindi or English, the languages they actually read, so they couldn't go any further in the app. A guess about someone's language, with no way out, became the point where they stopped.

**The lesson:** guessing a language from location (or from the phone's settings) is fine as a starting point, but it's only a guess. The owner is from Bihar and works in Gujarat. A worker from Telangana in Gujarat may be comfortable only in Telugu. Offering just the local language, because of where the phone is, leaves both of them stuck. There must always be a visible way back, and their own language must be findable even when it isn't one of the few the app speaks.

**Before** (`before/`): the switch at the bottom of every screen showed हिंदी · ગુજરાતી · English. Those three were the only languages, with no sign that others might come.

**After** (`after/`):

- **A ⋯ at the right end of the switch,** inside the same pill and set apart by a hairline, so it reads as "more languages", not a fourth one. It's there wherever the switch is: every screen's bottom bar, the welcome screen and the settings sheet.
- **It opens "भाषा चुनिए · Choose a language"**, a sheet like settings:
  - **हिंदी, ગુજરાતી and English** first, as big rows, with the current one ticked. Picking one switches the app and closes the sheet.
  - **"Coming soon":** मराठी, বাংলা, தமிழ், తెలుగు, ಕನ್ನಡ, മലയാളം, ଓଡ଼ିଆ, ਪੰਜਾਬੀ, অসমীয়া and اردو. Each is written in its own script, so a person can recognise their language without reading any other. They're dashed and quiet, so they don't look like they work yet.
  - **Tapping one says so,** in the person's language, and points to the way back: "தமிழ் जल्द आएगी। तब तक हिंदी या English चुन लीजिए।" ("Tamil is coming soon. Until then, pick Hindi or English.")
- **Hindi and English stay in view on every screen,** whatever language the app is in. Whatever the app guessed, someone who reads either one is never stuck.

**Why:**

- **No dead ends.** One wrong guess shouldn't end someone's search for work.
- **People are told their language is coming,** instead of finding it missing.
- **It costs nothing on screen.** The switch keeps its three languages in view and grows by one small button.

**To settle while building it for real:**

- **Which languages come next,** by where the job seekers are, not by headcount alone. Each one needs every screen, every recording and the job details in that language.
- **Voice too:** a language counts as "in" only when the guide speaks it and the mic understands it.
- **Starting language:** today the app starts in Gujarati only when the phone is set to Gujarati, otherwise Hindi. If it ever uses location, the guess must stay easy to undo, as here.

---

## 16 · The language switch centred on every screen

**Status:** built on 1 Dec 2026. Layout only. Screenshots in `iterations/16-centred-controls/before/` and `after/`.

**Asked for by:** the owner: the buttons and the language switch should be centre-aligned, but the switch was centred on the job screens and on the left on the welcome screen. Fix any such problems across the app.

**Before** (`before/`), from screenshots of all 17 screens:

- **Welcome:** the switch sat on the left edge, under a centred wordmark and guides and above a full-width Start button. The line "काम ढूँढना, किसी दोस्त से बात करने जैसा।" and the fine print were left-aligned under the centred hero.
- **Settings sheet:** the language switch and the Sound "चालू / बंद" pair hugged the left, while the guide cards and "Delete my details" spanned the width.
- **Every other screen** already had the switch centred above the bottom bar.

**Why it happened:** a CSS cascade bug, not a choice. The welcome screen already asked for the switch to be centred (iteration 10 says "On welcome, it's centred above Start"), but the shared switch style pinned it to the start edge and came later in the stylesheet, so it won.

**After** (`after/`):

- **The shared switch no longer pins itself to one edge.** Each place decides: centred over the bottom bar, centred on welcome.
- **Welcome:** the switch, the line and the fine print are centred, like the hero above them.
- **Settings:** the language switch and the Sound pair span the sheet's width, their options sharing it equally, so they line up with the guide cards and the delete button.
- **Left as it is, on purpose:** on the "That's all for now" screen, "आपने इन नौकरियों के लिए हाँ कहा:" stays aligned with the list it labels. Speech bubbles and job details stay left-aligned for reading.

**Checked:** all 17 screens at 375×812 and 320×700. The switch's centre is 0px from the screen's centre on every one, nothing scrolls sideways, and no button or switch goes off screen.

---

## 17 · Subtitles fill in as the guide speaks

**Status:** built on 1 Dec 2026. Screenshots in `iterations/17-subtitles-fill/before/` and `after/`.

**Why there are subtitles at all** (the owner's reasoning): someone may be somewhere they can't turn the sound up, or can't hear the guide over the noise around them. So everything the guide says is also written: in her speech bubble on every screen, and as subtitles over the photo while she reads out a job. People who can't listen can at least read.

**Asked for by:** the owner, as an improvement on that: as the guide speaks, the subtitles go from grey to black, so it's clear something is being said right now, and where she's got to, like the letters being filled in.

**Before,** in two steps:

- **At the concept stage, the guide only spoke:** a speaker and sound bars, no words. `before/0-voice-only-recreated.jpg` recreates that moment on the shelf for the case study. Subtitles came in for people who can't turn the sound up (see Why).
- **In the first build** (`before/`, the other shots), the whole line appeared at once in full ink, shown mid-line here. Only the small speaking bars showed that she was talking.

**After** (`after/`):

- **Each word turns from grey to full ink as she reaches it,** in her speech bubble on every screen, in the job photo's subtitles (dim white to white), and in the small bubble on the job card.
- **It follows the recording:** its progress through the line, with each word's share of the time taken from its length. It's an approximation, not word-by-word timing, but close enough to read along with.
- **Whole words, never letters.** A Hindi or Gujarati word is never split, so its letters always join up correctly.
- **The grey is still readable** (#757575, 4.6:1 on white), so nobody has to wait for her to read on.
- **No sound, no grey.** When the sound is off, when a line has no recording yet (all the Gujarati, and the newest lines), or once a line has finished, every word shows in full ink. Turning the sound off mid-line fills the rest at once.
- **Screen readers hear each line once.** The words are the same on every frame; only their colour changes.

**Checked:** in the running app, a Hindi line goes from 3 of 4 words grey at 0.6 seconds to 1 at 1.8 seconds, and none after it ends. Halfway through the shelf's opening line, 16 of 20 words were grey; muting from settings made all 20 ink at once. Gujarati lines, with no recordings, were never grey.

---

## Out of scope for now

Gaps the owner has seen and decided to leave for later, so the case study shows they were known, not missed. **The case study covers the seeker side.** Anything that happens on the employer's side or inside the platform is out of scope for now, even where the seeker side depends on it.

### Someone who can't hear and can't read

**Status:** out of scope for now, decided by the owner on 1 Dec 2026.

**The gap:** subtitles (17) cover someone who can read but can't hear the guide. Someone who can't read and whose sound is off, or too low to hear, gets neither. Nothing nudges them to turn the volume up.

**Why not now:** it needs a way to notice the problem, such as the phone's volume being at zero, a muted tab, or no answer after the guide has spoken. Then it needs a nudge that works without reading, such as a picture of a speaker getting louder or a vibration. Both need testing with people. And a web page can't read the phone's volume at all, so part of it may need an installed app.

**To work out later:**

- **How to tell they can't hear:** sound turned off in settings, several screens with no answer, or, in an installed app, the phone's volume at zero.
- **A nudge without words:** an animated speaker turning up, maybe with a short vibration.
- **Not nagging:** someone who can read and chose silence (17) shouldn't be asked again and again.

### Age verification

**Status:** out of scope for version one, decided by the owner on 1 Dec 2026. Needs doing before launch.

**The gap:** age is self-reported. The under-18 screen stops someone who says they're 15, but anyone under 18 can say or type 18 or more and see every job. Nothing checks it. "Change my age" on the under-18 screen, and editing details later (06), make it easy to try again with a different number.

**So today the under-18 screen is a filter for people who answer honestly, not a safeguard.** The case study should say so plainly (as 06 notes too).

**Why not now:**

- **Checking age means checking an ID** or a record that holds one. That's another step after sign-in (12), and handling identity documents is sensitive data the prototype doesn't store.
- **The rules come first.** What work people under 18 may legally do still needs checking (open decision 4 in `APP_HANDOFF.md`), and that decides what the check has to prove.

**To work out later:**

- **Who checks, and when.** A check in the app at sign-in, the employer checking ID at the interview or on joining, or both.
- **Which jobs need it.** Every job, or only those with age limits, including limits above 18 (security guard roles are often 21+).
- **What's kept.** Store only "age checked" and the date, not the document, if the method allows it.
- **What a person sees** if the check and the age they gave don't match, without accusing them.

### The employer side

**Status:** out of scope for now, decided by the owner on 1 Dec 2026.

**What's out:**

- **How employers make a job reel:** recording it themselves, or having AI make one with an avatar.
- **The recruiter app's interface:** how leads arrive, calling them, booking a slot, sending the invite.

**What the seeker side assumes from it,** and fills with sample data for now:

- Each job has a reel or photos, pay, distance, hours and the employer's name, ready to show on the shelf and the card.
- Every Haan lands somewhere an employer will see it and call.

**In the deck:** slides 11 and 15 show the employer side as the intended shape (a job reel, a ready-to-call lead, booking a slot). They aren't a design: slide 15's screens are placeholders apart from the avatar grid.

### How jobs are verified

**Status:** out of scope for now, decided by the owner on 1 Dec 2026.

**The gap:** the job cards show a **"Verified"** badge, and the deck's answer to "Can't trust the job" is "Verified employers, real photos, share with family". How the platform checks an employer or a job isn't designed: what's checked (that the business exists, its address, the pay), who checks it, how often, and what happens when a job is reported.

**Why it's out:** verifying happens on the platform and the employer's side, not in the seeker's flow.

**What the seeker side does cover:**

- **Showing the result:** the badge, real photos, and sharing a job with family before saying Haan.
- **Reporting a job:** "Report" on every card takes it off the shelf, like a Na. Reports are a guardrail metric ("Fake or unsafe job reports"). In the prototype a report is only saved on the phone; nothing receives it yet, because that's the platform side.

**If asked in the interview:** the badge is a promise the seeker side relies on. Making it true is the next piece of work on the platform side, and until then the badge on sample jobs is illustrative.

---

## Decisions reviewed and kept

These were questioned in the same review and kept, with the reason, so the case study can show they were deliberate.

- **Who Saathi is for:** people who aren't comfortable with apps, whether or not they read. That includes people who can read but find apps hard, as well as people with low literacy. Voice, pictures and one-tap language are for all of them, not only for people who can't read.
- **Age is asked before any job is shown.** It sets expectations from the start: a 15-year-old is never shown a driving job and then told later they can't have it. Jobs can have age limits beyond 18 (security guard roles are often 21+), so the actual number is needed, not only "18 or older?".
- **Name is asked before any job is shown.** The guide uses it to address the person, which is part of feeling like a friend rather than a form (see 02).
