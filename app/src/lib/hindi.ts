// Making sense of what people say: names, ages, phone numbers and picture
// choices, from Hindi or English speech. Speech recognition in hi-IN usually
// returns digits for numbers, but people also say them as words.

import type { Choice } from '../data/choices'

const DEVANAGARI_DIGITS = '०१२३४५६७८९'

/** Lower-case, fold nuktas and chandrabindus, and turn Devanagari digits into 0–9. */
export function fold(s: string): string {
  return s
    .normalize('NFC')
    .toLowerCase()
    .replace(/़/g, '') // nukta: ज़ → ज
    .replace(/ँ/g, 'ं') // chandrabindu → anusvara: पाँच → पांच
    .replace(/[०-९]/g, (d) => String(DEVANAGARI_DIGITS.indexOf(d)))
}

export function matchChoices<Id extends string>(text: string, choices: Choice<Id>[]): Id[] {
  const t = fold(text)
  return choices.filter((c) => c.words.some((w) => w && t.includes(fold(w)))).map((c) => c.id)
}

// 1–100, because Hindi number words don't follow a pattern.
const HI_NUMBERS = `एक दो तीन चार पाँच छह सात आठ नौ दस ग्यारह बारह तेरह चौदह पंद्रह सोलह सत्रह अठारह उन्नीस बीस
इक्कीस बाईस तेईस चौबीस पच्चीस छब्बीस सत्ताईस अट्ठाईस उनतीस तीस इकतीस बत्तीस तैंतीस चौंतीस पैंतीस छत्तीस सैंतीस अड़तीस उनतालीस चालीस
इकतालीस बयालीस तैंतालीस चवालीस पैंतालीस छियालीस सैंतालीस अड़तालीस उनचास पचास इक्यावन बावन तिरपन चौवन पचपन छप्पन सत्तावन अट्ठावन उनसठ साठ
इकसठ बासठ तिरसठ चौंसठ पैंसठ छियासठ सड़सठ अड़सठ उनहत्तर सत्तर इकहत्तर बहत्तर तिहत्तर चौहत्तर पचहत्तर छिहत्तर सतहत्तर अठहत्तर उन्यासी अस्सी
इक्यासी बयासी तिरासी चौरासी पचासी छियासी सत्तासी अट्ठासी नवासी नब्बे इक्यानवे बानवे तिरानवे चौरानवे पचानवे छियानवे सत्तानवे अट्ठानवे निन्यानवे सौ`
  .split(/\s+/)
  .map(fold)

const DIGIT_WORDS: Record<string, string> = {
  शून्य: '0', जीरो: '0', ज़ीरो: '0', zero: '0', oh: '0',
  एक: '1', one: '1', दो: '2', two: '2', तीन: '3', three: '3', चार: '4', four: '4',
  पाँच: '5', पांच: '5', five: '5', छह: '6', छः: '6', छे: '6', six: '6', सात: '7', seven: '7',
  आठ: '8', eight: '8', नौ: '9', nine: '9',
}
const FOLDED_DIGIT_WORDS = Object.fromEntries(Object.entries(DIGIT_WORDS).map(([k, v]) => [fold(k), v]))

export function parseAge(text: string): number | null {
  const t = fold(text)
  const digits = t.match(/\d{1,3}/)
  if (digits) return Number(digits[0])
  const words = t.split(/[\s,.।?]+/)
  for (const w of words) {
    const i = HI_NUMBERS.indexOf(w)
    if (i >= 0) return i + 1
  }
  return null
}

export function validAge(n: number | null): n is number {
  return n !== null && n >= 10 && n <= 80
}

/** Read a 10-digit Indian mobile number from speech or typing. */
export function parsePhone(text: string): string {
  const words = fold(text).split(/[\s,.\-।]+/)
  let out = ''
  for (let i = 0; i < words.length; i++) {
    const w = words[i]
    const repeat = w === 'डबल' || w === 'double' ? 2 : w === 'ट्रिपल' || w === 'triple' ? 3 : 1
    if (repeat > 1 && i + 1 < words.length) {
      const next = words[i + 1]
      const d = /^\d$/.test(next) ? next : FOLDED_DIGIT_WORDS[next]
      if (d) {
        out += d.repeat(repeat)
        i++
        continue
      }
    }
    if (/^\d+$/.test(w)) out += w
    else if (FOLDED_DIGIT_WORDS[w]) out += FOLDED_DIGIT_WORDS[w]
  }
  out = out.replace(/\D/g, '')
  if (out.length === 12 && out.startsWith('91')) out = out.slice(2)
  if (out.length === 11 && out.startsWith('0')) out = out.slice(1)
  return out
}

export function validPhone(p: string) {
  return /^[6-9]\d{9}$/.test(p)
}

/** 9876543210 → 98765 43210, the way people read numbers out. */
export function formatPhone(p: string) {
  return p.length === 10 ? `${p.slice(0, 5)} ${p.slice(5)}` : p
}

const NAME_FILLERS = [
  'मेरा नाम',
  'मेरा नाम है',
  'नाम है',
  'मैं हूं',
  'मैं हूँ',
  'जी हां',
  'जी',
  'हां',
  'है',
  'my name is',
  'name is',
  "i'm",
  'i am',
]

export function cleanName(text: string): string {
  let t = ` ${text.trim()} `
  for (const f of [...NAME_FILLERS].sort((a, b) => b.length - a.length)) {
    t = t.replace(new RegExp(`(^|\\s)${f}(?=\\s|$)`, 'gi'), ' ')
  }
  t = t.replace(/[.,!?।]/g, ' ').replace(/\s+/g, ' ').trim()
  // Keep at most three words, and capitalise Latin ones.
  return t
    .split(' ')
    .slice(0, 3)
    .map((w) => (/^[a-z]/i.test(w) ? w[0].toUpperCase() + w.slice(1).toLowerCase() : w))
    .join(' ')
}

export function rupees(n: number) {
  return '₹' + new Intl.NumberFormat('en-IN').format(n)
}
