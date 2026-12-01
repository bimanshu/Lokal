# App handoff: Saathi, the seeker app

This is everything you need to design and build the **Saathi** app: the problem, the evidence, the people, the scope, the guides, the owner's user flow screen by screen, what the guide says at each step, the data, the look, and what is still undecided.

It sits next to the deck. The deck's own handoff is [`HANDOFF.md`](HANDOFF.md), and all the deck's copy is in [`src/slides.ts`](src/slides.ts).

**Labels used below:**
- **Decided:** the owner said so.
- **From the deck:** shown or promised in the interview deck.
- **Proposed:** Claude's suggestion, waiting for the owner's yes or no.
- **To check:** not verified yet.

---

## 0. Rules that hold on every screen

1. **Voice first, never voice only.** Every step can be done by speaking *or* by tapping and typing. The owner's flow says "tells or enters" at every step.
2. **Hindi first, English under it.** Everything the guide says is spoken, and also shown as text, with an English line under the Hindi.
3. **Pictures, not forms; ₹ in digits.** Skills and places are picture choices. Money is always shown as digits (₹9,000), never as words.
4. **The guide matches the person, who can always switch.** The first screen asks gender: woman, man, or prefer not to say.
   - Women get Lakshmi and men get Gopal by default.
   - One tap switches to the other guide.
   - "Prefer not to say" lets the person pick.
   - Both guides are clearly illustrated, so nobody mistakes them for a real person.
5. **Phone owners only.** Version one is for people who own their phone. Shared family phones are out of scope.
6. **Words we use:** "low literacy" or "prefers voice". Never "illiterate".
7. **Saathi is an unofficial concept.** It isn't affiliated with Lokal, and it uses no Lokal logo. Nothing should suggest Lokal endorses it.
8. **Numbers need sources.** Any number shown to users or in a pitch carries its source (section 2). Sample jobs in prototypes are labelled "Sample data · not a real listing".

---

## 1. The product in one page

- **Name:** Saathi. "काम का साथी" means "A companion for finding work".
- **Promise:** Finding work should feel like *talking to a friend.*
- **What it is:** a voice-first jobs app for **blue- and grey-collar job seekers in villages and small towns (Tier 2/3 India)**, such as tailors, drivers, security guards, electricians, house helps and plumbers.
  - An illustrated guide, **Lakshmi** or **Gopal**, talks the person through everything.
  - Jobs come as short **video cards**, and saying "Haan" is the whole application.
- **Tagline on the deck:** "Rethinking interfaces for Tier 2/3 India."
- **Approach:** Voice first. Text second. *A friend, always.*

### Why (the owner's words, use as written)

> In small towns and villages, most jobs aren't found on job boards. They're found through people. My barber here in Vadodara left his home state and got his job through a friend of a friend. Back home in Bihar, I've seen the same story again and again.
>
> If you have that friend in the right city, you find work. If you don't, you wait, or pay a middleman and hope the job is real. So who helps them when there's no friend to ask?

### What Saathi solves (from the deck)

| Problem | Saathi's answer |
|---|---|
| Can't read the job | A voice guide says it out loud. |
| Can't trust the job | Verified employers, real photos, share with family. |
| No friend in the city | The guide becomes that friend. |
| A friend knows only a few jobs | The guide knows far more. |

The last two rows mean Saathi helps both groups: people with no friend in the city, and people whose friend only knows a few jobs.

---

## 2. The evidence

Each row says whether it was checked against the original source.

| Claim | Source | Checked? |
|---|---|---|
| **39%** of India's workers do blue- or grey-collar work. That's about **154 million**, against about **51 million** white-collar and **190 million** in agriculture. | Redseer estimate from PLFS and CMIE data, for Omidyar Network India, "The Next Frontiers: Skilling & Employability for the Next Half Billion", 2022, Figure 1. | **Yes.** The labour force is about 443M: 154M + 51M + 190M + 48M temporarily unemployed. 154M of the 395M working is 39%. |
| **63%** of interstate migrant workers in South India found work through friends or relatives. | South India Interstate Migration Survey, 2026 (IIMAD; The Policy Edge, Down To Earth): 62.7% of 1,824 interstate migrant workers in Karnataka, Tamil Nadu and Kerala. | **Yes** (1 Dec). Only interstate migrants working in those three states, not all workers; 21.5% went through middlemen. |
| **8 in 10** rural households have a smartphone. | NSO telecom survey, 2025. | From the brief. |
| **43.5%** of people aged 15+ can send or receive an email (36.9% in rural India). This backs "Literacy ≠ digital literacy". | NSS Report No. 593, CMS: Telecom 2025, Statement 11 and Fig. 9.1. | **Yes.** |
| About **25%** of rural 14–18-year-olds can't read a Class 2 text fluently in their regional language. | ASER 2023, "Beyond Basics" (28 rural districts). | **Yes.** It was removed from the deck but is still valid. |
| About **1 in 2** rural women don't own a phone. | NSO telecom survey, 2025. | From the brief. This is why shared phones are a known gap (section 4). |
| **Watching videos is the top online activity in Indian languages (81%)**, and 1 in 5 internet users use voice commands. | IAMAI–Kantar, Internet in India 2024. | **Yes.** |
| A Kantar director: rural English proficiency is low, and voice searches mostly end in a video. | Business Standard, March 2024. | **To check.** The article blocks automated access. |
| "Most of these workers come from villages and small towns." | The owner's line, said to come from PLFS rural data. | **To check.** The PLFS Additional Tables don't show it, and PLFS has no "small towns" category. |

**Wording rule for the 154 million (Decided):** say "India has about 154 million blue- and grey-collar workers (Redseer estimate, all-India)". Don't say they were surveyed, and don't say they are all from Tier 2/3.

---

## 3. Who it's for

**Target users:**
- Blue- and grey-collar job seekers in villages and small towns.
- They have a smartphone of their own and use it for calls, WhatsApp, YouTube and reels.
- Many prefer voice to reading and typing.
- Hindi is the first language for version one (open decision 2).

**Proto-personas (from the deck):** these were built from one conversation, the owner's own experience, and research. They still need testing.

| | Sunita | Ramesh |
|---|---|---|
| Work | Knows silai (tailoring) | Driver, helper or warehouse work |
| Wants | Tailoring work near home | A city job through someone he trusts |
| Context | Has her own phone | Early 20s, ready to move to the city, finds work through friends |

**User stories (from the deck):** these are stories, not real quotes.
- **Sunita:** "I want to *hear jobs in my language,* so I don't have to read."
- **Sunita:** "I want to *know it's safe,* so my family says yes."
- **Ramesh:** "I want *a city job through someone I trust,* so I don't pay a middleman."
- **Shop owner:** "I want *people who've already said yes,* so I stop chasing no-shows."

---

## 4. Scope

**In version one (Decided):** the seeker flow in section 6, for people who own their phone.

**Not now (Decided):**
- **Shared phones.** They make every screen harder: whose profile, whose jobs, who gets the call.
- **Payments.**
- **Skilling.**
- **Bulk hiring.**
- **Age verification** (decided 1 Dec 2026, for later). Age is self-reported, so someone under 18 can enter a higher age and see every job. It needs doing before launch; see "Out of scope for now" in `case-study/ITERATIONS.md`.
- **The employer side** (decided 1 Dec 2026, for later): how employers make a job reel and what the recruiter app looks like. The case study covers the seeker side. Section 13 is the deck's intended shape, not a design.
- **How jobs are verified** (decided 1 Dec 2026, for later): the checks behind the "Verified" badge. The seeker side only shows the badge and lets people report a job.

**Employer side:** the deck shows a recruiter app (section 13). The owner's flow doesn't cover it yet, so treat it as the next phase. The seeker flow still needs *some* employer-side data: real job videos, and a place for each "Haan" to land.

---

## 5. The guides: Lakshmi and Gopal

| | Lakshmi | Gopal |
|---|---|---|
| Role | Sakhi (a female friend) | Mitra (a friend) |
| Colour | Orange `#FD5C05` | Purple `#6500AA` |
| Art | `public/illustrations/lakshmi.png` | `public/illustrations/gopal.png` |
| Pose | Namaste, bust | Namaste, bust |

- **The art:** both images were cut from the owner's illustration. They're transparent PNGs, 584 × about 834 px, with the bust cut flat at the bottom so they sit on a tile, step or card edge.
  - **Style:** flat and sticker-like, with thick navy outlines (`#1F1446`).
  - **Still needed:** expressions (talking, listening, happy) and voice states (listening, thinking, speaking). The concept doc's "system sheet" lists these (section 12).
- **Choice (Decided):** the gender question on the first screen pre-picks the guide: woman → Lakshmi, man → Gopal.
  - A "Talk to Gopal instead" or "Talk to Lakshmi instead" link on the first guide screen switches with one tap. Settings can switch it later too.
  - "Prefer not to say" shows both guides, and the person taps one.
  - The app never locks the guide.
- **Voice:**
  - **Fixed lines:** use pre-recorded lines in one consistent voice per guide. The deck's clips were planned in ElevenLabs (`lakshmi-01.mp3` and so on).
  - **Dynamic parts** (names, numbers, job details): use text-to-speech in the closest matching voice, or design the line so it needs no dynamic part (Proposed).
- **Hindi and gender:**
  - Hindi verbs change with the *speaker's* gender and the *listener's* gender.
    - **The speaker is known:** Lakshmi says "सकती हूँ" and Gopal says "सकता हूँ", so every script has a Lakshmi and a Gopal version.
    - **The listener's gender is known only when they tell us:** the first screen asks. Never guess gender from a name.
  - Most questions are written in **listener-neutral Hindi**, using imperatives and forms like "आपको … आता है". These work for everyone, including "prefer not to say".
  - Where natural Hindi changes with the listener, section 8 gives woman and man versions. One example is the deck's "आप कौन-सा काम जानती हैं?" for a woman. With "prefer not to say", the neutral line is used.

---

## 6. The user flow

### As the owner wrote it (Decided, typos fixed)

> Opens the app → tells or enters their name → tells or enters their age → tells or enters their skills → tells or selects the places they're comfortable working in → job recommendations as videos in a card format, with some information below and a Haan or Na button, if they're interested.
>
> **If they tap Haan:** before going further, Lakshmi/Gopal asks for their phone number → then proof of skill, based on whether they've worked with this skill anywhere before → then Lakshmi/Gopal congratulates them.
>
> **If they tap Na:** the next card comes.

**Added by the owner later (Decided):** the app asks gender, and the guide is set from it (woman → Lakshmi, man → Gopal), with a one-tap switch. "Prefer not to say" lets the person pick.

### As a diagram

Steps marked "proposed" are additions for the owner to confirm.

```mermaid
flowchart TD
  open["Open app"] --> gender["Gender: woman, man, or prefer not to say"]
  gender -->|woman| lak["Lakshmi is picked, one tap to switch"]
  gender -->|man| gop["Gopal is picked, one tap to switch"]
  gender -->|prefer not to say| pick["Person picks Lakshmi or Gopal"]
  lak --> name["Name: say it or type it"]
  gop --> name
  pick --> name
  name --> age["Age: say it or type it"]
  age --> skills["Skills: say them or pick pictures"]
  skills --> places["Places: say them or pick"]
  places --> card["Job card: video, details, Haan or Na"]
  card -->|Na| more{"More cards?"}
  more -->|yes| card
  more -->|no| done["That's all for now (proposed)"]
  card -->|Haan| hasPhone{"Phone number saved?"}
  hasPhone -->|no| phone["Guide asks for the phone number"]
  hasPhone -->|yes| proof
  phone --> proof["Proof of skill: worked with this skill before?"]
  proof -->|yes| proofYes["Photo, short video, or where they worked (proposed)"]
  proof -->|no| proofNo["How they learned it (proposed)"]
  proofYes --> congrats["Guide says congratulations"]
  proofNo --> congrats
  congrats --> more
```

### Step by step

**How every input step behaves (Proposed):**
- **Readback:** the guide repeats what it heard ("{Name} ji, did I hear that right?") and shows it as a chip the person can tap to change. This replaces the concept doc's separate "Lakshmi's summary" screen.
- **Retry:** if speech isn't understood after two tries, the guide says the retry line, and the keyboard or picture choices open automatically.

| # | Screen | The person can | What it saves | Notes |
|---|---|---|---|---|
| 0 | **Gender** (Decided) | Tap a picture: महिला / Woman, पुरुष / Man, or नहीं बताना / Prefer not to say. Each picture speaks its label when tapped. | `gender` | Both guides are on screen and greet together. The answer pre-picks the guide and sets the Hindi forms (section 8). |
| 0b | **Your guide** (Decided) | Meet the pre-picked guide, or switch with one tap ("Talk to Gopal instead"). With "prefer not to say", tap Lakshmi or Gopal. | `guide`, `guideChosenBy` | Rule 4. The guide stays for the whole app; settings can switch it later. |
| 1 | **Name** (Decided) | Say it, or type it | `name` | Guide-led conversation with a big yellow mic. A keyboard icon swaps to typing. |
| 2 | **Age** (Decided) | Say it, or type it on a number pad | `age` | Used to filter jobs. Under-18s need a decision (open decision 4). |
| 3 | **Skills** (Decided) | Say them, or pick from a picture grid (several allowed) | `skills[]` | The grid is listed below. "Something else" lets them say it. |
| 4 | **Places** (Decided) | Say them, or pick | `places` | The choices are listed below. |
| 5 | **Job cards** (Decided) | Watch the video, read or hear the details, then tap **हाँ Haan** or **ना Na** | a `decision` per card | Na: the next card. Haan: step 6. The card is specified in section 7. |
| 6 | **Phone number** (Decided) | Say it, or type it on a number pad | `phone` | Asked at the first Haan only; later Haans skip it. Prefill from the phone if the platform allows it (Proposed). |
| 7 | **Proof of skill** (Decided) | Answer "have you done this work before?", then give proof | `proof` per application | Yes: a photo or short video of their work, or say where they worked (Proposed). No: say how they learned it (Proposed). Open decision 5. |
| 8 | **Congratulations** (Decided) | See a happy guide, then go on | — | Then "next job?" back to the cards (Proposed). What happens after (calls, interview reminders) is open decision 6. |

**Skill picture grid** (Proposed): drawn from the deck and the concept doc.
- Tailoring (silai)
- Cooking
- Cleaning / house help
- Shop help
- Driving
- Delivery
- Helper / warehouse
- Security guard
- Electrician
- Plumbing
- Beautician
- Something else

**Place choices** (Proposed): drawn from the deck's "Up to five kilometres" and Ramesh's "ready to move to the city".
- **Near home (walk):** asks for location permission, or a village or area name, and a distance such as 2, 5 or 10 km.
- **In my town (bus or auto).**
- **Another city (ready to move):** they can say which cities.

**Timings:** morning, afternoon or full day were in the concept doc but aren't in the owner's flow. Leave them out unless the owner adds them.

---

## 7. The job card

One card fills the screen. People move through cards one at a time.

**Video, top 60 to 65%:**
- **Source:** the employer's own clip, or an AI video fronted by an avatar the employer picked.
- **AI label:** AI videos carry an "AI-made" label.
- **Playback:** the video plays when the card shows. A replay button and a sound toggle sit on it.

**Details, below the video:**
- **Employer name:** for example "Meena Tailors".
- **Badges:**
  - Green **Verified**, always shown: version one only shows verified employers (Proposed, from the deck's trust promise).
  - Others where true, such as **Women-run**.
- **Pay:** **₹9,000 a month**, in digits with Indian grouping.
- **Distance:** **2 km away**, with a pin icon.
- **Hours:** **10 am–5 pm**, with a clock icon.
- **Position:** "1 of 3", top right.
- **Speaker button:** the guide reads out the details (Proposed).

**Buttons:**
- **हाँ / Haan:** solid yellow `#FDB100` with black text.
- **ना / Na:** outlined.
- Both are big, at least 56 dp tall, with the Hindi word large and the English under it.
- The deck's mock-up used "नहीं / No". The owner's flow says "Na", so the app uses **ना / Na**.

**Trust extras (From the deck, placement Proposed):**
- A **share with family** button that sends the job to WhatsApp with the guide's audio summary.
- A small **report** option for fake or unsafe jobs, which feeds a guardrail metric.

**Next and Previous (Decided):** two buttons on the photo, "‹ पिछली · Previous" and "अगली › · Next", move between jobs. They only move; they never count as Na. After reading the first job, the guide says once: "दूसरी नौकरी के लिए “अगली” दबाइए, पिछली के लिए “पिछली”।" ("Press Next for another job, or Previous to go back."), and the buttons light up in her colour while she says it. Previous is hidden on the first job and Next on the last.

**When there are no more cards:** the guide says it will tell them when new jobs come in. The person can widen their places or skills.

**Sample card for prototypes:** Meena Tailors · Verified · Women-run · ₹9,000 a month · 2 km away · 10 am–5 pm · 1 of 3 · labelled "Sample data · not a real listing".

---

## 8. What the guide says

Hindi drafted by Claude. **Have a native speaker review every line before recording.**
- **Listener-neutral by default:** every line in the main table works for any listener, including "prefer not to say". Where a woman or man version reads more naturally, it's in the second table.
- **Speaker variants:** where the guide's gender changes a word, both versions are given (Lakshmi / Gopal).
- **Placeholders:** `{name}`, `{age}`, `{n}`, `{skill}` and `{digits}` are filled in at runtime.

| Step | Hindi | English line shown under it |
|---|---|---|
| 0 Welcome (both guides) | **Lakshmi:** नमस्ते! मैं लक्ष्मी हूँ। · **Gopal:** और मैं गोपाल। | Namaste! I'm Lakshmi. / And I'm Gopal. |
| 0 Gender (Lakshmi asks, Proposed) | शुरू करने से पहले बताइए, आप महिला हैं या पुरुष? | Before we start, tell us: are you a woman or a man? |
| 0 Gender buttons | महिला · पुरुष · नहीं बताना | Woman · Man · Prefer not to say |
| 0b Prefer not to say | किससे बात करनी है? किसी एक को चुनिए। | Who would you like to talk to? Pick one. |
| 0b Switch link | गोपाल से बात करें · लक्ष्मी से बात करें | Talk to Gopal instead · Talk to Lakshmi instead |
| 1 Name | **Lakshmi:** मैं आपकी अगली नौकरी ढूँढने में आपकी मदद करने वाली हूँ। क्या मैं आपका नाम जान सकती हूँ? · **Gopal:** …मदद करने वाला हूँ। क्या मैं आपका नाम जान सकता हूँ? | I'm here to help you find your next job. May I know your name? |
| Readback | {name} जी, क्या मैंने सही सुना? | {Name} ji, did I hear that right? |
| 2 Age | आपकी उम्र कितनी है? | How old are you? |
| Readback | {age} साल। सही है? | {age} years. Is that right? |
| 3 Skills | {name} जी, आपको कौन-सा काम आता है? बोलकर बताइए, या नीचे तस्वीर चुनिए। | {Name} ji, what work do you know? Say it, or pick a picture below. |
| 4 Places | आपके लिए कहाँ काम करना ठीक रहेगा? घर के पास, अपने शहर में, या किसी दूसरे शहर में? | Where would you like to work? Near home, in your town, or in another city? |
| 5 Jobs found | आपके लिए {n} नौकरियाँ मिली हैं। चलिए देखते हैं! | I found {n} jobs for you. Let's take a look! |
| 5 Na | कोई बात नहीं। यह रही अगली नौकरी। | No problem. Here's the next one. |
| 5 No more | **Lakshmi:** अभी के लिए इतनी ही नौकरियाँ हैं। नई नौकरी आते ही मैं बताऊँगी। · **Gopal:** …मैं बताऊँगा। | That's all for now. I'll tell you as soon as a new job comes in. |
| 6 Phone | बहुत बढ़िया! आगे बढ़ने से पहले अपना फ़ोन नंबर बताइए। | Great! Before we go on, tell me your phone number. |
| Readback | आपका नंबर {digits} है। सही है? | Your number is {digits}. Is that right? |
| 7 Proof | क्या आपने पहले कहीं {skill} का काम किया है? | Have you done {skill} work anywhere before? |
| 7 Yes | बहुत अच्छा! अपने काम की एक फ़ोटो या छोटा वीडियो दिखाइए, या बोलकर बताइए कि आपने कहाँ काम किया। | Great! Show a photo or a short video of your work, or tell me where you worked. |
| 7 No | कोई बात नहीं। बोलकर बताइए, आपने यह काम कैसे सीखा? | That's okay. Tell me how you learned this work. |
| 8 Congrats | बधाई हो, {name} जी! आपकी जानकारी इस नौकरी के लिए भेज दी गई है। | Congratulations, {Name} ji! Your details have been sent for this job. |
| 8 Next | अब अगली नौकरी देखें? | Shall we look at the next job? |
| Didn't catch it | **Lakshmi:** माफ़ कीजिए, मैं ठीक से सुन नहीं पाई। एक बार फिर बोलिए? · **Gopal:** …सुन नहीं पाया। एक बार फिर बोलिए? | Sorry, I didn't catch that. Could you say it again? |
| Mic label | बोलिए | Speak |

**Woman and man versions:** use these when the person has told us their gender. Either guide can say them; only the listener's form changes.

| Step | To a woman | To a man | English line |
|---|---|---|---|
| 3 Skills | {name} जी, आप कौन-सा काम जानती हैं? | {name} जी, आप कौन-सा काम जानते हैं? | {Name} ji, what work do you know? |
| 4 Places | आप कहाँ काम करना चाहेंगी? घर के पास, अपने शहर में, या किसी दूसरे शहर में? | आप कहाँ काम करना चाहेंगे? घर के पास, अपने शहर में, या किसी दूसरे शहर में? | Where would you like to work? Near home, in your town, or in another city? |

The other lines don't change with the listener. The deck's demo conversation on slide 10 is Lakshmi talking to Sunita, so it uses the woman versions.

---

## 9. Voice and input behaviour

- **Mic:** one big yellow mic button, labelled बोलिए / Speak, with three states:
  - **Listening:** a waveform and the guide's listening pose.
  - **Thinking:** a short pause animation.
  - **Speaking:** the guide's talking pose, and the line shown as text.
- **Every voice step has a tap or type alternative:**
  - a keyboard icon for name
  - a number pad for age and phone number
  - pictures for skills and places
  - Haan and Na buttons on cards
- **Captions:** everything the guide says is shown as Hindi, with English under it. A replay button repeats the last line.
- **No mic permission, or a noisy place:** fall back to taps and typing straight away. Nothing should depend on voice working.
- **Speech-to-text:** it must handle Hindi and Indian-accented speech, including numbers spoken in Hindi, such as "पाँच किलोमीटर" and phone digits. Evaluate options on real voices before choosing (open decision 7).
- **Calm motion:** fades and gentle rises, about 360 ms, easing out. Respect the phone's reduce-motion setting.

---

## 10. Data (Proposed)

```text
Seeker
  id
  gender          "woman" | "man" | "unsaid"
  guide           "lakshmi" | "gopal"
  guideChosenBy   "default" | "person"   kept the pre-picked guide, or switched / picked
  language        "hi"            (version one)
  name            text
  age             number
  skills          [skill id]      e.g. "tailoring", "driving"
  places          { nearHome?: { lat, lng | area, radiusKm },
                    myTown?: true,
                    otherCities?: [city] }
  phone           +91 number, saved at the first Haan
  createdAt

Job
  id, employerId, title, employerName
  skills          [skill id]
  location        lat, lng, area, city
  payPerMonth     number (₹)
  hours           e.g. "10:00–17:00"
  badges          ["verified", "women_run", ...]
  video           url, durationSec, aiMade: boolean
  photos          [url]           2–3 workplace photos (from the deck)
  status          live | closed

Decision          one per seeker per card shown
  seekerId, jobId, answer "haan" | "na" | "skip", at

Application       created on Haan
  seekerId, jobId
  proof           { workedBefore: boolean,
                    kind: "photo" | "video" | "voice" | "none",
                    mediaUrl?, where?, howLearned? }
  status          sent | seen | called | interview | joined | closed
  createdAt
```

**Recommendation rules for version one (Proposed):**
1. Show only verified employers' live jobs.
2. A job's skills must match at least one of the seeker's skills.
3. The job's location must fit the seeker's places: within the radius for "near home", the same town for "my town", or a listed city for "another city".
4. Hide jobs the seeker has already answered.
5. Order by distance, nearest first, then newest.

---

## 11. Look and feel

These are the deck's Lokal-inspired tokens; the app should reuse them so the two feel like one product.

| Token | Value | Use |
|---|---|---|
| Light surface | `#F4F4F4` | screens |
| Card | `#FFFFFF` | job card details, sheets |
| Ink | `#000000` | text on light |
| Night | `#242424` | dark screens, the video area's frame |
| Muted | `#646464` | secondary text |
| Hairline | `#C9C9C9` | dividers |
| **Yellow** | `#FDB100` | **the action colour:** Haan, the mic, the selected guide ring |
| Orange | `#FD5C05` | Lakshmi's colour |
| Magenta | `#CB005B` | brand spectrum |
| Purple | `#6500AA` | Gopal's colour |
| Verified green | `#13914A` | the Verified badge only |
| Gradient (light) | `#FD5C05` → `#CB005B` → `#6500AA` | one or two key words in big titles |
| Radius | 24 for cards; pills fully round | |
| Motion | `cubic-bezier(0.22, 1, 0.36, 1)`, about 360 ms | fades and rises |

**Type:**
- **Fonts:** Author (Indian Type Foundry, from Fontshare) for Latin text, and Hind for Devanagari.
- **Weights:** headings at medium (500), body at regular (400).
- **Hindi size:** Hindi runs about 10% larger than the English next to it.
- **Numbers:** lining figures, so digits sit evenly.
- **To check:** Author's licence for bundling inside an app. The deck only links it from Fontshare and never commits the files. If in doubt, use Hind or Noto Sans Devanagari for both.

**Sizes (Proposed):**
- Body text at least 16 sp, and the guide's line 20 sp or larger.
- Tap targets at least 48 dp; the Haan and Na buttons and the mic at least 56 dp.
- One main action per screen.

**Small parts from the deck:**
- uppercase outline pills
- solid black chips with a yellow check for "picked"
- hairline list rows
- the guide on its colour tile

---

## 12. Assets

**Done:**
- `public/illustrations/lakshmi.png` and `public/illustrations/gopal.png`.

**Still needed:**
- **Guide states:** talking, listening and happy (for the congratulations screen), plus voice-state animations. These are the concept doc's "system sheet".
- **Picture icons:** one for each skill and place choice (section 6), in the same flat, thick-outline style.
- **Recorded guide lines:** every fixed line in section 8, in both voices.
- **Sample job videos and photos:** 3–5 jobs for the prototype, labelled as sample data.
- **Optional, from the deck's persona slides:** Sunita and Ramesh illustrations. The deck has them since 1 Dec (`public/illustrations/`, sources in `tools/illustrations/`), if the app ever needs them.

---

## 13. The employer side (From the deck, next phase; out of scope for now)

1. **Make your job reel:** two big choices.
   - **Record it yourself,** with guided prompts: show your workplace, say the pay and timings, and who they'll work with (30 seconds).
   - **Let AI make it** from the job post.
   - Either way, add two or three workplace photos.
2. **Pick the face of your video:** a grid of named avatars. These are Sakhis and Mitras, plus barber, electrician and plumber characters, each with a short voice sample. Then preview and approve the AI reel.
3. **Ready-to-call lead:** for example "Sunita said Haan", with her proof of skill, distance and availability, and buttons for Call, WhatsApp and Book slot.

**Note from the deck (from the brief, not independently checked):** Lokal's own recruiter job posts target 10 interview lineups for every 1 joining a day. Most effort is lost between "interested" and "joined", which is why a lead who already said Haan is warmer.

---

## 14. How we'll know

The metric list is from the deck, adapted to this flow.

- **Seekers:**
  - finish onboarding (guide → places)
  - drop-off at each step, especially the first screen and the phone number step
  - "Haan" rate per card shown
  - proofs of skill sent
  - how many switch away from the pre-picked guide, which tells us whether matching by gender helps
- **Employers:**
  - leads called within 24 hours
  - interview show-up
  - joinings per posting
- **Guardrails:**
  - fake or unsafe job reports
  - drop-off on the first screen

**First test (From the deck):** 5 people, 3 screens, 5 minutes. Proposed screens for this flow:
1. Opening and name, by voice.
2. One job card with Haan and Na.
3. The phone number and proof of skill step.

**Ways to test it:** a clickable prototype on a real Android phone is enough. In a 5-person test, a person can play the guide's voice, Wizard-of-Oz style.

---

## 15. How this flow differs from the deck

The deck's flow (slide 11) and seeker screens (slide 12) follow the concept doc. The owner's app flow changes them:

| Deck / concept doc | Owner's app flow |
|---|---|
| Meet your guide (pick Lakshmi or Gopal) | A gender question first; the matching guide is pre-picked, with one tap to switch (Decided). |
| About you (work, distance, timings) + Lakshmi's summary | Separate **name**, **age**, **skills**, **places** steps. Readback replaces the summary screen. Timings are dropped. |
| Job reels → share with family → Haan / Nahi | Job cards with **Haan / Na**. Share with family is an optional button (Proposed). |
| Voice intro (15 seconds) | **Phone number**, then **proof of skill**. |
| How to reach you (WhatsApp, call or SMS) → interview invite and reminder | **Congratulations.** What comes after is open (decision 6). |

**Open decision 9:** decide whether to update the deck's slides 11 and 12 to this flow before the interview, so the pitch and the app match.

---

## 16. Open decisions

Each comes with a recommendation.

1. **How is the guide chosen?** Decided: ask gender first, then woman → Lakshmi and man → Gopal by default, with one tap to switch. "Prefer not to say" lets the person pick.
   - Still open: the exact pictures and words for the three gender options. Test them with the first 5 people.
2. **Languages in version one?** Recommend Hindi with English captions, and plan the scripts so other languages slot in.
   - The deck lists "Regional language alone isn't enough" as something to test, so voice and pictures matter more than translation.
3. **Ask for timings (morning, afternoon, full day)?** Recommend not in version one, to match the owner's flow. Add if employers need it.
4. **Under-18s?** Age is collected, so the app must decide what happens below 18.
   - Recommend: show no jobs, explain kindly, and check the legal rules for adolescent work before launch.
5. **What counts as proof of skill?** Recommend letting the person choose:
   - a photo of their work
   - a short video, under 30 seconds
   - saying where they worked, or who can vouch for them

   Also decide what happens when they've never done the work. Recommend: still allow Haan, and ask how they learned it.
6. **After congratulations?** The concept doc had:
   - "How to reach you" (WhatsApp, a phone call or SMS), asked at the moment it matters
   - an interview invite and an "on my way" reminder on that channel
   - a Lokal telecaller if they don't respond

   Recommend adding "how to reach you" right after the first congratulations.
7. **Speech-to-text and voice vendor?** Test with real Hindi speakers, including numbers and names, on low-end Android phones.
8. **Platform?** Recommend an Android-first prototype for the 5-person test, then decide between native and cross-platform. Plan for:
   - low-end phones
   - patchy data, so keep videos short, compressed and cached
9. **Update the deck?** See section 15.
10. **Phone number verification (OTP)?** Recommend reading the number from the phone where the platform allows it, plus a voice or SMS OTP only if needed. Keep it to one step.
11. **Privacy:** name, age, gender, phone, photos and videos are personal data. "Prefer not to say" must always be there for gender.
    - Ask consent in plain words, spoken and shown, before saving.
    - Follow India's Digital Personal Data Protection Act.
    - Let people delete their data.

---

## 17. Where things live

- **Deck:** this repo.
  - Copy and speaker notes: `src/slides.ts`.
  - Deck handoff: `HANDOFF.md`.
- **Guide art:** `public/illustrations/`.
- **Owner's concept doc:** "Saathi concept project", 13 pages, held by the owner. It has the full hero flow, recruiter screens, system sheet, research plan and sources.
- **Reports behind the numbers:** see section 2.

### Prompt to start the app in a new session

> Read `APP_HANDOFF.md` in this repo first; it's the source of truth for the Saathi seeker app. Build the seeker flow in section 6 as an Android-first prototype, following the rules in section 0, the job card in section 7, the scripts in section 8 and the tokens in section 11. Use `public/illustrations/lakshmi.png` and `gopal.png` for the guides. Ask me about anything in section 16 before deciding it yourself.
