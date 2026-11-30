// The picture choices: gender, skills, places and how to be reached.
// Each label is spoken by the guide when its picture is tapped, from
// /audio/{guide}/{kind}_{id}.mp3. `words` are what speech recognition listens
// for, in Devanagari and in Latin, with nuktas and chandrabindus folded away
// (see lib/match.ts).

import type { Gender, GuideId } from './script'

export type Choice<Id extends string = string> = {
  id: Id
  hi: string
  en: string
  words: string[]
}

export const GENDERS: (Choice<Gender> & { guide: GuideId | null })[] = [
  { id: 'woman', hi: 'महिला', en: 'Woman', words: ['महिला', 'औरत', 'स्त्री', 'लड़की', 'woman', 'female', 'lady'], guide: 'lakshmi' },
  { id: 'man', hi: 'पुरुष', en: 'Man', words: ['पुरुष', 'आदमी', 'मर्द', 'लड़का', 'man', 'male'], guide: 'gopal' },
  { id: 'unsaid', hi: 'नहीं बताना', en: 'Prefer not to say', words: ['नहीं बताना', 'नहीं', 'not'], guide: null },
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
    en: 'Tailoring',
    words: ['सिलाई', 'सिलना', 'सिल', 'दर्जी', 'टेलर', 'कपड़', 'ब्लाउज', 'silai', 'tailor', 'stitch', 'sewing'],
  },
  {
    id: 'cooking',
    hi: 'खाना बनाना',
    en: 'Cooking',
    words: ['खाना', 'रसोई', 'कुक', 'बावर्ची', 'रोटी', 'हलवाई', 'cook', 'chef', 'khana'],
  },
  {
    id: 'cleaning',
    hi: 'साफ़-सफ़ाई',
    en: 'Cleaning, house help',
    words: ['सफाई', 'साफ', 'झाड़ू', 'झाडू', 'पोछा', 'बर्तन', 'घर का काम', 'मेड', 'बाई', 'clean', 'maid', 'house'],
  },
  {
    id: 'shop',
    hi: 'दुकान का काम',
    en: 'Shop help',
    words: ['दुकान', 'सेल्स', 'काउंटर', 'शॉप', 'किराना', 'shop', 'sales', 'store'],
  },
  {
    id: 'driving',
    hi: 'गाड़ी चलाना',
    en: 'Driving',
    words: ['ड्राइवर', 'ड्राइविंग', 'गाड़ी', 'गाडी', 'टैक्सी', 'ट्रक', 'ड्राइव', 'driver', 'driving', 'taxi'],
  },
  {
    id: 'delivery',
    hi: 'डिलीवरी',
    en: 'Delivery',
    words: ['डिलीवरी', 'डिलिवरी', 'पार्सल', 'कूरियर', 'कुरियर', 'delivery', 'parcel', 'courier'],
  },
  {
    id: 'warehouse',
    hi: 'गोदाम का काम',
    en: 'Helper, warehouse',
    words: ['गोदाम', 'हेल्पर', 'पैकिंग', 'लोडिंग', 'वेयरहाउस', 'मजदूर', 'helper', 'warehouse', 'packing', 'loading'],
  },
  {
    id: 'security',
    hi: 'सिक्योरिटी गार्ड',
    en: 'Security guard',
    words: ['गार्ड', 'सिक्योरिटी', 'सिक्यूरिटी', 'चौकीदार', 'security', 'guard', 'watchman'],
  },
  {
    id: 'electrician',
    hi: 'बिजली का काम',
    en: 'Electrician',
    words: ['बिजली', 'इलेक्ट्रीशियन', 'इलेक्ट्रिशियन', 'वायरिंग', 'electric', 'wiring'],
  },
  {
    id: 'plumbing',
    hi: 'प्लंबर का काम',
    en: 'Plumbing',
    words: ['प्लंबर', 'प्लम्बर', 'नल', 'पाइप', 'plumber', 'plumbing', 'pipe'],
  },
  {
    id: 'beauty',
    hi: 'ब्यूटी पार्लर',
    en: 'Beautician',
    words: ['पार्लर', 'ब्यूटी', 'मेकअप', 'मेहंदी', 'थ्रेडिंग', 'beauty', 'parlour', 'parlor', 'makeup'],
  },
  { id: 'other', hi: 'कुछ और', en: 'Something else', words: [] },
]

export type PlaceId = 'near' | 'town' | 'city'

export const PLACES: Choice<PlaceId>[] = [
  { id: 'near', hi: 'घर के पास', en: 'Near home', words: ['पास', 'नजदीक', 'नज़दीक', 'गांव', 'मोहल्ल', 'घर', 'near', 'home'] },
  { id: 'town', hi: 'अपने शहर में', en: 'In my town', words: ['अपने शहर', 'इसी शहर', 'यहीं', 'शहर में', 'town'] },
  { id: 'city', hi: 'दूसरे शहर में', en: 'Another city', words: ['दूसरे', 'बाहर', 'other', 'another', 'city'] },
]

export const RADII_KM = [2, 5, 10] as const

/** Cities a person can pick when they're ready to move. */
export const CITIES: Choice[] = [
  { id: 'Ahmedabad', hi: 'अहमदाबाद', en: 'Ahmedabad', words: ['अहमदाबाद', 'ahmedabad'] },
  { id: 'Surat', hi: 'सूरत', en: 'Surat', words: ['सूरत', 'surat'] },
  { id: 'Delhi', hi: 'दिल्ली', en: 'Delhi', words: ['दिल्ली', 'delhi'] },
  { id: 'Mumbai', hi: 'मुंबई', en: 'Mumbai', words: ['मुंबई', 'बंबई', 'mumbai', 'bombay'] },
  { id: 'Pune', hi: 'पुणे', en: 'Pune', words: ['पुणे', 'पूना', 'pune'] },
  { id: 'Bengaluru', hi: 'बेंगलुरु', en: 'Bengaluru', words: ['बेंगलुरु', 'बैंगलोर', 'bangalore', 'bengaluru'] },
]

export type ContactId = 'whatsapp' | 'call' | 'sms'

export const CONTACTS: Choice<ContactId>[] = [
  { id: 'whatsapp', hi: 'व्हाट्सऐप', en: 'WhatsApp', words: ['व्हाट्स', 'वाट्स', 'whatsapp'] },
  { id: 'call', hi: 'फ़ोन कॉल', en: 'Phone call', words: ['फोन', 'कॉल', 'call', 'phone'] },
  { id: 'sms', hi: 'मैसेज', en: 'SMS', words: ['मैसेज', 'एसएमएस', 'sms', 'message'] },
]

export function choiceAudio(kind: 'skill' | 'place' | 'contact', id: string, guide: GuideId) {
  return `/audio/${guide}/${kind}_${id}.mp3`
}
export function genderAudio(id: Gender) {
  return `/audio/lakshmi/gender_${id}.mp3`
}
