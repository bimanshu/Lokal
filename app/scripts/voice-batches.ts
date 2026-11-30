// Prints the recording batches for each guide and language as JSON: the text
// to send to ElevenLabs and the file name for each line, in order. Lines are
// separated by a long pause so scripts/split-voice.ts can cut them apart on
// silence.
//
//   node scripts/voice-batches.ts > /path/to/batches.json
//   node scripts/voice-batches.ts --missing > /path/to/batches.json
//
// --missing keeps only lines that have no recording yet (new lines, lines whose
// wording changed and got a new version, and every Gujarati line), so a
// recording session covers exactly what the app is waiting for.

import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { CONTACTS, GENDERS, PLACES, SKILLS } from '../src/data/choices.ts'
import { JOBS } from '../src/data/jobs.ts'
import { JOBS_GU } from '../src/data/jobs-gu.ts'
import { APPLY_LINES, ONBOARDING_LINES, lineFile, say, type GuideId, type LineId } from '../src/data/script.ts'
import type { Lang } from '../src/lib/i18n.ts'

const SEP = '\n\n[long pause]\n\n'
const missingOnly = process.argv.includes('--missing')
const PUBLIC = join(import.meta.dirname, '..', 'public')

type Batch = { guide: GuideId; lang: Lang; name: string; dir: string; files: string[]; text: string }

/** Where a guide's recordings for a language live, under public/audio. */
function dirFor(guide: GuideId, lang: Lang) {
  return lang === 'hi' ? guide : `${guide}/${lang}`
}

function batch(guide: GuideId, lang: Lang, name: string, items: { file: string; text: string }[], mood = '[warmly] '): Batch | null {
  const dir = dirFor(guide, lang)
  const keep = missingOnly ? items.filter((i) => !existsSync(join(PUBLIC, 'audio', dir, `${i.file}.mp3`))) : items
  if (!keep.length) return null
  return {
    guide,
    lang,
    name: lang === 'hi' ? name : `${lang}-${name}`,
    dir,
    files: keep.map((i) => i.file),
    text: mood + keep.map((i) => i.text).join(SEP),
  }
}

const batches: (Batch | null)[] = []

for (const lang of ['hi', 'gu', 'en'] as const) {
  for (const guide of ['lakshmi', 'gopal'] as const) {
    const line = (id: LineId) => ({ file: lineFile(id), text: say(id, guide, lang).text })
    const opener: LineId[] = guide === 'lakshmi' ? ['hello_l', 'gender_ask'] : ['hello_g', 'pick_guide']
    batches.push(batch(guide, lang, 'onboarding', [...opener, ...ONBOARDING_LINES].map(line)))
    batches.push(batch(guide, lang, 'apply', APPLY_LINES.map(line)))
    batches.push(
      batch(
        guide,
        lang,
        'jobs',
        JOBS.map((j) => ({
          file: `job_${j.id}`,
          text: lang === 'gu' ? JOBS_GU[j.id].say : lang === 'en' ? j.say.en : j.say.hi,
        })),
      ),
    )
    const words = (c: { hi: string; gu: string; en: string }) => (lang === 'gu' ? c.gu : lang === 'en' ? c.en : c.hi)
    batches.push(
      batch(
        guide,
        lang,
        'labels',
        [
          ...(guide === 'lakshmi' ? GENDERS.map((g) => ({ file: `gender_${g.id}`, text: words(g) })) : []),
          ...SKILLS.map((s) => ({ file: `skill_${s.id}`, text: words(s) })),
          ...PLACES.map((p) => ({ file: `place_${p.id}`, text: words(p) })),
          ...CONTACTS.map((c) => ({ file: `contact_${c.id}`, text: words(c) })),
        ],
        '',
      ),
    )
  }
}

console.log(JSON.stringify(batches.filter(Boolean), null, 2))
