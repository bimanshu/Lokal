// Everything the guides say. Each line is spoken from a recording and shown as
// text, Hindi first with English under it (APP_HANDOFF rules 1 and 2).
//
// Lines hold no names or numbers, so every one can be recorded ahead of time
// (APP_HANDOFF section 5). Names and numbers show on screen as chips instead.
//
// Hindi drafted by Claude. Have a native speaker review every line.

export type GuideId = 'lakshmi' | 'gopal'
export type Gender = 'woman' | 'man' | 'unsaid'

type Entry = {
  hi: string
  en: string
  /** Gopal's Hindi, where the speaker's gender changes a word. */
  hiGopal?: string
  /** Spoken by this guide only, whoever the person picked. */
  only?: GuideId
}

export const LINES = {
  // Welcome: both guides greet together, then Lakshmi asks.
  hello_l: { hi: 'नमस्ते! मैं लक्ष्मी हूँ।', en: 'Namaste! I’m Lakshmi.', only: 'lakshmi' },
  hello_g: { hi: 'और मैं गोपाल।', en: 'And I’m Gopal.', only: 'gopal' },
  gender_ask: {
    hi: 'शुरू करने से पहले बताइए, आप महिला हैं या पुरुष?',
    en: 'Before we start, tell us: are you a woman or a man?',
    only: 'lakshmi',
  },
  pick_guide: {
    hi: 'किससे बात करनी है? किसी एक को चुनिए।',
    en: 'Who would you like to talk to? Pick one.',
    only: 'gopal',
  },

  // Getting to know the person
  intro: {
    hi: 'मैं आपकी अगली नौकरी ढूँढने में आपकी मदद करने वाली हूँ। क्या मैं आपका नाम जान सकती हूँ?',
    hiGopal: 'मैं आपकी अगली नौकरी ढूँढने में आपकी मदद करने वाला हूँ। क्या मैं आपका नाम जान सकता हूँ?',
    en: 'I’m here to help you find your next job. May I know your name?',
  },
  heard_right: { hi: 'क्या मैंने सही सुना?', en: 'Did I hear that right?' },
  age_ask: { hi: 'आपकी उम्र कितनी है?', en: 'How old are you?' },
  is_right: { hi: 'क्या यह सही है?', en: 'Is this right?' },
  skills_n: {
    hi: 'आपको कौन-सा काम आता है? बोलकर बताइए, या नीचे तस्वीर चुनिए।',
    en: 'What work do you know? Say it, or pick a picture below.',
  },
  skills_w: {
    hi: 'आप कौन-सा काम जानती हैं? बोलकर बताइए, या नीचे तस्वीर चुनिए।',
    en: 'What work do you know? Say it, or pick a picture below.',
  },
  skills_m: {
    hi: 'आप कौन-सा काम जानते हैं? बोलकर बताइए, या नीचे तस्वीर चुनिए।',
    en: 'What work do you know? Say it, or pick a picture below.',
  },
  places_n: {
    hi: 'आपके लिए कहाँ काम करना ठीक रहेगा? घर के पास, अपने शहर में, या किसी दूसरे शहर में?',
    en: 'Where would you like to work? Near home, in your town, or in another city?',
  },
  places_w: {
    hi: 'आप कहाँ काम करना चाहेंगी? घर के पास, अपने शहर में, या किसी दूसरे शहर में?',
    en: 'Where would you like to work? Near home, in your town, or in another city?',
  },
  places_m: {
    hi: 'आप कहाँ काम करना चाहेंगे? घर के पास, अपने शहर में, या किसी दूसरे शहर में?',
    en: 'Where would you like to work? Near home, in your town, or in another city?',
  },
  retry: {
    hi: 'माफ़ कीजिए, मैं ठीक से सुन नहीं पाई। एक बार फिर बोलिए?',
    hiGopal: 'माफ़ कीजिए, मैं ठीक से सुन नहीं पाया। एक बार फिर बोलिए?',
    en: 'Sorry, I didn’t catch that. Could you say it again?',
  },
  fallback_type: { hi: 'कोई बात नहीं। नीचे लिखकर बता दीजिए।', en: 'That’s okay. You can type it below.' },
  fallback_pick: { hi: 'कोई बात नहीं। नीचे तस्वीर चुन लीजिए।', en: 'That’s okay. Pick a picture below.' },
  under18: {
    hi: 'अभी आपकी उम्र अठारह साल से कम है, इसलिए मैं अभी नौकरियाँ नहीं दिखा सकती। अठारह साल के होते ही फिर आइए।',
    hiGopal:
      'अभी आपकी उम्र अठारह साल से कम है, इसलिए मैं अभी नौकरियाँ नहीं दिखा सकता। अठारह साल के होते ही फिर आइए।',
    en: 'You’re under 18, so I can’t show you jobs yet. Come back when you turn 18.',
  },

  // Jobs and applying
  jobs_found: { hi: 'आपके लिए कुछ नौकरियाँ मिली हैं। चलिए देखते हैं!', en: 'I found some jobs for you. Let’s take a look!' },
  job_na: { hi: 'कोई बात नहीं। यह रही अगली नौकरी।', en: 'No problem. Here’s the next one.' },
  jobs_none: {
    hi: 'अभी के लिए इतनी ही नौकरियाँ हैं। नई नौकरी आते ही मैं बताऊँगी।',
    hiGopal: 'अभी के लिए इतनी ही नौकरियाँ हैं। नई नौकरी आते ही मैं बताऊँगा।',
    en: 'That’s all for now. I’ll tell you as soon as a new job comes in.',
  },
  phone_ask: {
    hi: 'बहुत बढ़िया! आगे बढ़ने से पहले अपना फ़ोन नंबर बताइए।',
    en: 'Great! Before we go on, tell me your phone number.',
  },
  proof_ask: { hi: 'क्या आपने पहले कहीं यह काम किया है?', en: 'Have you done this work anywhere before?' },
  proof_yes: {
    hi: 'बहुत अच्छा! अपने काम की एक फ़ोटो या छोटा वीडियो दिखाइए, या बोलकर बताइए कि आपने कहाँ काम किया।',
    en: 'Great! Show a photo or a short video of your work, or tell me where you worked.',
  },
  proof_no: { hi: 'कोई बात नहीं। बोलकर बताइए, आपने यह काम कैसे सीखा?', en: 'That’s okay. Tell me how you learned this work.' },
  congrats: {
    hi: 'बधाई हो! आपकी जानकारी इस नौकरी के लिए भेज दी गई है।',
    en: 'Congratulations! Your details have been sent for this job.',
  },
  contact_ask: {
    hi: 'काम देने वाले आपसे कैसे बात करें? व्हाट्सऐप पर, फ़ोन पर, या मैसेज से?',
    en: 'How should the employer reach you? WhatsApp, a phone call, or SMS?',
  },
  next_job: { hi: 'अब अगली नौकरी देखें?', en: 'Shall we look at the next job?' },
} satisfies Record<string, Entry>

export type LineId = keyof typeof LINES

/** Which recording batch each line goes in (scripts/voice-batches.ts). */
export const ONBOARDING_LINES: LineId[] = [
  'intro',
  'heard_right',
  'age_ask',
  'is_right',
  'skills_n',
  'skills_w',
  'skills_m',
  'places_n',
  'places_w',
  'places_m',
  'retry',
  'fallback_type',
  'fallback_pick',
  'under18',
]
export const APPLY_LINES: LineId[] = [
  'jobs_found',
  'job_na',
  'jobs_none',
  'phone_ask',
  'proof_ask',
  'proof_yes',
  'proof_no',
  'congrats',
  'contact_ask',
  'next_job',
]

export type Said = { hi: string; en: string; audio: string }

export function say(id: LineId, guide: GuideId): Said {
  const entry: Entry = LINES[id]
  const speaker = entry.only ?? guide
  const hi = speaker === 'gopal' && entry.hiGopal ? entry.hiGopal : entry.hi
  return { hi, en: entry.en, audio: `/audio/${speaker}/${id}.mp3` }
}

/** The skills and places questions read more naturally in the listener's own form. */
export function skillsLine(gender: Gender | null): LineId {
  return gender === 'woman' ? 'skills_w' : gender === 'man' ? 'skills_m' : 'skills_n'
}
export function placesLine(gender: Gender | null): LineId {
  return gender === 'woman' ? 'places_w' : gender === 'man' ? 'places_m' : 'places_n'
}
