// The person's language (iterations 05 and 07). The guide speaks it, every
// word on screen is in it, and the mic listens for it. Only one language is on
// screen at a time: the one the person picked (iteration 07 replaced APP_HANDOFF
// rule 2's "English under the Hindi").

export type Lang = 'hi' | 'gu' | 'en'

export const LANGS: Lang[] = ['hi', 'gu', 'en']

/** Each language's name, written in that language. */
export const LANG_NAME: Record<Lang, string> = { hi: 'हिंदी', gu: 'ગુજરાતી', en: 'English' }
export const LANG_NAME_EN: Record<Lang, string> = { hi: 'Hindi', gu: 'Gujarati', en: 'English' }

/** Chrome speech recognition codes. */
export const SPEECH_LANG: Record<Lang, string> = { hi: 'hi-IN', gu: 'gu-IN', en: 'en-IN' }

/**
 * Start in Gujarati when the phone is set to Gujarati, otherwise Hindi. Not
 * English, even on an English phone: most phones in India ship set to English
 * whatever their owner reads.
 */
export function defaultLang(): Lang {
  try {
    const langs = typeof navigator !== 'undefined' ? navigator.languages ?? [navigator.language] : []
    return langs.some((l) => l?.toLowerCase().startsWith('gu')) ? 'gu' : 'hi'
  } catch {
    return 'hi'
  }
}

export function pick(lang: Lang, hi: string, gu: string, en: string) {
  return lang === 'gu' ? gu : lang === 'en' ? en : hi
}
