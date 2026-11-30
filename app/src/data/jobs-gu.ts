// The sample jobs in Gujarati (iteration 05). Kept beside jobs.ts so each job's
// facts (pay, distance, photo) stay in one place, and only the words change.
// The pay is always shown from the job's number, in 0–9 digits (rule 3).
//
// Drafted by Claude; a native Gujarati speaker should review every line before
// it's recorded.

import type { Lang } from '../lib/i18n'
import type { Job } from './jobs'

type JobWords = {
  employer: string
  title: string
  hours: string
  city?: string
  extra?: string
  say: string
}

export const JOBS_GU: Record<string, JobWords> = {
  meena: {
    employer: 'મીના ટેલર્સ',
    title: 'સિલાઈ કારીગર',
    hours: 'સવારે 10 – સાંજે 5',
    say: 'મીના ટેલર્સ. સિલાઈનું કામ. દર મહિને નવ હજાર રૂપિયા. બે કિલોમીટર દૂર. સવારે દસથી સાંજે પાંચ વાગ્યા સુધી.',
  },
  shree: {
    employer: 'શ્રી બુટિક',
    title: 'બ્લાઉઝ અને સૂટની સિલાઈ',
    hours: 'સવારે 11 – સાંજે 7',
    say: 'શ્રી બુટિક. બ્લાઉઝ અને સૂટની સિલાઈ. દર મહિને સાડા દસ હજાર રૂપિયા. છ કિલોમીટર દૂર. સવારે અગિયારથી સાંજે સાત વાગ્યા સુધી.',
  },
  annapurna: {
    employer: 'અન્નપૂર્ણા ટિફિન સેન્ટર',
    title: 'રસોઈનું કામ',
    hours: 'સવારે 6 – બપોરે 1',
    say: 'અન્નપૂર્ણા ટિફિન સેન્ટર. રસોઈનું કામ. દર મહિને આઠ હજાર રૂપિયા. ત્રણ કિલોમીટર દૂર. સવારે છથી બપોરે એક વાગ્યા સુધી.',
  },
  greenpark: {
    employer: 'ગ્રીન પાર્ક સોસાયટી',
    title: 'ઘરોમાં સાફ-સફાઈ',
    hours: 'સવારે 8 – બપોરે 12',
    say: 'ગ્રીન પાર્ક સોસાયટી. ઘરોમાં સાફ-સફાઈનું કામ. દર મહિને સાડા સાત હજાર રૂપિયા. એક કિલોમીટર દૂર. સવારે આઠથી બપોરે બાર વાગ્યા સુધી.',
  },
  gupta: {
    employer: 'ગુપ્તા કરિયાણા સ્ટોર',
    title: 'દુકાન પર સામાન આપવો',
    hours: 'સવારે 9 – રાત્રે 8',
    say: 'ગુપ્તા કરિયાણા સ્ટોર. દુકાન પર સામાન આપવાનું કામ. દર મહિને સાડા આઠ હજાર રૂપિયા. ચાર કિલોમીટર દૂર. સવારે નવથી રાત્રે આઠ વાગ્યા સુધી.',
  },
  tez: {
    employer: 'તેજ પાર્સલ',
    title: 'બાઇકથી ડિલિવરી',
    hours: 'સવારે 9 – સાંજે 6',
    extra: 'પેટ્રોલના પૈસા અલગથી',
    say: 'તેજ પાર્સલ. બાઇકથી ડિલિવરીનું કામ. દર મહિને બાર હજાર રૂપિયા, પેટ્રોલના પૈસા અલગથી. પાંચ કિલોમીટર દૂર. સવારે નવથી સાંજે છ વાગ્યા સુધી.',
  },
  suraksha: {
    employer: 'સુરક્ષા સિક્યુરિટી સર્વિસીસ',
    title: 'સોસાયટીના ગેટ પર ગાર્ડ',
    hours: 'રાત્રે 8 – સવારે 8',
    say: 'સુરક્ષા સિક્યુરિટી સર્વિસીસ. સોસાયટીના ગેટ પર ગાર્ડનું કામ. દર મહિને ચૌદ હજાર રૂપિયા. સાત કિલોમીટર દૂર. રાત્રે આઠથી સવારે આઠ વાગ્યા સુધી.',
  },
  jyoti: {
    employer: 'જ્યોતિ ઇલેક્ટ્રિકલ્સ',
    title: 'ઘરોમાં વીજળીનું ફિટિંગ',
    hours: 'સવારે 10 – સાંજે 6',
    say: 'જ્યોતિ ઇલેક્ટ્રિકલ્સ. ઘરોમાં વીજળીના ફિટિંગનું કામ. દર મહિને સોળ હજાર રૂપિયા. આઠ કિલોમીટર દૂર. સવારે દસથી સાંજે છ વાગ્યા સુધી.',
  },
  shubh: {
    employer: 'શુભ પ્લમ્બિંગ વર્ક્સ',
    title: 'નળ અને પાઇપનું કામ',
    hours: 'સવારે 9 – સાંજે 6',
    say: 'શુભ પ્લમ્બિંગ વર્ક્સ. નળ અને પાઇપ રિપેર કરવાનું કામ. દર મહિને ચૌદ હજાર રૂપિયા. નવ કિલોમીટર દૂર. સવારે નવથી સાંજે છ વાગ્યા સુધી.',
  },
  roop: {
    employer: 'રૂપ બ્યુટી પાર્લર',
    title: 'થ્રેડિંગ, મહેંદી અને મેકઅપ',
    hours: 'સવારે 11 – રાત્રે 8',
    say: 'રૂપ બ્યુટી પાર્લર. થ્રેડિંગ, મહેંદી અને મેકઅપનું કામ. દર મહિને દસ હજાર રૂપિયા. ત્રણ કિલોમીટર દૂર. સવારે અગિયારથી રાત્રે આઠ વાગ્યા સુધી.',
  },
  shiv: {
    employer: 'શિવ ટ્રાવેલ્સ',
    title: 'ટેક્સી ડ્રાઇવર',
    hours: 'સવારે 8 – રાત્રે 8',
    city: 'અમદાવાદ',
    extra: 'રહેવાની જગ્યા મળશે',
    say: 'શિવ ટ્રાવેલ્સ, અમદાવાદ. ટેક્સી ચલાવવાનું કામ. દર મહિને પંદર હજાર રૂપિયા. રહેવાની જગ્યા મળશે. સવારે આઠથી રાત્રે આઠ વાગ્યા સુધી.',
  },
  sai: {
    employer: 'સાઈ લોજિસ્ટિક્સ',
    title: 'ગોડાઉનમાં પેકિંગ અને લોડિંગ',
    hours: 'સવારે 9 – સાંજે 6',
    city: 'સુરત',
    extra: 'રહેવાની જગ્યા મળશે',
    say: 'સાઈ લોજિસ્ટિક્સ, સુરત. ગોડાઉનમાં પેકિંગ અને લોડિંગનું કામ. દર મહિને તેર હજાર રૂપિયા. રહેવાની જગ્યા મળશે. સવારે નવથી સાંજે છ વાગ્યા સુધી.',
  },
}

/** A job's words in the person's language. */
export function jobWords(job: Job, lang: Lang) {
  if (lang === 'en') {
    return {
      employer: job.employer,
      title: job.titleEn,
      hours: job.hoursEn,
      city: job.city,
      extra: job.extraEn,
      say: job.say.en,
    }
  }
  const gu = lang === 'gu' ? JOBS_GU[job.id] : undefined
  return {
    employer: gu?.employer ?? job.employerHi,
    title: gu?.title ?? job.titleHi,
    hours: gu?.hours ?? job.hoursHi,
    city: gu?.city ?? job.cityHi,
    extra: gu?.extra ?? job.extraHi,
    say: gu?.say ?? job.say.hi,
  }
}
