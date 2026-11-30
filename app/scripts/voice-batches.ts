// Prints the recording batches for each guide as JSON: the text to send to
// ElevenLabs and the file name for each line, in order. Lines are separated by
// a long pause so scripts/split-voice.ts can cut them apart on silence.
//
//   node scripts/voice-batches.ts > /path/to/batches.json

import { CONTACTS, GENDERS, PLACES, SKILLS } from '../src/data/choices.ts'
import { JOBS } from '../src/data/jobs.ts'
import { APPLY_LINES, ONBOARDING_LINES, say, type GuideId } from '../src/data/script.ts'

const SEP = '\n\n[long pause]\n\n'

type Batch = { guide: GuideId; name: string; files: string[]; text: string }

function batch(guide: GuideId, name: string, items: { file: string; hi: string }[], mood = '[warmly] '): Batch {
  return {
    guide,
    name,
    files: items.map((i) => i.file),
    text: mood + items.map((i) => i.hi).join(SEP),
  }
}

const batches: Batch[] = []

for (const guide of ['lakshmi', 'gopal'] as const) {
  const opener = guide === 'lakshmi' ? 'gender_ask' : 'pick_guide'
  batches.push(
    batch(
      guide,
      'onboarding',
      [opener, ...ONBOARDING_LINES].map((id) => ({ file: id, hi: say(id as never, guide).hi })),
    ),
  )
  batches.push(batch(guide, 'apply', APPLY_LINES.map((id) => ({ file: id, hi: say(id, guide).hi }))))
  batches.push(batch(guide, 'jobs', JOBS.map((j) => ({ file: `job_${j.id}`, hi: j.say.hi }))))
  batches.push(
    batch(
      guide,
      'labels',
      [
        ...(guide === 'lakshmi' ? GENDERS.map((g) => ({ file: `gender_${g.id}`, hi: g.hi })) : []),
        ...SKILLS.map((s) => ({ file: `skill_${s.id}`, hi: s.hi })),
        ...PLACES.map((p) => ({ file: `place_${p.id}`, hi: p.hi })),
        ...CONTACTS.map((c) => ({ file: `contact_${c.id}`, hi: c.hi })),
      ],
      '',
    ),
  )
}

console.log(JSON.stringify(batches, null, 2))
