// Screenshots of every Saathi screen at 375×812 (2x), for the case study.
// Usage: node shots.cjs <outDir> [lang] [only-prefix]
const { chromium } = require('/Users/bimanshu/.npm/_npx/e41f203b7505f1fb/node_modules/playwright')
const fs = require('fs')

const OUT = process.argv[2]
const LANG = process.argv[3] || 'hi'
const ONLY = process.argv[4] || ''
const URL = 'http://localhost:5190/'
fs.mkdirSync(OUT, { recursive: true })

const seeker = {
  lang: LANG,
  gender: 'woman',
  guide: 'lakshmi',
  guideChosenBy: 'default',
  name: 'Sunita',
  age: 24,
  skills: ['tailoring', 'cooking'],
  otherSkill: '',
  places: { near: { radiusKm: 5 }, town: true, cities: null },
  phone: '',
  contact: null,
}
const base = {
  screen: 'welcome',
  seeker,
  decisions: {},
  applications: [],
  applyingFor: null,
  round: [],
  openJob: null,
  resume: null,
  reports: [],
}

;(async () => {
  const browser = await chromium.launch({ executablePath: '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser', headless: true })
  const ctx = await browser.newContext({
    viewport: { width: 375, height: Number(process.env.VH || 812) },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    locale: 'hi-IN',
  })
  const page = await ctx.newPage()
  // Keep the dev-only Agentation toolbar out of the pictures.
  await page.route('**/agentation*', (r) =>
    r.fulfill({ contentType: 'application/javascript', body: 'export function Agentation(){return null}' }),
  )
  const errors = []
  page.on('pageerror', (e) => errors.push(String(e)))

  await page.goto(URL)
  const round = await page.evaluate(async (s) => {
    const m = await import('/src/lib/recommend.ts')
    return m.recommend(s, {}).map((j) => j.id)
  }, seeker)

  async function shot(file, state, opts = {}) {
    if (ONLY && !file.startsWith(ONLY)) return
    await page.goto(URL)
    await page.evaluate((s) => {
      localStorage.clear()
      if (s) localStorage.setItem('saathi:v1', JSON.stringify(s))
    }, state)
    await page.reload()
    await page.waitForTimeout(500)
    if (state && state.screen !== 'welcome') await page.click('.welcome .btn--primary')
    await page.waitForTimeout(opts.wait ?? 1300)
    if (opts.after) await opts.after(page)
    await page.screenshot({ path: `${OUT}/${file}.jpg`, type: 'jpeg', quality: 88, fullPage: !!process.env.FULL })
    console.log('saved', file)
  }

  const S = (screen, extra = {}, seekerPatch = {}) => ({
    ...base,
    ...extra,
    screen,
    seeker: { ...seeker, ...seekerPatch },
  })
  const withRound = { round }
  const applied = {
    round,
    decisions: { meena: 'haan' },
    applyingFor: 'meena',
    applications: [{ jobId: 'meena', proof: null, at: 1 }],
  }

  await shot('01-welcome', { ...base, seeker: { ...seeker, name: '' } })
  await shot('02-gender', S('gender', {}, { gender: null }))
  await shot('03-pick-guide', S('pickGuide', {}, { gender: 'unsaid' }))
  await shot('04-name-readback', S('name'))
  await shot('05-age-ask', S('age', {}, { age: null }))
  await shot('06-skills', S('skills'))
  await shot('07-places', S('places'))
  await shot('08-shelf', S('jobs', withRound))
  await shot('09-card', S('job', { ...withRound, openJob: 'meena' }))
  await shot('10-phone', S('phone', { round, decisions: { meena: 'haan' }, applyingFor: 'meena' }))
  await shot('11-congratulations', S('congrats', applied, { phone: '9876543210' }))
  await shot('12-how-to-reach-you', S('contact', applied, { phone: '9876543210' }))
  await shot('13-proof', S('proof', applied, { phone: '9876543210', contact: 'whatsapp' }))
  await shot('14-shelf-applied', S('jobs', applied, { phone: '9876543210', contact: 'whatsapp' }))
  await shot('15-under-18', S('under18', {}, { age: 15 }))
  await shot('16-done', S('done', applied, { phone: '9876543210', contact: 'whatsapp' }))
  await shot('17-settings', S('jobs', withRound), {
    after: async (p) => {
      await p.click('[aria-label="Your details and settings"]')
      await p.waitForTimeout(700)
    },
  })

  if (errors.length) console.log('PAGE ERRORS:\n' + errors.join('\n'))
  await browser.close()
})()
