// Everything the guides say. Each line is spoken from a recording and shown as
// text, in the person's language first with English under it (APP_HANDOFF
// rules 1 and 2).
//
// Lines hold no names or numbers, so every one can be recorded ahead of time
// (APP_HANDOFF section 5). Names and numbers show on screen as chips instead.
//
// Hindi and Gujarati drafted by Claude. Have a native speaker review every line
// before it's recorded.

import type { Lang } from '../lib/i18n'

export type GuideId = 'lakshmi' | 'gopal'
export type Gender = 'woman' | 'man' | 'unsaid'

type Entry = {
  hi: string
  en: string
  gu: string
  /** Gopal's Hindi, where the speaker's gender changes a word. */
  hiGopal?: string
  /** Gopal's Gujarati, where the speaker's gender changes a word. */
  guGopal?: string
  /** Spoken by this guide only, whoever the person picked. */
  only?: GuideId
  /**
   * Bumped when the wording changes. The recording for the new words is
   * `{id}.v{v}.mp3`, so the old recording (kept as the case study's "before")
   * is never played under new words. Until the new one is recorded the line
   * shows as a caption and stays silent.
   */
  v?: number
}

export const LINES = {
  // Welcome: both guides greet together, then Lakshmi asks.
  hello_l: { hi: 'नमस्ते! मैं लक्ष्मी हूँ।', en: 'Namaste! I’m Lakshmi.', gu: 'નમસ્તે! હું લક્ષ્મી છું.', only: 'lakshmi' },
  hello_g: { hi: 'और मैं गोपाल।', en: 'And I’m Gopal.', gu: 'અને હું ગોપાલ.', only: 'gopal' },
  gender_ask: {
    hi: 'शुरू करने से पहले बताइए, आप महिला हैं या पुरुष?',
    en: 'Before we start, tell us: are you a woman or a man?',
    gu: 'શરૂ કરતાં પહેલાં કહો, તમે મહિલા છો કે પુરુષ?',
    only: 'lakshmi',
  },
  pick_guide: {
    hi: 'किससे बात करनी है? किसी एक को चुनिए।',
    en: 'Who would you like to talk to? Pick one.',
    gu: 'કોની સાથે વાત કરવી છે? કોઈ એકને પસંદ કરો.',
    only: 'gopal',
  },

  // Getting to know the person
  intro: {
    hi: 'मैं आपकी अगली नौकरी ढूँढने में आपकी मदद करने वाली हूँ। क्या मैं आपका नाम जान सकती हूँ?',
    hiGopal: 'मैं आपकी अगली नौकरी ढूँढने में आपकी मदद करने वाला हूँ। क्या मैं आपका नाम जान सकता हूँ?',
    en: 'I’m here to help you find your next job. May I know your name?',
    gu: 'હું તમારી આગલી નોકરી શોધવામાં તમારી મદદ કરીશ. શું હું તમારું નામ જાણી શકું?',
  },
  heard_right: { hi: 'क्या मैंने सही सुना?', en: 'Did I hear that right?', gu: 'શું મેં બરાબર સાંભળ્યું?' },
  age_ask: { hi: 'आपकी उम्र कितनी है?', en: 'How old are you?', gu: 'તમારી ઉંમર કેટલી છે?' },
  is_right: { hi: 'क्या यह सही है?', en: 'Is this right?', gu: 'શું આ બરાબર છે?' },

  // Iteration 03: the skills and places questions now say that several can be picked.
  skills_n: {
    hi: 'आपको कौन-कौन से काम आते हैं? बोलकर बताइए, या नीचे की तस्वीरों में से सब चुनिए।',
    en: 'Which kinds of work do you know? Say them, or pick all that fit from the pictures below.',
    gu: 'તમને કયાં કયાં કામ આવડે છે? બોલીને કહો, અથવા નીચેનાં ચિત્રોમાંથી બધાં પસંદ કરો.',
    v: 2,
  },
  skills_w: {
    hi: 'आप कौन-कौन से काम जानती हैं? बोलकर बताइए, या नीचे की तस्वीरों में से सब चुनिए।',
    en: 'Which kinds of work do you know? Say them, or pick all that fit from the pictures below.',
    gu: 'તમને કયાં કયાં કામ આવડે છે? બોલીને કહો, અથવા નીચેનાં ચિત્રોમાંથી બધાં પસંદ કરો.',
    v: 2,
  },
  skills_m: {
    hi: 'आप कौन-कौन से काम जानते हैं? बोलकर बताइए, या नीचे की तस्वीरों में से सब चुनिए।',
    en: 'Which kinds of work do you know? Say them, or pick all that fit from the pictures below.',
    gu: 'તમને કયાં કયાં કામ આવડે છે? બોલીને કહો, અથવા નીચેનાં ચિત્રોમાંથી બધાં પસંદ કરો.',
    v: 2,
  },
  places_n: {
    hi: 'आपके लिए कहाँ-कहाँ काम करना ठीक रहेगा? घर के पास, अपने शहर में, दूसरे शहर में। जितनी जगहें ठीक लगें, सब चुनिए।',
    en: 'Where would you like to work? Near home, in your town, another city: pick every one that works for you.',
    gu: 'તમારા માટે ક્યાં ક્યાં કામ કરવું ઠીક રહેશે? ઘરની નજીક, તમારા શહેરમાં, બીજા શહેરમાં. જેટલી જગ્યા ઠીક લાગે, બધી પસંદ કરો.',
    v: 2,
  },
  places_w: {
    hi: 'आप कहाँ-कहाँ काम करना चाहेंगी? घर के पास, अपने शहर में, दूसरे शहर में। जितनी जगहें ठीक लगें, सब चुनिए।',
    en: 'Where would you like to work? Near home, in your town, another city: pick every one that works for you.',
    gu: 'તમારા માટે ક્યાં ક્યાં કામ કરવું ઠીક રહેશે? ઘરની નજીક, તમારા શહેરમાં, બીજા શહેરમાં. જેટલી જગ્યા ઠીક લાગે, બધી પસંદ કરો.',
    v: 2,
  },
  places_m: {
    hi: 'आप कहाँ-कहाँ काम करना चाहेंगे? घर के पास, अपने शहर में, दूसरे शहर में। जितनी जगहें ठीक लगें, सब चुनिए।',
    en: 'Where would you like to work? Near home, in your town, another city: pick every one that works for you.',
    gu: 'તમારા માટે ક્યાં ક્યાં કામ કરવું ઠીક રહેશે? ઘરની નજીક, તમારા શહેરમાં, બીજા શહેરમાં. જેટલી જગ્યા ઠીક લાગે, બધી પસંદ કરો.',
    v: 2,
  },
  retry: {
    hi: 'माफ़ कीजिए, मैं ठीक से सुन नहीं पाई। एक बार फिर बोलिए?',
    hiGopal: 'माफ़ कीजिए, मैं ठीक से सुन नहीं पाया। एक बार फिर बोलिए?',
    en: 'Sorry, I didn’t catch that. Could you say it again?',
    gu: 'માફ કરજો, હું બરાબર સાંભળી ન શકી. ફરી એક વાર બોલશો?',
    guGopal: 'માફ કરજો, હું બરાબર સાંભળી ન શક્યો. ફરી એક વાર બોલશો?',
  },
  fallback_type: {
    hi: 'कोई बात नहीं। नीचे लिखकर बता दीजिए।',
    en: 'That’s okay. You can type it below.',
    gu: 'કોઈ વાંધો નહીં. નીચે લખીને કહો.',
  },
  fallback_pick: {
    hi: 'कोई बात नहीं। नीचे तस्वीर चुन लीजिए।',
    en: 'That’s okay. Pick a picture below.',
    gu: 'કોઈ વાંધો નહીં. નીચે ચિત્ર પસંદ કરી લો.',
  },
  under18: {
    hi: 'अभी आपकी उम्र अठारह साल से कम है, इसलिए मैं अभी नौकरियाँ नहीं दिखा सकती। अठारह साल के होते ही फिर आइए।',
    hiGopal:
      'अभी आपकी उम्र अठारह साल से कम है, इसलिए मैं अभी नौकरियाँ नहीं दिखा सकता। अठारह साल के होते ही फिर आइए।',
    en: 'You’re under 18, so I can’t show you jobs yet. Come back when you turn 18.',
    gu: 'હજુ તમારી ઉંમર અઢાર વર્ષથી ઓછી છે, એટલે હું હમણાં નોકરીઓ બતાવી શકું નહીં. અઢાર વર્ષના થાઓ ત્યારે ફરી આવજો.',
  },

  // Jobs (iteration 04: a shelf first, then one card at a time)
  shelf_intro: {
    hi: 'ये रहीं कुछ नौकरियाँ, आपके काम और जगह के हिसाब से। कोई भी चुनिए, मैं उसके बारे में पूरा बताऊँगी।',
    hiGopal: 'ये रहीं कुछ नौकरियाँ, आपके काम और जगह के हिसाब से। कोई भी चुनिए, मैं उसके बारे में पूरा बताऊँगा।',
    en: 'Here are some jobs that fit your work and places. Pick any one and I’ll tell you all about it.',
    gu: 'આ રહી થોડી નોકરીઓ, તમારા કામ અને જગ્યા પ્રમાણે. કોઈ પણ પસંદ કરો, હું તેના વિશે બધું કહીશ.',
  },
  jobs_found: {
    hi: 'आपके लिए कुछ नौकरियाँ मिली हैं। चलिए देखते हैं!',
    en: 'I found some jobs for you. Let’s take a look!',
    gu: 'તમારા માટે થોડી નોકરીઓ મળી છે. ચાલો જોઈએ!',
  },
  job_na: {
    hi: 'कोई बात नहीं। यह रही अगली नौकरी।',
    en: 'No problem. Here’s the next one.',
    gu: 'કોઈ વાંધો નહીં. આ રહી આગલી નોકરી.',
  },
  // Said once, after the first job card is read out, when there's more than one job.
  job_nav: {
    hi: 'दूसरी नौकरी के लिए “अगली” दबाइए, पिछली के लिए “पिछली”।',
    en: 'Press Next for another job, or Previous to go back.',
    gu: 'બીજી નોકરી માટે “આગલી” દબાવો, પાછલી માટે “પાછલી”.',
  },
  jobs_none: {
    hi: 'अभी के लिए इतनी ही नौकरियाँ हैं। नई नौकरी आते ही मैं बताऊँगी।',
    hiGopal: 'अभी के लिए इतनी ही नौकरियाँ हैं। नई नौकरी आते ही मैं बताऊँगा।',
    en: 'That’s all for now. I’ll tell you as soon as a new job comes in.',
    gu: 'અત્યારે આટલી જ નોકરીઓ છે. નવી નોકરી આવતાં જ હું કહીશ.',
  },

  // Applying (iteration 01: Haan plus a phone number is the whole application)
  phone_ask: {
    hi: 'बहुत बढ़िया! आगे बढ़ने से पहले अपना फ़ोन नंबर बताइए।',
    en: 'Great! Before we go on, tell me your phone number.',
    gu: 'ખૂબ સરસ! આગળ વધતાં પહેલાં તમારો ફોન નંબર કહો.',
  },
  // Sign in or create an account (iterations 12 and 14). The PIN is typed on
  // the number pad, never spoken, and the guide never says its digits.
  pin_create: {
    hi: 'अब अपना खाता बनाइए। चार अंकों का एक नया PIN चुनिए, और इसे याद रखिए।',
    en: 'Now let’s make your account. Choose a new 4-digit PIN, and remember it.',
    gu: 'હવે તમારું ખાતું બનાવીએ. ચાર અંકનો નવો PIN પસંદ કરો, અને એ યાદ રાખજો.',
  },
  pin_confirm: {
    hi: 'एक बार फिर वही PIN डालिए।',
    en: 'Enter the same PIN once more.',
    gu: 'એ જ PIN ફરી એક વાર નાખો.',
  },
  pin_mismatch: {
    hi: 'दोनों PIN अलग हैं। फिर से नया PIN चुनिए।',
    en: 'The two PINs don’t match. Choose your PIN again.',
    gu: 'બંને PIN અલગ છે. ફરીથી નવો PIN પસંદ કરો.',
  },
  pin_enter: {
    hi: 'इस नंबर का खाता पहले से है। अपना PIN डालिए।',
    en: 'This number already has an account. Enter your PIN.',
    gu: 'આ નંબરનું ખાતું પહેલેથી છે. તમારો PIN નાખો.',
  },
  pin_wrong: {
    hi: 'यह PIN सही नहीं है। फिर से डालिए।',
    en: 'That PIN isn’t right. Try again.',
    gu: 'આ PIN સાચો નથી. ફરીથી નાખો.',
  },
  pin_forgot: {
    hi: 'कोई बात नहीं। एक नया PIN चुनिए।',
    en: 'No problem. Choose a new PIN.',
    gu: 'કોઈ વાંધો નહીં. નવો PIN પસંદ કરો.',
  },
  congrats: {
    hi: 'बधाई हो! आपकी जानकारी इस नौकरी के लिए भेज दी गई है।',
    en: 'Congratulations! Your details have been sent for this job.',
    gu: 'અભિનંદન! તમારી માહિતી આ નોકરી માટે મોકલી દેવામાં આવી છે.',
  },
  contact_ask: {
    hi: 'काम देने वाले आपसे कैसे बात करें? व्हाट्सऐप पर, फ़ोन पर, या मैसेज से?',
    en: 'How should the employer reach you? WhatsApp, a phone call, or SMS?',
    gu: 'કામ આપનાર તમારી સાથે કેવી રીતે વાત કરે? વોટ્સએપ પર, ફોન પર, કે મેસેજથી?',
  },
  proof_offer: {
    hi: 'चाहें तो काम देने वाले को अपने काम के बारे में थोड़ा और बताइए।',
    en: 'If you like, tell the employer a little more about your work.',
    gu: 'ઇચ્છો તો કામ આપનારને તમારા કામ વિશે થોડું વધુ કહો.',
  },
  proof_ask: {
    hi: 'क्या आपने पहले कहीं यह काम किया है?',
    en: 'Have you done this work anywhere before?',
    gu: 'શું તમે પહેલાં ક્યાંય આ કામ કર્યું છે?',
  },
  proof_yes: {
    hi: 'बहुत अच्छा! अपने काम की एक फ़ोटो या छोटा वीडियो दिखाइए, या बोलकर बताइए कि आपने कहाँ काम किया।',
    en: 'Great! Show a photo or a short video of your work, or tell me where you worked.',
    gu: 'ખૂબ સરસ! તમારા કામનો એક ફોટો કે નાનો વીડિયો બતાવો, અથવા બોલીને કહો કે તમે ક્યાં કામ કર્યું.',
  },
  proof_no: {
    hi: 'कोई बात नहीं। बोलकर बताइए, आपने यह काम कैसे सीखा?',
    en: 'That’s okay. Tell me how you learned this work.',
    gu: 'કોઈ વાંધો નહીં. બોલીને કહો, તમે આ કામ કેવી રીતે શીખ્યા?',
  },
  next_job: { hi: 'अब अगली नौकरी देखें?', en: 'Shall we look at the next job?', gu: 'હવે આગલી નોકરી જોઈએ?' },

  // Iteration 13: said once, as the person turns the guide off and she moves
  // up to the top bar.
  guide_off: {
    hi: 'मैं यहाँ ऊपर हूँ। जब भी ज़रूरत हो, मुझे बुला लीजिए।',
    en: 'I’ll be up here. Tap me whenever you need me.',
    gu: 'હું અહીં ઉપર છું. જરૂર પડે ત્યારે મને બોલાવી લેજો.',
  },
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
  'guide_off',
]
export const APPLY_LINES: LineId[] = [
  'shelf_intro',
  'jobs_found',
  'job_na',
  'job_nav',
  'jobs_none',
  'phone_ask',
  'pin_create',
  'pin_confirm',
  'pin_mismatch',
  'pin_enter',
  'pin_wrong',
  'pin_forgot',
  'congrats',
  'contact_ask',
  'proof_offer',
  'proof_ask',
  'proof_yes',
  'proof_no',
  'next_job',
]

/** A line as spoken: the words in the person's language, and the recording. */
export type Said = { text: string; lang: Lang; audio: string }

/** Where a guide's recordings for a language live. Hindi stays at the top level, as it was first. */
export function audioDir(guide: GuideId, lang: Lang) {
  return lang === 'hi' ? `/audio/${guide}` : `/audio/${guide}/${lang}`
}

export function lineFile(id: LineId) {
  const entry: Entry = LINES[id]
  return entry.v ? `${id}.v${entry.v}` : id
}

export function say(id: LineId, guide: GuideId, lang: Lang = 'hi'): Said {
  const entry: Entry = LINES[id]
  const speaker = entry.only ?? guide
  const gopal = speaker === 'gopal'
  const text =
    lang === 'gu'
      ? (gopal && entry.guGopal) || entry.gu
      : lang === 'en'
        ? entry.en
        : (gopal && entry.hiGopal) || entry.hi
  return { text, lang, audio: `${audioDir(speaker, lang)}/${lineFile(id)}.mp3` }
}

/** The skills and places questions read more naturally in the listener's own form. */
export function skillsLine(gender: Gender | null): LineId {
  return gender === 'woman' ? 'skills_w' : gender === 'man' ? 'skills_m' : 'skills_n'
}
export function placesLine(gender: Gender | null): LineId {
  return gender === 'woman' ? 'places_w' : gender === 'man' ? 'places_m' : 'places_n'
}
