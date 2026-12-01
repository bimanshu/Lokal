// ─────────────────────────────────────────────────────────────────────────────
// All the copy in the deck lives here. Edit text freely; components only read it.
//
// Rule 1: a headline of at most 12 words, plus at most 20 words of supporting
// text. Run `npm run check` after editing to count them.
//
// Key words: wrap the words that carry the point in *asterisks*. In headlines
// they take Lokal's gradient; in supporting lines and quotes they stay black
// while the rest turns grey. Hindi in Devanagari is tagged lang="hi" automatically.
//
// Asset paths are relative to /public. Missing files show a placeholder with
// the filename, and missing audio hides its play button.
// ─────────────────────────────────────────────────────────────────────────────

import type { Deck, SolvingSlide } from './types';

// "What I'm solving" appears twice (see the slides list), so it's defined once here.
const solving: SolvingSlide = {
  kind: 'solving',
  act: 2,
  theme: 'dark',
  title: "What I'm solving",
  headline: "What I'm *solving*",
  rows: [
    { icon: 'read', problem: "Can't read the job", answer: 'A voice guide says it out loud.' },
    {
      icon: 'trust',
      problem: "Can't trust the job",
      answer: 'Verified employers, real photos, share with family.',
    },
    {
      icon: 'city',
      problem: 'No friend in the city',
      answer: 'The guide becomes that friend.',
    },
    {
      icon: 'friend',
      problem: 'A friend knows only a few jobs',
      answer: 'The guide knows far more.',
    },
  ],
  support: '*Not now:* shared phones, payments, skilling, bulk hiring.',
  notes:
    "Four problems, one answer each.\n\nIf you can't read the post, a voice guide reads it out. If you can't trust it, you see a verified employer and real photos, and you can share it with family before you say yes. If you don't have a friend in the city, the guide becomes that friend.\n\nAnd even if you do have a friend there, you only hear about the few jobs they happen to know. The guide knows far more, near you and verified. So Saathi helps both: the person with no friend, and the person whose friend can only do so much. You'll meet the guides in a moment.\n\nShared phones, payments, skilling and bulk hiring matter, but they come after the first match. Version one is for people who own their phone.",
};

const deck: Deck = {
  title: 'Saathi',
  footer: 'Unofficial concept · not affiliated with Lokal',
  acts: {
    1: 'The world',
    2: 'The problem I picked',
    3: 'The answer',
  },

  slides: [
    // ── Act 1: The world ───────────────────────────────────────────────────
    {
      kind: 'cover',
      act: 1,
      title: 'Cover',
      headline: 'Saathi',
      tagline: { hi: 'काम का साथी', en: 'A companion for finding work' },
      line: 'Finding work should feel like *talking to a friend.*',
      byline: 'A voice-first jobs concept for blue- and grey-collar Bharat · Bimanshu Vatsa',
      disclaimer: 'Unofficial concept · not affiliated with Lokal',
      notes:
        'I spent the weekend on one question: what if finding work was as easy as talking to a friend?\n\nSaathi is for blue- and grey-collar job seekers in villages and small towns: the security guards, electricians, house helps, drivers and tailors who make up most of India\'s work outside farming.',
    },

    {
      kind: 'statement',
      act: 1,
      theme: 'dark',
      title: 'Why',
      headline: 'Why',
      subline: 'Rethinking interfaces for *Tier 2/3 India.*',
      // The owner's own words. Keep them word for word: only the *emphasis* is ours.
      // A blank line (\n\n) starts a new paragraph.
      paragraph:
        "In small towns and villages, most jobs aren't found on job boards. *They're found through people.* My barber here in Vadodara left his home state and got his job through *a friend of a friend.* Back home in Bihar, I've seen the same story again and again.\n\n" +
        "If you have that friend in the right city, you find work. If you don't, *you wait, or pay a middleman and hope the job is real.* *So who helps them when there's no friend to ask?*",
      notes:
        "The why is on screen, in my own words. Read it as it is, and let the last question hang for a moment: the rest of the deck is my answer to it.\n\nThe next slide puts numbers behind this.",
    },

    {
      kind: 'proof',
      act: 1,
      title: 'Proof',
      stats: [
        {
          figure: '39%',
          caption: "of India's workers do blue- or grey-collar work",
          source: 'Source: Redseer estimate, all-India, 2022',
        },
        {
          figure: '63%',
          caption: 'of migrant workers found their job through friends or relatives',
          source: 'Source: South India Interstate Migration Survey, 2026',
        },
        {
          figure: '8 in 10',
          caption: 'rural households have a smartphone',
          source: 'Source: NSO telecom survey, 2025',
        },
      ],
      headline: "The phone is there. *The friend isn't.*",
      notes:
        "The numbers behind the story.\n\nIndia has about 154 million blue- and grey-collar workers, against about 51 million white-collar and 190 million in agriculture. That's about 39% of the people working (Redseer estimate for Omidyar Network India, all-India, 2022). 62.7% of 1,824 interstate migrant workers in South India found work through friends or relatives. About 8 in 10 rural households now have a smartphone (NSO, 2025).\n\nIf someone asks whether these are Tier 2/3 numbers: it's a national estimate. Most of these workers come from villages and small towns. That second part is from the PLFS rural data, not from Redseer.\n\nThis shows access, not adoption. Whether people will use it is what I still need to test.",
    },

    {
      kind: 'personas',
      act: 1,
      title: 'Who',
      headline: 'Meet two of them: *Sunita* and *Ramesh.*',
      people: [
        {
          name: 'Sunita',
          image: 'illustrations/sunita.png',
          tags: ['Knows silai', 'Wants tailoring work near home', 'Has her own phone'],
        },
        {
          name: 'Ramesh',
          image: 'illustrations/ramesh.png',
          tags: [
            'Early 20s',
            'Wants driver, helper or warehouse work',
            'Ready to move to the city',
            'Finds work through friends',
          ],
        },
      ],
      notes:
        "These are proto-personas: built from one conversation, my own experience and research. I'm still testing them.\n\nSunita wants tailoring work close to home. Ramesh wants driver, helper or warehouse work: the blue- and grey-collar jobs from the numbers.",
    },

    // ── Act 2: The problem I picked ────────────────────────────────────────
    // The same slide twice: the answers blurred while you set the context, then in focus.
    {
      ...solving,
      answers: 'blurred',
      notes:
        "Before the answers, the four problems.\n\nYou can't read the job post. You can't tell if it's real. You have no friend in the city. Or you do, but they only know a few jobs.\n\nThe answers stay blurred for now. Go through each problem, and ask the room what they'd build.",
    },
    { ...solving, answers: 'reveal' },

    {
      kind: 'assumptions',
      act: 2,
      title: "What I'm still guessing",
      headline: "What I'm still *guessing*",
      supported: {
        label: 'Supported',
        items: ['Jobs travel through friends', 'Most rural homes have a smartphone', 'Literacy ≠ digital literacy'],
      },
      toTest: {
        label: 'To test',
        items: [
          'Voice beats reading',
          "Regional language alone isn't enough",
          'People trust an illustrated guide',
          'Employers will make a job reel',
        ],
      },
      notes:
        "Each 'to test' has a test I'd run in week one.\n\nLiteracy isn't digital literacy: plenty of people who can read still can't use an app. Only 43.5% of people aged 15 and above can send or receive an email (NSO telecom survey, 2025).\n\nAnd translating the app isn't enough on its own. A Hindi form is still a form. The test: show the same job as Hindi text and as a voice guide speaking it, and see which one people act on.",
    },

    {
      kind: 'needs',
      act: 2,
      title: 'What they need',
      eyebrow: 'User stories',
      headline: 'What they *need*',
      cards: [
        {
          who: 'Sunita',
          image: 'illustrations/sunita.png',
          text: "I want to *hear jobs in my language,* so I don't have to read.",
        },
        {
          who: 'Sunita',
          image: 'illustrations/sunita.png',
          text: "I want to *know it's safe,* so my family says yes.",
        },
        {
          who: 'Ramesh',
          image: 'illustrations/ramesh.png',
          text: "I want *a city job through someone I trust,* so I don't pay a middleman.",
        },
        {
          who: 'Shop owner',
          image: 'illustrations/owner.png',
          text: "I want *people who've already said yes,* so I stop chasing no-shows.",
        },
      ],
      notes: 'These are user stories, not real quotes.',
    },

    // ── Act 3: The answer ──────────────────────────────────────────────────
    {
      kind: 'approach',
      act: 3,
      title: 'The approach',
      headline: 'Voice first. Text second. *A friend, always.*',
      guides: [
        {
          name: 'Lakshmi',
          role: 'Sakhi',
          image: 'illustrations/lakshmi.png',
          audio: 'audio/lakshmi-hello.mp3',
          color: 'lakshmi',
        },
        {
          name: 'Gopal',
          role: 'Mitra',
          image: 'illustrations/gopal.png',
          audio: 'audio/gopal-hello.mp3',
          color: 'gopal',
        },
      ],
      chips: ['Speaks first', 'Pictures, not forms', '₹ in digits'],
      notes:
        "The guide matches the person: the app asks gender first, so women meet Lakshmi and men meet Gopal, and anyone can switch with one tap. Both are clearly illustrated, so nobody mistakes them for a real person.\n\nWhy voice and video: a Kantar director told Business Standard (March 2024) that English proficiency in rural India is very low while the internet is English-heavy, and that voice searches mostly end in a video rather than a website or a text result in an Indian language.",
    },

    {
      kind: 'climax',
      act: 3,
      title: 'Lakshmi meets Sunita',
      person: { name: 'Sunita', image: 'illustrations/sunita-with-phone.png' },
      guide: { name: 'Lakshmi', image: 'illustrations/lakshmi.png' },
      micLabel: { hi: 'बोलिए', en: 'Speak' },
      lines: [
        {
          speaker: 'guide',
          hi: 'नमस्ते! मैं लक्ष्मी हूँ।',
          en: "Namaste! I'm Lakshmi.",
          audio: 'audio/lakshmi-01.mp3',
        },
        {
          speaker: 'guide',
          hi: 'मैं आपकी अगली नौकरी ढूँढने में आपकी मदद करने वाली हूँ। क्या मैं आपका नाम जान सकती हूँ?',
          en: "I'm here to help you find your next job. May I know your name?",
          audio: 'audio/lakshmi-02.mp3',
        },
        { speaker: 'person', hi: 'मेरा नाम सुनीता है।', en: 'My name is Sunita.' },
        {
          speaker: 'guide',
          hi: 'सुनीता जी, आप कौन-सा काम जानती हैं?',
          en: 'Sunita ji, what work do you know?',
          audio: 'audio/lakshmi-03.mp3',
        },
        { speaker: 'person', hi: 'सिलाई का काम।', en: 'Tailoring.' },
        {
          speaker: 'guide',
          hi: 'बहुत बढ़िया! आप घर से कितनी दूर तक जा सकती हैं?',
          en: 'Lovely! How far from home can you go?',
          audio: 'audio/lakshmi-04.mp3',
        },
        { speaker: 'person', hi: 'पाँच किलोमीटर तक।', en: 'Up to five kilometres.' },
        {
          speaker: 'guide',
          hi: 'मुझे आपके घर के पास सिलाई की तीन नौकरियाँ मिली हैं। देखें?',
          en: 'I found three tailoring jobs near your home. Shall we look?',
          audio: 'audio/lakshmi-05.mp3',
        },
        { speaker: 'person', hi: 'हाँ!', en: 'Yes!' },
      ],
      job: {
        title: 'Meena Tailors',
        pay: '₹9,000 a month',
        distance: '2 km away',
        hours: '10 am–5 pm',
        badges: [
          { label: 'Verified', tone: 'leaf' },
          { label: 'Women-run', tone: 'lakshmi' },
        ],
        yes: { hi: 'हाँ', en: 'Yes' },
        no: { hi: 'ना', en: 'No' },
        next: 'Next',
        counter: '1 of 3',
      },
      jobSource: 'Sample data · not a real listing',
      notes:
        'Everything Sunita did here, she did by speaking. She never had to read.\n\nThe job card at the end is sample data, not a real listing.',
    },

    {
      kind: 'flow',
      act: 3,
      title: 'The flow',
      headline: 'Every “Haan” becomes a *warm lead.*',
      employer: {
        label: 'Employer (recruiter app)',
        steps: [
          { title: 'Make a job reel', sub: 'Yourself or with an AI avatar', column: 3 },
          { title: 'Ready-to-call lead', sub: 'Haan plus a phone number', column: 5 },
          { title: 'Book a slot', column: 7 },
        ],
      },
      seeker: {
        label: 'Seeker',
        steps: [
          { title: 'Meet your guide', sub: 'Lakshmi or Gopal' },
          { title: 'About you', sub: 'Name, age, work and places, by voice' },
          { title: 'Job shelf', sub: 'Photo cards, share with family' },
          { title: 'Haan', hi: { hi: 'हाँ', en: 'Yes' }, accent: true },
          { title: 'Sign in', sub: 'First Haan: phone and PIN' },
          { title: 'How to reach you', sub: 'Then optional proof of skill' },
          { title: 'Interview invite', sub: 'Next phase, with a reminder' },
        ],
      },
      links: [
        { column: 3, direction: 'down' },
        { column: 5, direction: 'up', key: true },
        { column: 7, direction: 'down' },
      ],
      notes:
        "Two lanes, three hand-offs. This is the flow as I built it, including sign in, which I added after the first build.\n\nThe employer makes a job reel, themselves or with an AI avatar, and it shows up on the seeker's job shelf. The seeker meets their guide, answers four questions by voice or by tapping pictures, and opens any job from the shelf. Saying Haan is the application: it lands in the recruiter app as a lead that's ready to call. The first time, they sign in or create an account with their phone number and a four-digit PIN, so what they've told the guide is saved somewhere other than one phone.\n\nThen the guide asks how to reach them: WhatsApp, a phone call or SMS. Proof of skill comes after that, and it's optional, so it never stands between a person and their Haan. When the employer books a slot, the invite and the reminder go out the way they chose. That last part is the next phase.",
    },

    {
      kind: 'userflow',
      act: 3,
      title: 'The user flow',
      headline: 'From hello to *Haan.*',
      stages: ['Meet your guide', 'Find a job', 'Say Haan'],
      nodes: {
        welcome: { title: 'Welcome', sub: 'Start, or carry on' },
        guideOff: {
          title: 'Guide off',
          sub: 'Tap her face up top to bring her back',
          tag: 'New · any screen',
          dashed: true,
          avatar: 'illustrations/lakshmi.png',
        },
        gender: { title: 'Gender', sub: 'Woman: Lakshmi · Man: Gopal' },
        pickGuide: { kicker: 'Prefer not to say', title: 'Pick a guide', sub: 'Lakshmi or Gopal' },
        nameAge: { title: 'Name and age', sub: 'Say or type, read back', progress: [1, 2] },
        under18: { kicker: 'Under 18', title: 'No jobs yet', sub: 'Fix the age' },
        workPlaces: { title: 'Work and places', sub: 'Pick all that fit', progress: [3, 4] },
        shelf: { title: 'Job shelf', sub: 'Two columns of photo cards' },
        card: { title: 'Job card', sub: 'The guide reads it out' },
        end: { title: "That's all for now", sub: 'No more matches' },
        signin: {
          title: 'Sign in or create account',
          sub: 'Phone number and a 4-digit PIN',
          tag: 'New',
        },
        congrats: { title: 'Congratulations', sub: 'Application sent' },
        reach: { title: 'How to reach you', sub: 'WhatsApp, call or SMS' },
        proof: { title: 'Proof of skill', sub: 'Optional: show or tell', dashed: true },
      },
      haan: { hi: 'हाँ', en: 'Haan' },
      labels: {
        seeJobs: 'See jobs',
        tapCard: 'tap a card',
        back: 'back',
        nextCard: 'Next, Previous, Na or Report',
        firstHaan: 'first Haan',
        firstTime: 'first time',
        laterHaans: 'later Haans',
        changeLoop: 'Change places or add work',
        backToShelf: 'Back to the shelf, marked हाँ कहा',
      },
      spotlights: [
        { node: 'signin', line: '*Sign in* saves their details, but adds a step' },
        { node: 'guideOff', line: '*Guide off* for people comfortable with apps' },
      ],
      notes:
        "The whole seeker flow in three stops: meet your guide, find a job, say Haan.\n\nGender picks the guide, and anyone can pick for themselves. Four questions, by voice or by tapping, and an under-18 gets no jobs rather than jobs they can't take. Then the shelf, where browsing is separate from deciding, and one card at a time, read out loud. Next and Previous buttons move between cards, and the guide points them out the first time. Na or Report opens the next one. When the matches run out, change places or add work.\n\nTwo boxes are new since the first build. Sign in is now built in the prototype; guide off isn't yet.\n\nFirst, sign in. [Next] The first Haan now asks for a phone number and a four-digit PIN. I realised the data had to live somewhere: everything they've told the guide was only in one phone's browser. It does add friction, one more step between Haan and congratulations, so I'd watch drop-off at that step. I first drew it with a password, then changed it to a PIN: a password is hard to make, remember and type for someone who prefers voice, and a PIN works like the UPI PIN they already use.\n\n[Next] Second, an edge case: people who are comfortable with apps. For them the guide talking on every screen gets annoying. A small text button turns her off, she shrinks to a face in the top bar, and one tap brings her back.",
    },

    {
      kind: 'screens',
      act: 3,
      title: 'The app: seeker side',
      headline: 'Built to be *heard,* not read.',
      screens: [
        { file: 'screens/s01.jpg', caption: 'Welcome' },
        { file: 'screens/s02.jpg', caption: 'Gender picks the guide' },
        { file: 'screens/s03.jpg', caption: 'Name, read back' },
        { file: 'screens/s04.jpg', caption: 'Pick all your work' },
        { file: 'screens/s05.jpg', caption: 'Where to work' },
        { file: 'screens/s06.jpg', caption: 'Job shelf' },
        { file: 'screens/s07.jpg', caption: 'Say “Haan”' },
        { file: 'screens/s08.jpg', caption: 'Phone, first time only' },
        { file: 'screens/s09.jpg', caption: 'Application sent' },
        { file: 'screens/s10.jpg', caption: 'Proof, optional' },
      ],
      highlight: [6, 7],
      notes:
        "These are real screens from the working prototype, in the order Sunita meets them. Every line is spoken by the guide, in Hindi or English, and every question can be answered by voice or by tapping.\n\nSaying she's a woman gives her Lakshmi; a man would get Gopal, and anyone can switch in one tap. Her name is read back so she can fix it. She picks all the work she knows and every place that suits her.\n\nThe two that matter most are the job shelf, photo cards she can browse, and the job card, where one tap or one word says Haan. Haan is the whole application. After screen 8, her phone number, she now signs in or makes an account with a four-digit PIN. Proof of skill comes after, and she can skip it.\n\nIt's live: a web app for Chrome on Android. The jobs are sample data.",
    },

    {
      kind: 'iterations',
      act: 3,
      title: 'What changed',
      headline: 'What changed after I *built it.*',
      items: [
        {
          num: '01',
          title: 'Haan is the whole application',
          before: 'iterations/01-before.jpg',
          after: 'iterations/01-after.jpg',
          why: 'Proof of skill moved after it, and can be skipped.',
        },
        {
          num: '04 · 09',
          title: 'A shelf of photo cards',
          before: 'iterations/04-before.jpg',
          after: 'iterations/04-after.jpg',
          why: 'Browse every match, then decide on one card.',
        },
        {
          num: '07',
          title: 'One language at a time',
          before: 'iterations/07-before.jpg',
          after: 'iterations/07-after.jpg',
          why: 'Two languages at once was noise.',
        },
        {
          num: '08',
          title: 'Warmer, chunkier, clearer',
          before: 'iterations/08-before.jpg',
          after: 'iterations/08-after.jpg',
          why: "Buttons look pressable; picks take the guide's colour.",
        },
      ],
      notes:
        "Building it and walking through it changed the design. Four of the eleven iterations, each logged with before and after screenshots.\n\nOne: the deck promised that saying Haan is the whole application, and my first build broke that promise. Proof of skill came first, and on the 'I've never done this' path there was no way to skip it. Now Haan plus a phone number sends the application, and proof is optional, afterwards.\n\nFour and nine: one card at a time took choice away. Every Na lost a job for good. So I split browsing from deciding: a shelf of every match, now two columns of photo cards, and one full card to decide on. Nine came from my own review: a list of rows still felt overwhelming.\n\nSeven: Hindi with English under it was noise. Now it's one language at a time, Hindi, Gujarati or English, switchable from every screen.\n\nEight: the first build looked flat. I took Duolingo's patterns, not its look: buttons that look pressable, picks in the guide's colour, the guide beside a speech bubble, and a congratulations that feels like one.\n\nThe rest, if asked: pick more than one skill or place, language in one tap, sticky buttons, and mic fixes after I tried it on my own phone.\n\nTwelve and fourteen are built: sign in after the first Haan, because the data has to live somewhere, even though it adds friction, with a four-digit PIN instead of a password, because a password is hard for people who prefer voice. Thirteen, turning the guide off for people comfortable with apps, is designed but not built yet.\n\nFifteen, built today, came from Lokal's own app. When I installed it in Gujarat, it asked for my location and switched to Gujarati, and I couldn't find a way back to Hindi or English, so I couldn't go on. So in Saathi, Hindi and English are always on screen as a way back, and a ⋯ beside them opens more languages, each in its own script. The others are marked coming soon for now.\n\nSeventeen: subtitles. Everything the guide says is written too, for someone who can't turn the sound up. Now the words fill from grey to black as she speaks, so you can see she's talking and where she's got to. Someone who can't hear and can't read is the case I've left for later: how to nudge them to turn the volume up.",
    },

    {
      kind: 'screens',
      act: 3,
      title: 'The app: employer side',
      headline: "The recruiter app gets *people who've already said yes.*",
      screens: [
        { file: 'screens/s11.png', caption: 'Make your job reel' },
        {
          file: 'screens/s12.png',
          caption: 'Pick the face of your video',
          avatarGrid: [
            { name: 'Lakshmi', image: 'illustrations/lakshmi.png', selected: true },
            { name: 'Gopal', image: 'illustrations/gopal.png' },
            { name: 'Barber', image: 'illustrations/barber.png' },
            { name: 'Electrician', image: 'illustrations/electrician.png' },
            { name: 'Plumber', image: 'illustrations/plumber.png' },
          ],
        },
        { file: 'screens/s13.png', caption: 'Ready-to-call lead' },
      ],
      notes:
        "Employers either record their own job reel, or let AI make one, fronted by an avatar they pick: Sakhis and Mitras, plus barber, electrician and plumber characters.\n\nLokal's own recruiter job posts target 10 interview lineups for every 1 joining a day, so most effort is lost between 'interested' and 'joined'. A lead who has already said Haan and given a phone number is warmer.",
    },

    {
      kind: 'metrics',
      act: 3,
      theme: 'dark',
      title: "How we'll know",
      headline: "How we'll *know*",
      columns: [
        {
          label: 'Seekers',
          items: ['Finish meeting their guide', '“Haan” in the first session', 'Proof of skill added'],
        },
        {
          label: 'Employers',
          items: ['Leads called within 24 hours', 'Interview show-up', 'Joinings per posting'],
        },
        {
          label: 'Guardrails',
          items: ['Fake or unsafe job reports', 'Drop-off on the first screen', 'Drop-off at sign in'],
          tone: 'guard',
        },
      ],
      support: '*First test:* 5 people, 3 screens, 5 minutes.',
      notes:
        "Seekers: do they finish meeting their guide, do they say Haan at least once in their first session, and how many add proof of skill? The first-session Haan is the one number I'd watch, paired with how many Haans employers actually call.\n\nEmployers: are leads called within 24 hours, do people show up, and how many joinings does each posting get?\n\nGuardrails: reports of fake or unsafe jobs, drop-off on the very first screen, and drop-off at sign in, the step that adds friction after the first Haan.\n\nThe first test is small: 5 people, 3 screens, 5 minutes.",
    },

    {
      kind: 'close',
      act: 3,
      title: 'Thank you',
      thanks: { hi: 'धन्यवाद', en: 'Thank you' },
      contact: [
        { label: 'Name', value: 'Bimanshu Vatsa' },
        { label: 'Site', value: 'bimanshu.com' },
        { label: 'Email', value: 'bimanshuvatsa@gmail.com' },
      ],
      disclaimer: 'Unofficial concept · not affiliated with Lokal',
      guides: [
        { name: 'Lakshmi', image: 'illustrations/lakshmi.png' },
        { name: 'Gopal', image: 'illustrations/gopal.png' },
      ],
      notes:
        "Thank you. I'm happy to go deeper into any screen, the research, or how I'd test the guesses.",
    },
  ],
};

export default deck;
