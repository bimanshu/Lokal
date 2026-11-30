// The picture choices: gender, skills, places and how to be reached.
// Each label is spoken by the guide when its picture is tapped, from
// {audioDir}/{kind}_{id}.mp3. `words` are what speech recognition listens
// for, in Devanagari, Gujarati and Latin, with nuktas and chandrabindus folded
// away (see lib/hindi.ts).
//
// Gujarati labels and words drafted by Claude; a native speaker should review them.

import type { Lang } from '../lib/i18n'
import { audioDir, type Gender, type GuideId } from './script.ts'

export type Choice<Id extends string = string> = {
  id: Id
  hi: string
  gu: string
  en: string
  words: string[]
}

/** A choice's label in the person's language. */
export function label(c: { hi: string; gu: string; en: string }, lang: Lang) {
  return lang === 'gu' ? c.gu : lang === 'en' ? c.en : c.hi
}

export const GENDERS: (Choice<Gender> & { guide: GuideId | null })[] = [
  {
    id: 'woman',
    hi: 'महिला',
    gu: 'મહિલા',
    en: 'Woman',
    // Latin spellings too, for phones that write Hindi speech in English letters
    words: ['महिला', 'औरत', 'स्त्री', 'लड़की', 'મહિલા', 'સ્ત્રી', 'બહેન', 'છોકરી', 'woman', 'female', 'lady', 'mahila', 'aurat', 'stri', 'ladki'],
    guide: 'lakshmi',
  },
  {
    id: 'man',
    hi: 'पुरुष',
    gu: 'પુરુષ',
    en: 'Man',
    words: ['पुरुष', 'आदमी', 'मर्द', 'लड़का', 'પુરુષ', 'ભાઈ', 'માણસ', 'છોકરો', 'man', 'male', 'purush', 'purus', 'aadmi', 'admi', 'mard', 'ladka'],
    guide: 'gopal',
  },
  {
    id: 'unsaid',
    hi: 'नहीं बताना',
    gu: 'નથી કહેવું',
    en: 'Prefer not to say',
    words: ['नहीं बताना', 'नहीं', 'નથી કહેવું', 'નથી', 'not'],
    guide: null,
  },
]

export type SkillId =
  | 'tailoring'
  | 'cooking'
  | 'cleaning'
  | 'shop'
  | 'driving'
  | 'delivery'
  | 'warehouse'
  | 'security'
  | 'electrician'
  | 'plumbing'
  | 'beauty'
  | 'other'

export const SKILLS: Choice<SkillId>[] = [
  {
    id: 'tailoring',
    hi: 'सिलाई',
    gu: 'સિલાઈ',
    en: 'Tailoring',
    words: [
      'सिलाई', 'सिलना', 'सिल', 'दर्जी', 'टेलर', 'कपड़', 'ब्लाउज',
      'સિલાઈ', 'સીવ', 'દરજી', 'ટેલર', 'કપડાં', 'બ્લાઉઝ',
      'silai', 'tailor', 'stitch', 'sewing',
    ],
  },
  {
    id: 'cooking',
    hi: 'खाना बनाना',
    gu: 'રસોઈ',
    en: 'Cooking',
    words: [
      'खाना', 'रसोई', 'कुक', 'बावर्ची', 'रोटी', 'हलवाई',
      'રસોઈ', 'રસોઇ', 'જમવાનું', 'ખાવાનું', 'રસોઇયો', 'રોટલી', 'કૂક',
      'cook', 'chef', 'khana',
    ],
  },
  {
    id: 'cleaning',
    hi: 'साफ़-सफ़ाई',
    gu: 'સાફ-સફાઈ',
    en: 'Cleaning, house help',
    words: [
      'सफाई', 'साफ', 'झाड़ू', 'झाडू', 'पोछा', 'बर्तन', 'घर का काम', 'मेड', 'बाई',
      'સફાઈ', 'સાફ', 'કચરા', 'પોતું', 'વાસણ', 'ઘરકામ', 'કામવાળી',
      'clean', 'maid', 'house',
    ],
  },
  {
    id: 'shop',
    hi: 'दुकान का काम',
    gu: 'દુકાનનું કામ',
    en: 'Shop help',
    words: ['दुकान', 'सेल्स', 'काउंटर', 'शॉप', 'किराना', 'દુકાન', 'સેલ્સ', 'કાઉન્ટર', 'કરિયાણા', 'shop', 'sales', 'store'],
  },
  {
    id: 'driving',
    hi: 'गाड़ी चलाना',
    gu: 'ગાડી ચલાવવી',
    en: 'Driving',
    words: [
      'ड्राइवर', 'ड्राइविंग', 'गाड़ी', 'गाडी', 'टैक्सी', 'ट्रक', 'ड्राइव',
      'ડ્રાઇવર', 'ડ્રાઈવર', 'ડ્રાઇવિંગ', 'ગાડી', 'ટેક્સી', 'ટ્રક',
      'driver', 'driving', 'taxi',
    ],
  },
  {
    id: 'delivery',
    hi: 'डिलीवरी',
    gu: 'ડિલિવરી',
    en: 'Delivery',
    words: [
      'डिलीवरी', 'डिलिवरी', 'पार्सल', 'कूरियर', 'कुरियर',
      'ડિલિવરી', 'ડીલીવરી', 'પાર્સલ', 'કુરિયર',
      'delivery', 'parcel', 'courier',
    ],
  },
  {
    id: 'warehouse',
    hi: 'गोदाम का काम',
    gu: 'ગોડાઉનનું કામ',
    en: 'Helper, warehouse',
    words: [
      'गोदाम', 'हेल्पर', 'पैकिंग', 'लोडिंग', 'वेयरहाउस', 'मजदूर',
      'ગોડાઉન', 'ગોદામ', 'હેલ્પર', 'પેકિંગ', 'લોડિંગ', 'મજૂર',
      'helper', 'warehouse', 'packing', 'loading',
    ],
  },
  {
    id: 'security',
    hi: 'सिक्योरिटी गार्ड',
    gu: 'સિક્યુરિટી ગાર્ડ',
    en: 'Security guard',
    words: ['गार्ड', 'सिक्योरिटी', 'सिक्यूरिटी', 'चौकीदार', 'ગાર્ડ', 'સિક્યુરિટી', 'ચોકીદાર', 'security', 'guard', 'watchman'],
  },
  {
    id: 'electrician',
    hi: 'बिजली का काम',
    gu: 'વીજળીનું કામ',
    en: 'Electrician',
    words: [
      'बिजली', 'इलेक्ट्रीशियन', 'इलेक्ट्रिशियन', 'वायरिंग',
      'વીજળી', 'ઇલેક્ટ્રિશિયન', 'લાઇટ', 'વાયરિંગ',
      'electric', 'wiring',
    ],
  },
  {
    id: 'plumbing',
    hi: 'प्लंबर का काम',
    gu: 'પ્લમ્બરનું કામ',
    en: 'Plumbing',
    words: ['प्लंबर', 'प्लम्बर', 'नल', 'पाइप', 'પ્લમ્બર', 'નળ', 'પાઇપ', 'plumber', 'plumbing', 'pipe'],
  },
  {
    id: 'beauty',
    hi: 'ब्यूटी पार्लर',
    gu: 'બ્યુટી પાર્લર',
    en: 'Beautician',
    words: [
      'पार्लर', 'ब्यूटी', 'मेकअप', 'मेहंदी', 'थ्रेडिंग',
      'પાર્લર', 'બ્યુટી', 'મેકઅપ', 'મહેંદી', 'થ્રેડિંગ',
      'beauty', 'parlour', 'parlor', 'makeup',
    ],
  },
  { id: 'other', hi: 'कुछ और', gu: 'બીજું કંઈ', en: 'Something else', words: [] },
]

export type PlaceId = 'near' | 'town' | 'city'

export const PLACES: Choice<PlaceId>[] = [
  {
    id: 'near',
    hi: 'घर के पास',
    gu: 'ઘરની નજીક',
    en: 'Near home',
    words: ['पास', 'नजदीक', 'नज़दीक', 'गांव', 'मोहल्ल', 'घर', 'નજીક', 'પાસે', 'ગામ', 'મહોલ્લ', 'ઘર', 'near', 'home'],
  },
  {
    id: 'town',
    hi: 'अपने शहर में',
    gu: 'પોતાના શહેરમાં',
    en: 'In my town',
    words: ['अपने शहर', 'इसी शहर', 'यहीं', 'शहर में', 'પોતાના શહેર', 'મારા શહેર', 'આ શહેર', 'અહીં', 'શહેરમાં', 'town'],
  },
  {
    id: 'city',
    hi: 'दूसरे शहर में',
    gu: 'બીજા શહેરમાં',
    en: 'Another city',
    words: ['दूसरे', 'बाहर', 'બીજા', 'બહાર', 'other', 'another', 'city'],
  },
]

/** Words that mean "another" place, so "another city" isn't heard as "my town". */
export const OTHER_PLACE_WORDS = ['दूसरे', 'બીજા']

export const RADII_KM = [2, 5, 10] as const

/** Cities a person can pick when they're ready to move. */
export const CITIES: Choice[] = [
  { id: 'Ahmedabad', hi: 'अहमदाबाद', gu: 'અમદાવાદ', en: 'Ahmedabad', words: ['अहमदाबाद', 'અમદાવાદ', 'ahmedabad'] },
  { id: 'Surat', hi: 'सूरत', gu: 'સુરત', en: 'Surat', words: ['सूरत', 'સુરત', 'surat'] },
  { id: 'Delhi', hi: 'दिल्ली', gu: 'દિલ્હી', en: 'Delhi', words: ['दिल्ली', 'દિલ્હી', 'delhi'] },
  { id: 'Mumbai', hi: 'मुंबई', gu: 'મુંબઈ', en: 'Mumbai', words: ['मुंबई', 'बंबई', 'મુંબઈ', 'mumbai', 'bombay'] },
  { id: 'Pune', hi: 'पुणे', gu: 'પુણે', en: 'Pune', words: ['पुणे', 'पूना', 'પુણે', 'પૂના', 'pune'] },
  {
    id: 'Bengaluru',
    hi: 'बेंगलुरु',
    gu: 'બેંગલુરુ',
    en: 'Bengaluru',
    words: ['बेंगलुरु', 'बैंगलोर', 'બેંગલુરુ', 'બેંગ્લોર', 'bangalore', 'bengaluru'],
  },
]

export type ContactId = 'whatsapp' | 'call' | 'sms'

export const CONTACTS: Choice<ContactId>[] = [
  { id: 'whatsapp', hi: 'व्हाट्सऐप', gu: 'વોટ્સએપ', en: 'WhatsApp', words: ['व्हाट्स', 'वाट्स', 'વોટ્સ', 'whatsapp'] },
  { id: 'call', hi: 'फ़ोन कॉल', gu: 'ફોન કૉલ', en: 'Phone call', words: ['फोन', 'कॉल', 'ફોન', 'કૉલ', 'કોલ', 'call', 'phone'] },
  { id: 'sms', hi: 'मैसेज', gu: 'મેસેજ', en: 'SMS', words: ['मैसेज', 'एसएमएस', 'મેસેજ', 'એસએમએસ', 'sms', 'message'] },
]

export function choiceAudio(kind: 'skill' | 'place' | 'contact', id: string, guide: GuideId, lang: Lang = 'hi') {
  return `${audioDir(guide, lang)}/${kind}_${id}.mp3`
}
export function genderAudio(id: Gender, lang: Lang = 'hi') {
  return `${audioDir('lakshmi', lang)}/gender_${id}.mp3`
}
