// Sample jobs for the prototype. None of these are real listings, and every
// card says so (APP_HANDOFF rule 8). The photos are AI-made and labelled.
//
// `say` is what the guide reads out when the card opens, recorded in both
// voices at /audio/{guide}/job_{id}.mp3. The Gujarati words are in jobs-gu.ts.

import type { Lang } from '../lib/i18n'
import type { SkillId } from './choices'
import { audioDir, type GuideId } from './script.ts'

export type Badge = 'verified' | 'women_run'

export type Job = {
  id: string
  employer: string
  employerHi: string
  skill: SkillId
  titleHi: string
  titleEn: string
  payPerMonth: number
  /** Distance from the person, for jobs in their own town. */
  distanceKm: number | null
  /** Set for jobs in another city. */
  city: string | null
  cityHi: string | null
  hoursHi: string
  hoursEn: string
  extraHi?: string
  extraEn?: string
  badges: Badge[]
  image: string
  say: { hi: string; en: string }
}

export const JOBS: Job[] = [
  {
    id: 'meena',
    employer: 'Meena Tailors',
    employerHi: 'मीना टेलर्स',
    skill: 'tailoring',
    titleHi: 'सिलाई कारीगर',
    titleEn: 'Tailor',
    payPerMonth: 9000,
    distanceKm: 2,
    city: null,
    cityHi: null,
    hoursHi: 'सुबह 10 – शाम 5',
    hoursEn: '10 am–5 pm',
    badges: ['verified', 'women_run'],
    image: '/media/jobs/meena.webp',
    say: {
      hi: 'मीना टेलर्स। सिलाई का काम। हर महीने नौ हज़ार रुपये। दो किलोमीटर दूर। सुबह दस से शाम पाँच बजे तक।',
      en: 'Meena Tailors. Tailoring work. ₹9,000 a month. 2 km away. 10 am to 5 pm.',
    },
  },
  {
    id: 'shree',
    employer: 'Shree Boutique',
    employerHi: 'श्री बुटीक',
    skill: 'tailoring',
    titleHi: 'ब्लाउज़ और सूट की सिलाई',
    titleEn: 'Blouse and suit stitching',
    payPerMonth: 10500,
    distanceKm: 6,
    city: null,
    cityHi: null,
    hoursHi: 'सुबह 11 – शाम 7',
    hoursEn: '11 am–7 pm',
    badges: ['verified'],
    image: '/media/jobs/shree.webp',
    say: {
      hi: 'श्री बुटीक। ब्लाउज़ और सूट की सिलाई। हर महीने साढ़े दस हज़ार रुपये। छह किलोमीटर दूर। सुबह ग्यारह से शाम सात बजे तक।',
      en: 'Shree Boutique. Stitching blouses and suits. ₹10,500 a month. 6 km away. 11 am to 7 pm.',
    },
  },
  {
    id: 'annapurna',
    employer: 'Annapurna Tiffin Centre',
    employerHi: 'अन्नपूर्णा टिफ़िन सेंटर',
    skill: 'cooking',
    titleHi: 'खाना बनाने का काम',
    titleEn: 'Cook',
    payPerMonth: 8000,
    distanceKm: 3,
    city: null,
    cityHi: null,
    hoursHi: 'सुबह 6 – दोपहर 1',
    hoursEn: '6 am–1 pm',
    badges: ['verified', 'women_run'],
    image: '/media/jobs/annapurna.webp',
    say: {
      hi: 'अन्नपूर्णा टिफ़िन सेंटर। खाना बनाने का काम। हर महीने आठ हज़ार रुपये। तीन किलोमीटर दूर। सुबह छह से दोपहर एक बजे तक।',
      en: 'Annapurna Tiffin Centre. Cooking. ₹8,000 a month. 3 km away. 6 am to 1 pm.',
    },
  },
  {
    id: 'greenpark',
    employer: 'Green Park Society',
    employerHi: 'ग्रीन पार्क सोसाइटी',
    skill: 'cleaning',
    titleHi: 'घरों में साफ़-सफ़ाई',
    titleEn: 'House help',
    payPerMonth: 7500,
    distanceKm: 1,
    city: null,
    cityHi: null,
    hoursHi: 'सुबह 8 – दोपहर 12',
    hoursEn: '8 am–12 pm',
    badges: ['verified'],
    image: '/media/jobs/greenpark.webp',
    say: {
      hi: 'ग्रीन पार्क सोसाइटी। घरों में साफ़-सफ़ाई का काम। हर महीने साढ़े सात हज़ार रुपये। एक किलोमीटर दूर। सुबह आठ से दोपहर बारह बजे तक।',
      en: 'Green Park Society. Cleaning in homes. ₹7,500 a month. 1 km away. 8 am to 12 noon.',
    },
  },
  {
    id: 'gupta',
    employer: 'Gupta Kirana Store',
    employerHi: 'गुप्ता किराना स्टोर',
    skill: 'shop',
    titleHi: 'दुकान पर सामान देना',
    titleEn: 'Shop counter help',
    payPerMonth: 8500,
    distanceKm: 4,
    city: null,
    cityHi: null,
    hoursHi: 'सुबह 9 – रात 8',
    hoursEn: '9 am–8 pm',
    badges: ['verified'],
    image: '/media/jobs/gupta.webp',
    say: {
      hi: 'गुप्ता किराना स्टोर। दुकान पर सामान देने का काम। हर महीने साढ़े आठ हज़ार रुपये। चार किलोमीटर दूर। सुबह नौ से रात आठ बजे तक।',
      en: 'Gupta Kirana Store. Helping at the shop counter. ₹8,500 a month. 4 km away. 9 am to 8 pm.',
    },
  },
  {
    id: 'tez',
    employer: 'Tez Parcel',
    employerHi: 'तेज़ पार्सल',
    skill: 'delivery',
    titleHi: 'बाइक से डिलीवरी',
    titleEn: 'Bike delivery',
    payPerMonth: 12000,
    distanceKm: 5,
    city: null,
    cityHi: null,
    hoursHi: 'सुबह 9 – शाम 6',
    hoursEn: '9 am–6 pm',
    extraHi: 'पेट्रोल का पैसा अलग से',
    extraEn: 'Petrol paid separately',
    badges: ['verified'],
    image: '/media/jobs/tez.webp',
    say: {
      hi: 'तेज़ पार्सल। बाइक से डिलीवरी का काम। हर महीने बारह हज़ार रुपये, पेट्रोल का पैसा अलग से। पाँच किलोमीटर दूर। सुबह नौ से शाम छह बजे तक।',
      en: 'Tez Parcel. Delivery by bike. ₹12,000 a month, petrol paid separately. 5 km away. 9 am to 6 pm.',
    },
  },
  {
    id: 'suraksha',
    employer: 'Suraksha Security Services',
    employerHi: 'सुरक्षा सिक्योरिटी सर्विसेज़',
    skill: 'security',
    titleHi: 'सोसाइटी गेट पर गार्ड',
    titleEn: 'Society gate guard',
    payPerMonth: 14000,
    distanceKm: 7,
    city: null,
    cityHi: null,
    hoursHi: 'रात 8 – सुबह 8',
    hoursEn: '8 pm–8 am',
    badges: ['verified'],
    image: '/media/jobs/suraksha.webp',
    say: {
      hi: 'सुरक्षा सिक्योरिटी सर्विसेज़। सोसाइटी के गेट पर गार्ड का काम। हर महीने चौदह हज़ार रुपये। सात किलोमीटर दूर। रात आठ से सुबह आठ बजे तक।',
      en: 'Suraksha Security Services. Guard at a housing society gate. ₹14,000 a month. 7 km away. 8 pm to 8 am.',
    },
  },
  {
    id: 'jyoti',
    employer: 'Jyoti Electricals',
    employerHi: 'ज्योति इलेक्ट्रिकल्स',
    skill: 'electrician',
    titleHi: 'घरों में बिजली की फ़िटिंग',
    titleEn: 'House wiring',
    payPerMonth: 16000,
    distanceKm: 8,
    city: null,
    cityHi: null,
    hoursHi: 'सुबह 10 – शाम 6',
    hoursEn: '10 am–6 pm',
    badges: ['verified'],
    image: '/media/jobs/jyoti.webp',
    say: {
      hi: 'ज्योति इलेक्ट्रिकल्स। घरों में बिजली की फ़िटिंग का काम। हर महीने सोलह हज़ार रुपये। आठ किलोमीटर दूर। सुबह दस से शाम छह बजे तक।',
      en: 'Jyoti Electricals. House wiring and fittings. ₹16,000 a month. 8 km away. 10 am to 6 pm.',
    },
  },
  {
    id: 'shubh',
    employer: 'Shubh Plumbing Works',
    employerHi: 'शुभ प्लंबिंग वर्क्स',
    skill: 'plumbing',
    titleHi: 'नल और पाइप का काम',
    titleEn: 'Taps and pipes',
    payPerMonth: 14000,
    distanceKm: 9,
    city: null,
    cityHi: null,
    hoursHi: 'सुबह 9 – शाम 6',
    hoursEn: '9 am–6 pm',
    badges: ['verified'],
    image: '/media/jobs/shubh.webp',
    say: {
      hi: 'शुभ प्लंबिंग वर्क्स। नल और पाइप ठीक करने का काम। हर महीने चौदह हज़ार रुपये। नौ किलोमीटर दूर। सुबह नौ से शाम छह बजे तक।',
      en: 'Shubh Plumbing Works. Fixing taps and pipes. ₹14,000 a month. 9 km away. 9 am to 6 pm.',
    },
  },
  {
    id: 'roop',
    employer: 'Roop Beauty Parlour',
    employerHi: 'रूप ब्यूटी पार्लर',
    skill: 'beauty',
    titleHi: 'थ्रेडिंग, मेहँदी और मेकअप',
    titleEn: 'Threading, mehndi and make-up',
    payPerMonth: 10000,
    distanceKm: 3,
    city: null,
    cityHi: null,
    hoursHi: 'सुबह 11 – रात 8',
    hoursEn: '11 am–8 pm',
    badges: ['verified', 'women_run'],
    image: '/media/jobs/roop.webp',
    say: {
      hi: 'रूप ब्यूटी पार्लर। थ्रेडिंग, मेहँदी और मेकअप का काम। हर महीने दस हज़ार रुपये। तीन किलोमीटर दूर। सुबह ग्यारह से रात आठ बजे तक।',
      en: 'Roop Beauty Parlour. Threading, mehndi and make-up. ₹10,000 a month. 3 km away. 11 am to 8 pm.',
    },
  },
  {
    id: 'shiv',
    employer: 'Shiv Travels',
    employerHi: 'शिव ट्रेवल्स',
    skill: 'driving',
    titleHi: 'टैक्सी ड्राइवर',
    titleEn: 'Taxi driver',
    payPerMonth: 15000,
    distanceKm: null,
    city: 'Ahmedabad',
    cityHi: 'अहमदाबाद',
    hoursHi: 'सुबह 8 – रात 8',
    hoursEn: '8 am–8 pm',
    extraHi: 'रहने की जगह मिलेगी',
    extraEn: 'A room is provided',
    badges: ['verified'],
    image: '/media/jobs/shiv.webp',
    say: {
      hi: 'शिव ट्रेवल्स, अहमदाबाद। टैक्सी चलाने का काम। हर महीने पंद्रह हज़ार रुपये। रहने की जगह मिलेगी। सुबह आठ से रात आठ बजे तक।',
      en: 'Shiv Travels, Ahmedabad. Taxi driving. ₹15,000 a month. A room is provided. 8 am to 8 pm.',
    },
  },
  {
    id: 'sai',
    employer: 'Sai Logistics',
    employerHi: 'साई लॉजिस्टिक्स',
    skill: 'warehouse',
    titleHi: 'गोदाम में पैकिंग और लोडिंग',
    titleEn: 'Warehouse packing and loading',
    payPerMonth: 13000,
    distanceKm: null,
    city: 'Surat',
    cityHi: 'सूरत',
    hoursHi: 'सुबह 9 – शाम 6',
    hoursEn: '9 am–6 pm',
    extraHi: 'रहने की जगह मिलेगी',
    extraEn: 'A room is provided',
    badges: ['verified'],
    image: '/media/jobs/sai.webp',
    say: {
      hi: 'साई लॉजिस्टिक्स, सूरत। गोदाम में पैकिंग और लोडिंग का काम। हर महीने तेरह हज़ार रुपये। रहने की जगह मिलेगी। सुबह नौ से शाम छह बजे तक।',
      en: 'Sai Logistics, Surat. Packing and loading in a warehouse. ₹13,000 a month. A room is provided. 9 am to 6 pm.',
    },
  },
]

export function jobAudio(id: string, guide: GuideId, lang: Lang = 'hi') {
  return `${audioDir(guide, lang)}/job_${id}.mp3`
}

/** Where the subject sits across each landscape photo, so the portrait reel crops to them. */
export const PHOTO_FOCUS: Record<string, string> = {
  meena: '62%',
  shree: '50%',
  annapurna: '38%',
  greenpark: '62%',
  gupta: '42%',
  tez: '52%',
  suraksha: '26%',
  jyoti: '44%',
  shubh: '38%',
  roop: '56%',
  shiv: '42%',
  sai: '28%',
}
