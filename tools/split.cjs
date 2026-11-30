// Split each recorded batch into one MP3 per line, without re-encoding.
// 1. Decode in headless Brave (Web Audio), find silences on a 10 ms loudness
//    envelope, cut at the middle of the N−1 longest silences, trim each line.
// 2. Cut the MP3 at frame boundaries (MPEG-1 Layer III, 1152 samples a frame).
// Usage: node split.cjs [--write]   (without --write it only reports)
const { chromium } = require('/Users/bimanshu/.npm/_npx/e41f203b7505f1fb/node_modules/playwright')
const fs = require('fs')
const path = require('path')

const SP = __dirname
const REC = path.join(SP, 'rec')
const AUDIO = '/Users/bimanshu/Downloads/visuals/Lokal/app/public/audio'
const WRITE = process.argv.includes('--write')
const missing = JSON.parse(fs.readFileSync(path.join(SP, 'missing.json'), 'utf8'))

// Which recorded take holds which batch. English onboarding was recorded with
// the three identical skills lines and the three identical places lines once each.
const takes = [
  ['lakshmi-hi-onboarding', 'lakshmi', 'hi', 'onboarding'],
  ['lakshmi-hi-apply', 'lakshmi', 'hi', 'apply'],
  ['gopal-hi-onboarding', 'gopal', 'hi', 'onboarding'],
  ['gopal-hi-apply', 'gopal', 'hi', 'apply'],
  ['lakshmi-en-onboarding', 'lakshmi', 'en', 'en-onboarding'],
  ['lakshmi-en-apply', 'lakshmi', 'en', 'en-apply'],
  ['lakshmi-en-jobs', 'lakshmi', 'en', 'en-jobs'],
  ['lakshmi-en-labels', 'lakshmi', 'en', 'en-labels'],
  ['gopal-en-onboarding', 'gopal', 'en', 'en-onboarding'],
  ['gopal-en-apply', 'gopal', 'en', 'en-apply'],
  ['gopal-en-jobs', 'gopal', 'en', 'en-jobs'],
  ['gopal-en-labels', 'gopal', 'en', 'en-labels'],
]

function plan(guide, lang, name) {
  const b = missing.find((x) => x.guide === guide && x.lang === lang && x.name === name)
  if (!b) throw new Error(`no batch ${guide} ${lang} ${name}`)
  const lines = b.text.split(/\n*\[long pause\]\n*/).map((t) => t.replace('[warmly]', '').trim())
  let groups = b.files.map((f) => [f])
  if (name === 'en-onboarding') {
    // collapse the repeated skills and places lines into one segment each
    const out = [], texts = []
    lines.forEach((t, i) => {
      const at = texts.indexOf(t)
      if (at >= 0 && /^(skills|places)_/.test(b.files[i])) out[at].push(b.files[i])
      else { out.push([b.files[i]]); texts.push(t) }
    })
    return { dir: b.dir, groups: out, texts }
  }
  return { dir: b.dir, groups, texts: lines }
}

// --- MP3 frames -------------------------------------------------------------
const BITRATES = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320]
function frames(buf) {
  let i = 0
  if (buf.slice(0, 3).toString() === 'ID3') {
    const size = (buf[6] << 21) | (buf[7] << 14) | (buf[8] << 7) | buf[9]
    i = 10 + size
  }
  const out = []
  while (i + 4 <= buf.length) {
    if (buf[i] !== 0xff || (buf[i + 1] & 0xe0) !== 0xe0) { i++; continue }
    const version = (buf[i + 1] >> 3) & 3, layer = (buf[i + 1] >> 1) & 3
    const br = BITRATES[(buf[i + 2] >> 4) & 15], srIdx = (buf[i + 2] >> 2) & 3, pad = (buf[i + 2] >> 1) & 1
    if (version !== 3 || layer !== 1 || !br || srIdx !== 0) { i++; continue } // MPEG-1 Layer III 44.1 kHz only
    const len = Math.floor((144 * br * 1000) / 44100) + pad
    out.push({ start: i, len })
    i += len
  }
  // A Xing/Info header frame carries no audio
  const f0 = buf.slice(out[0].start, out[0].start + out[0].len).toString('latin1')
  if (/Xing|Info|VBRI/.test(f0)) out.shift()
  return out
}
const FRAME_SEC = 1152 / 44100

;(async () => {
  const b = await chromium.launch({ executablePath: '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser', headless: true, args: ['--allow-file-access-from-files'] })
  const p = await b.newPage()
  await p.goto('file://' + REC + '/')
  let written = 0, problems = 0
  for (const [file, guide, lang, name] of takes) {
    const { dir, groups, texts } = plan(guide, lang, name)
    const N = groups.length
    const a = await p.evaluate(async ({ src, N }) => {
      const ctx = new AudioContext()
      const ab = await (await fetch(src)).arrayBuffer()
      const buf = await ctx.decodeAudioData(ab)
      const d = buf.getChannelData(0), sr = buf.sampleRate, W = Math.round(sr / 100)
      const db = []
      for (let i = 0; i + W <= d.length; i += W) {
        let s = 0
        for (let k = i; k < i + W; k++) s += d[k] * d[k]
        db.push(10 * Math.log10(s / W + 1e-12))
      }
      const quiet = db.map((v) => v < -45)
      // silent runs of at least 150 ms, not touching the ends
      const runs = []
      for (let i = 0; i < quiet.length; ) {
        if (!quiet[i]) { i++; continue }
        let j = i
        while (j < quiet.length && quiet[j]) j++
        if (i > 0 && j < quiet.length && j - i >= 15) runs.push({ s: i, e: j })
        i = j
      }
      return { dur: buf.duration, runs, n: quiet.length, quiet }
    }, { src: file + '.mp3', N })

    // Speech groups are what lies between the pauses. Choose N−1 pauses to cut
    // at, by dynamic programming: each line's spoken length should match its
    // expected length (from its text), and longer pauses make better cuts. A
    // comma pause then stays inside its line.
    const R = a.runs, M = R.length + 1
    const gs = [], ge = []
    for (let j = 0; j < M; j++) {
      let s0 = j === 0 ? 0 : R[j - 1].e, e0 = j === M - 1 ? a.n : R[j].s
      while (s0 < e0 && a.quiet[s0]) s0++
      while (e0 > s0 && a.quiet[e0 - 1]) e0--
      gs.push(s0); ge.push(e0)
    }
    const spoken = (t) => t.replace(/[^\p{L}\p{N}]/gu, '').length + (t.match(/\b[A-Z]{2,}\b/g) || []).join('').length * 1.5
    const chars = texts.map(spoken)
    const totalSpeech = gs.reduce((acc, _, j) => acc + (ge[j] - gs[j]), 0)
    const rate = totalSpeech / chars.reduce((x, y) => x + y, 0)
    const cost = (j0, j1, k) => { const d = ge[j1] - gs[j0], e = chars[k] * rate; return 4 * ((d - e) / e) ** 2 }
    const gap = (j) => Math.log((R[j].e - R[j].s) / 100)
    // best[k][j]: lines 0..k cover groups 0..j
    const best = Array.from({ length: N }, () => new Array(M).fill(Infinity)), from = Array.from({ length: N }, () => new Array(M).fill(-1))
    for (let j = 0; j < M; j++) best[0][j] = cost(0, j, 0)
    for (let k = 1; k < N; k++) for (let j = k; j < M; j++) for (let i = k - 1; i < j; i++) {
      const v = best[k - 1][i] + cost(i + 1, j, k) - gap(i)
      if (v < best[k][j]) { best[k][j] = v; from[k][j] = i }
    }
    if (M < N || best[N - 1][M - 1] === Infinity) throw new Error(file + ': fewer speech groups than lines')
    const cutsIdx = []
    for (let k = N - 1, j = M - 1; k > 0; k--) { const i = from[k][j]; cutsIdx.unshift(i); j = i }
    const cuts = cutsIdx.map((i) => R[i])
    const kept = R.filter((_, i) => !cutsIdx.includes(i))
    a.chosenMin = Math.min(...cuts.map((r) => r.e - r.s)) / 100
    a.nextMax = kept.length ? Math.max(...kept.map((r) => r.e - r.s)) / 100 : 0
    // the longest-pause rule, for comparison
    const byLen = [...R.keys()].sort((x, y) => (R[y].e - R[y].s) - (R[x].e - R[x].s)).slice(0, N - 1).sort((x, y) => x - y)
    a.agrees = byLen.join() === cutsIdx.join()
    const bounds = [0, ...cuts.map((r) => Math.round((r.s + r.e) / 2)), a.n]
    a.segs = []
    for (let k = 0; k < N; k++) {
      let s0 = bounds[k], e0 = bounds[k + 1]
      while (s0 < e0 && a.quiet[s0]) s0++
      while (e0 > s0 && a.quiet[e0 - 1]) e0--
      a.segs.push({ from: Math.max(bounds[k], s0 - 8) / 100, to: Math.min(bounds[k + 1], e0 + 15) / 100, speech: (e0 - s0) / 100 })
    }

    const margin = a.nextMax ? a.chosenMin / a.nextMax : Infinity
    // seconds of speech per spoken character, per line: a mis-split shows as an outlier
    const rates = a.segs.map((s, k) => s.speech / Math.max(4, chars[k]))
    const med = [...rates].sort((x, y) => x - y)[Math.floor(rates.length / 2)]
    const odd = rates.map((r, k) => (r > med * 2.2 || r < med / 2.2 ? k : -1)).filter((k) => k >= 0)
    const ok = odd.length === 0
    if (!ok) problems++
    console.log(`${ok ? 'ok  ' : 'CHECK'} ${file.padEnd(22)} ${N} lines · ${a.dur.toFixed(1)}s · ${a.agrees ? 'same cuts as longest-pause' : 'DIFFERS from longest-pause'} · cut pauses ≥${a.chosenMin.toFixed(2)}s, kept ≤${a.nextMax.toFixed(2)}s${odd.length ? ' · odd lengths at ' + odd.map((k) => groups[k][0]).join(', ') : ''}`)
    if (process.argv.includes('--show') && !a.agrees) a.segs.forEach((s, k) => console.log(`      ${groups[k][0].padEnd(18)} ${s.speech.toFixed(2)}s  “${texts[k]}”`))

    if (WRITE && ok) {
      const mp3 = fs.readFileSync(path.join(REC, file + '.mp3'))
      const fr = frames(mp3)
      a.segs.forEach((s, k) => {
        const i0 = Math.max(0, Math.floor(s.from / FRAME_SEC)), i1 = Math.min(fr.length, Math.ceil(s.to / FRAME_SEC))
        const part = Buffer.concat(fr.slice(i0, i1).map((f) => mp3.slice(f.start, f.start + f.len)))
        for (const name of groups[k]) {
          const out = path.join(AUDIO, dir, name + '.mp3')
          fs.mkdirSync(path.dirname(out), { recursive: true })
          if (fs.existsSync(out)) throw new Error('would overwrite ' + out)
          fs.writeFileSync(out, part)
          written++
        }
      })
    }
  }
  console.log(WRITE ? `\nwrote ${written} files` : `\n(report only)`, problems ? `· ${problems} batch(es) need a look` : '· all batches clean')
  await b.close()
})()
