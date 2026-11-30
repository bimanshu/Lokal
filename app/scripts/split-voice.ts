// Cuts one recorded batch into a file per line, on the long pauses between
// lines, and trims and normalises each clip.
//
//   node scripts/split-voice.ts <batch.mp3> <guide> <batch-name> <batches.json>
//
// Gujarati batches are named "gu-onboarding" and so on, and land in
// public/audio/{guide}/gu.
//
// It refuses to write anything when the number of pieces doesn't match the
// number of lines, so a batch never ends up with lines shifted by one.

import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const [input, guide, name, batchesPath, minGapArg] = process.argv.slice(2)
if (!input || !guide || !name || !batchesPath) {
  console.error('usage: split-voice.ts <batch.mp3> <guide> <batch-name> <batches.json> [min-gap-seconds]')
  process.exit(1)
}

const batches = JSON.parse(readFileSync(batchesPath, 'utf8')) as {
  guide: string
  name: string
  /** Folder under public/audio, e.g. "lakshmi" or "lakshmi/gu". */
  dir?: string
  files: string[]
}[]
const batch = batches.find((b) => b.guide === guide && b.name === name)
if (!batch) throw new Error(`No batch ${guide}/${name}`)

const minGap = Number(minGapArg ?? 0.9)

function silences(file: string, gap: number) {
  const out = execFileSync('ffmpeg', ['-hide_banner', '-i', file, '-af', `silencedetect=noise=-38dB:d=${gap}`, '-f', 'null', '-'], {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  }).toString()
  // ffmpeg writes filter logs to stderr; execFileSync only returns stdout, so rerun capturing stderr.
  return out
}

function detect(file: string, gap: number) {
  let log = ''
  try {
    log = execFileSync(
      'bash',
      ['-c', `ffmpeg -hide_banner -i "${file}" -af silencedetect=noise=-38dB:d=${gap} -f null - 2>&1`],
      { encoding: 'utf8' },
    )
  } catch (e) {
    log = String((e as { stdout?: string }).stdout ?? '')
  }
  const starts = [...log.matchAll(/silence_start: ([\d.]+)/g)].map((m) => Number(m[1]))
  const ends = [...log.matchAll(/silence_end: ([\d.]+)/g)].map((m) => Number(m[1]))
  const duration = Number(
    execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], {
      encoding: 'utf8',
    }).trim(),
  )
  return { starts, ends, duration }
}

void silences

const { starts, ends, duration } = detect(input, minGap)

// Gaps between speech, ignoring leading and trailing silence. Lines are cut at
// the N−1 longest gaps, since the long pause between lines is always longer
// than any pause inside a sentence.
const gaps = starts
  .map((s, i) => ({ start: s, end: ends[i] ?? duration }))
  .filter((g) => g.start > 0.05 && g.end < duration - 0.05)
const cuts = [...gaps]
  .sort((a, b) => b.end - b.start - (a.end - a.start))
  .slice(0, batch.files.length - 1)
  .sort((a, b) => a.start - b.start)

const leading = starts[0] !== undefined && starts[0] <= 0.05 ? ends[0] : 0
const trailing = starts.length && (ends[ends.length - 1] ?? duration) >= duration - 0.05 ? starts[starts.length - 1] : duration
const pieces: [number, number][] = []
let cursor = leading
for (const cut of cuts) {
  pieces.push([cursor, cut.start])
  cursor = cut.end
}
pieces.push([cursor, trailing])

if (cuts.length) {
  const shortestCut = Math.min(...cuts.map((c) => c.end - c.start))
  const longestKept = Math.max(0, ...gaps.filter((g) => !cuts.includes(g)).map((g) => g.end - g.start))
  console.log(`shortest cut ${shortestCut.toFixed(2)}s, longest pause kept inside a line ${longestKept.toFixed(2)}s`)
}

console.log(`${guide}/${name}: ${pieces.length} pieces for ${batch.files.length} lines`)
pieces.forEach(([a, b], i) => console.log(`  ${String(i + 1).padStart(2)} ${a.toFixed(2)}–${b.toFixed(2)} (${(b - a).toFixed(2)}s) ${batch.files[i] ?? '??'}`))

if (pieces.length !== batch.files.length) {
  console.error('Piece count does not match line count. Nothing written. Try another min gap.')
  process.exit(2)
}

const outDir = join(import.meta.dirname, '..', 'public', 'audio', batch.dir ?? guide)
mkdirSync(outDir, { recursive: true })

pieces.forEach(([a, b], i) => {
  const start = Math.max(0, a - 0.06)
  const end = Math.min(duration, b + 0.12)
  const out = join(outDir, `${batch.files[i]}.mp3`)
  execFileSync('ffmpeg', [
    '-y',
    '-hide_banner',
    '-loglevel',
    'error',
    '-ss',
    start.toFixed(3),
    '-to',
    end.toFixed(3),
    '-i',
    input,
    '-af',
    'afade=t=in:d=0.02,areverse,afade=t=in:d=0.04,areverse,loudnorm=I=-16:TP=-1.5:LRA=11',
    '-ar',
    '44100',
    '-ac',
    '1',
    '-b:a',
    '64k',
    out,
  ])
})
console.log(`Wrote ${pieces.length} files to ${outDir}`)
