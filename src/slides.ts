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

import type { Deck } from './types';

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
      headline: 'In Bharat, your next job depends on *who you know.*',
      beats: [
        { label: 'The work', text: 'Outside farming, most work is blue- or grey-collar.' },
        { label: 'How it’s found', text: 'Through friends and relatives, not job boards.' },
        { label: 'The gap', text: 'Phones have reached villages. The right friend hasn’t.' },
      ],
      support: "If you can't read the job post and don't know the right person, *work is luck.*",
      notes:
        "Here's the story in three beats, and the next three slides prove each one.\n\nOne: outside farming, most of India's work is blue- and grey-collar. Two: those jobs travel through friends and relatives, not job boards. Three: the phone has reached the village, but the friend who knows about the job hasn't.\n\nMy barber in Vadodara left his home state with one phone number. A friend of a friend found him his job. I grew up in Bihar, and that's how almost everyone I know found work.",
    },

    {
      kind: 'chart',
      act: 1,
      title: 'The work',
      eyebrow: '01 · The work',
      headline: 'Outside farming, 3 in 4 workers are *blue- or grey-collar.*',
      support: 'Security guards, electricians, house helps, drivers, tailors. *Saathi is built for them.*',
      charts: [
        {
          title: 'Kind of work, share of employed workers, 2022',
          orientation: 'bars',
          max: 50,
          bars: [
            {
              label: 'Blue- and grey-collar',
              value: 39.0,
              display: '~154M · 39.0%',
              note: 'e.g. security guards, electricians, house helps',
            },
            {
              label: 'White-collar',
              value: 12.9,
              display: '~51M · 12.9%',
              note: 'e.g. office, tech, finance',
              muted: true,
            },
            {
              label: 'Agriculture',
              value: 48.1,
              display: '~190M · 48.1%',
              note: 'e.g. farm work',
              muted: true,
            },
          ],
          source: 'Source: Redseer estimate from CMIE and PLFS data, Omidyar Network India, 2022',
        },
        {
          title: 'Industry, share of all workers, 2022–23',
          orientation: 'bars',
          max: 50,
          bars: [
            { label: 'Agriculture', value: 45.8, display: '45.8%', muted: true },
            { label: 'Construction', value: 13.0, display: '13.0%' },
            { label: 'Trade, hotels, restaurants', value: 12.1, display: '12.1%' },
            { label: 'Manufacturing', value: 11.4, display: '11.4%' },
            { label: 'Other services', value: 11.4, display: '11.4%' },
            { label: 'Transport, storage', value: 5.4, display: '5.4%' },
            { label: 'Electricity, water', value: 0.5, display: '0.5%' },
            { label: 'Mining', value: 0.3, display: '0.3%' },
          ],
          source: 'Source: PLFS 2022–23, Ministry of Labour press note',
        },
      ],
      notes:
        "Outside farming, blue- and grey-collar work outnumbers white-collar about 3 to 1: roughly 154 million people against 51 million (Redseer estimate, 2022). Headcounts vary by source, but every estimate puts blue- and grey-collar work as the clear majority outside farming.\n\nThe second chart shows where people work: construction, shops and hotels, factories, services and transport. More than half of India's workers are outside farming (PLFS 2022–23).\n\nThese are the people Saathi is for.",
    },

    {
      kind: 'chart',
      act: 1,
      title: 'How it’s found',
      eyebrow: '02 · How it’s found',
      headline: 'These jobs travel through *friends, not job boards.*',
      support: "*Lakshmi and Gopal are that friend* for people who don't have one.",
      stat: {
        figure: '63%',
        caption: 'of 1,824 interstate migrant workers in South India found work through friends or relatives',
        source: 'Source: South India Interstate Migration Survey, Dec 2025–Mar 2026',
      },
      charts: [
        {
          title: 'Jobs found through a referral, Mumbai',
          orientation: 'bars',
          max: 100,
          bars: [
            { label: 'Blue-collar jobs', value: 70, display: '70%' },
            { label: 'White-collar jobs', value: 44, display: '~44%', muted: true },
          ],
          source: 'Source: Munshi & Rosenzweig (2006), cited in Torsvik (2011)',
        },
      ],
      notes:
        "In a survey of 1,824 interstate migrant workers in South India, 62.7% found work through friends or relatives. An older Mumbai study found 70% of blue-collar jobs came through referrals, against about 44% of white-collar jobs.\n\nOutside farming, most Indians do blue- and grey-collar work, and most of them get it through a friend of a friend. Lakshmi and Gopal are that friend for people who don't have one.",
    },

    {
      kind: 'chart',
      act: 1,
      title: 'The gap',
      eyebrow: '03 · The gap',
      headline: "The phone is there. *The friend isn't.*",
      support: 'So Saathi is voice-first, made for reels and for the shared family phone.',
      charts: [
        {
          title: 'Rural households with a smartphone',
          orientation: 'columns',
          max: 100,
          bars: [
            { label: '2018', value: 36, display: '36%' },
            { label: '2022', value: 74, display: '74%' },
            { label: '2024', value: 84, display: '84%' },
          ],
          source: 'Source: ASER 2024, Pratham. NSO puts it at 82.1% in Jan–Mar 2025.',
        },
        {
          title: 'Rural adults (15+) who own a mobile phone',
          orientation: 'bars',
          max: 100,
          bars: [
            { label: 'Women', value: 48.4, display: '~48%' },
            { label: 'Men', value: 80.7, display: '80.7%', muted: true },
          ],
          source: 'Source: NSO telecom survey, Jan–Mar 2025',
        },
      ],
      notes:
        "Rural households with a smartphone went from 36% in 2018 to 84% in 2024 (ASER); NSO puts it at 82.1% in early 2025. Short video is now a daily habit in villages too.\n\nBut only about half of rural women own a phone of their own, against about 81% of men. So I designed voice-first, for reels, and for the shared family phone.\n\nThis shows access, not adoption. Whether people will use it is what I still need to test.",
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
          tags: ['Knows silai', 'Wants tailoring work near home', "Shares her husband's phone"],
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
        "These are proto-personas: built from one conversation, my own experience and research. I'm still testing them.\n\nSunita wants tailoring work close to home. Ramesh wants driver, helper or warehouse work: the blue- and grey-collar jobs from the charts.",
    },

    // ── Act 2: The problem I picked ────────────────────────────────────────
    {
      kind: 'solving',
      act: 2,
      theme: 'dark',
      title: "What I'm solving",
      headline: "What I'm *solving*",
      rows: [
        { icon: 'read', problem: "Can't read the job", answer: 'Lakshmi says it out loud.' },
        {
          icon: 'trust',
          problem: "Can't trust the job",
          answer: 'Verified employers, real photos, share with family.',
        },
        {
          icon: 'city',
          problem: 'No friend in the city',
          answer: 'Lakshmi and Gopal are that friend.',
        },
      ],
      support: '*Not now:* payments, skilling, bulk hiring.',
      notes:
        "Three problems, one answer each.\n\nIf you can't read the post, Lakshmi reads it out. If you can't trust it, you see a verified employer and real photos, and you can share it with family before you say yes. If you don't have a friend in the city, the guide becomes that friend.\n\nPayments, skilling and bulk hiring matter, but they come after the first match.",
    },

    {
      kind: 'assumptions',
      act: 2,
      title: "What I'm still guessing",
      headline: "What I'm still *guessing*",
      supported: {
        label: 'Supported',
        items: ['Jobs travel through friends', 'Phones are shared'],
      },
      toTest: {
        label: 'To test',
        items: [
          'Voice beats reading',
          'People trust an illustrated guide',
          'Up-down swipe needs no teaching',
          'Employers will make a job reel',
        ],
      },
      notes: "Each 'to test' has a test I'd run in week one.",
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
        "People choose their guide; it's never assigned by gender. Both are clearly illustrated, so nobody mistakes them for a real person.",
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
        no: { hi: 'नहीं', en: 'No' },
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
          { title: 'Make a reel', sub: 'Yourself or with an AI avatar', column: 4 },
          { title: 'Ready-to-call lead', column: 5 },
          { title: 'Book a slot', column: 6 },
        ],
      },
      seeker: {
        label: 'Seeker',
        steps: [
          { title: 'Meet your guide' },
          { title: "Who's using the phone?" },
          { title: 'About you' },
          { title: 'Job reels' },
          { title: 'Haan', hi: { hi: 'हाँ', en: 'Yes' } },
          { title: 'Voice intro' },
          { title: 'Interview reminder', sub: 'WhatsApp, call or SMS' },
        ],
      },
      link: { fromSeeker: 4, toEmployer: 1 },
      notes:
        "Two lanes, one handshake.\n\nThe seeker meets their guide, says who's using the phone, talks about themselves and swipes through job reels. A Haan plus a 15-second voice intro lands in the recruiter app as a lead that's ready to call.\n\nInterview reminders go by WhatsApp, voice call or SMS, because not everyone has WhatsApp.",
    },

    {
      kind: 'screens',
      act: 3,
      title: 'The app: seeker side',
      headline: 'Built to be *heard,* not read.',
      screens: [
        { file: 'screens/s01.png', caption: 'Meet your guide' },
        { file: 'screens/s02.png', caption: "Who's using the phone?" },
        { file: 'screens/s03.png', caption: 'What work you know' },
        { file: 'screens/s04.png', caption: 'How far you can go' },
        { file: 'screens/s05.png', caption: 'Job reels' },
        { file: 'screens/s06.png', caption: 'Is it safe?' },
        { file: 'screens/s07.png', caption: 'Say “Haan”' },
        { file: 'screens/s08.png', caption: 'Voice intro' },
        { file: 'screens/s09.png', caption: 'Interview booked' },
        { file: 'screens/s10.png', caption: 'Interview reminder' },
      ],
      highlight: [5, 7],
      notes:
        "Ten screens on the seeker side. Everything can be heard; reading is optional.\n\nThe two that matter most are the job reels and the decision screen, where one tap or one word says Haan.\n\nApplying is a 15-second voice intro instead of a form.",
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
        "Employers either record their own job reel, or let AI make one, fronted by an avatar they pick: Sakhis and Mitras, plus barber, electrician and plumber characters.\n\nLokal's own recruiter job posts target 10 interview lineups for every 1 joining a day, so most effort is lost between 'interested' and 'joined'. A lead who has already said Haan and sent a voice intro is warmer.",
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
          items: ['Finish meeting their guide', '“Haan” rate', 'Voice intros sent'],
        },
        {
          label: 'Employers',
          items: ['Leads called within 24 hours', 'Interview show-up', 'Joinings per posting'],
        },
        {
          label: 'Guardrails',
          items: ['Fake or unsafe job reports', 'Drop-off on the first screen'],
          tone: 'guard',
        },
      ],
      support: '*First test:* 5 people, 3 screens, 5 minutes.',
      notes:
        "Seekers: do they finish meeting their guide, how often do they say Haan, and do they send a voice intro?\n\nEmployers: are leads called within 24 hours, do people show up, and how many joinings does each posting get?\n\nGuardrails: reports of fake or unsafe jobs, and drop-off on the very first screen.\n\nThe first test is small: 5 people, 3 screens, 5 minutes.",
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
