// Desktop screenshots of the app inside the Android frame.
const { chromium } = require('/Users/bimanshu/.npm/_npx/e41f203b7505f1fb/node_modules/playwright')
const OUT = process.argv[2]
require('fs').mkdirSync(OUT, { recursive: true })
const URL = 'http://localhost:5190/'
const seeker = {
  lang: 'hi', gender: 'woman', guide: 'lakshmi', guideChosenBy: 'default', name: 'Sunita', age: 24,
  skills: ['tailoring', 'cooking'], otherSkill: '', places: { near: { radiusKm: 5 }, town: true, cities: null },
  phone: '', contact: null,
}
;(async () => {
  const browser = await chromium.launch({ executablePath: '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser', headless: true })
  for (const [w, h] of [[1440, 900], [1280, 700]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2 })
    const page = await ctx.newPage()
    await page.route('**/agentation*', (r) => r.fulfill({ contentType: 'application/javascript', body: 'export function Agentation(){return null}' }))
    const errors = []
    page.on('pageerror', (e) => errors.push(String(e)))
    await page.goto(URL)
    const round = await page.evaluate(async (s) => (await import('/src/lib/recommend.ts')).recommend(s, {}).map((j) => j.id), seeker)
    const go = async (state) => {
      await page.evaluate((s) => { localStorage.clear(); if (s) localStorage.setItem('saathi:v1', JSON.stringify(s)) }, state)
      await page.reload(); await page.waitForTimeout(500)
      if (state) { await page.click('.welcome .btn--primary'); await page.waitForTimeout(1200) }
    }
    const base = { decisions: {}, applications: [], applyingFor: null, round, openJob: null, resume: null, reports: [] }
    await go(null)
    await page.screenshot({ path: `${OUT}/${w}-01-welcome.jpg`, type: 'jpeg', quality: 85 })
    await go({ ...base, screen: 'jobs', seeker })
    await page.screenshot({ path: `${OUT}/${w}-02-shelf.jpg`, type: 'jpeg', quality: 85 })
    // scroll inside the phone: the dock must stay put
    await page.evaluate(() => document.querySelector('.device__scroll').scrollTo(0, 500))
    await page.waitForTimeout(300)
    await page.screenshot({ path: `${OUT}/${w}-03-shelf-scrolled.jpg`, type: 'jpeg', quality: 85 })
    await page.click('[aria-label="Your details and settings"]')
    await page.waitForTimeout(700)
    await page.screenshot({ path: `${OUT}/${w}-04-settings.jpg`, type: 'jpeg', quality: 85 })
    await page.keyboard.press('Escape'); await page.waitForTimeout(300)
    // open a job: the new screen should start at the top
    await page.evaluate(() => document.querySelector('.device__scroll').scrollTo(0, 0))
    await page.click('.pin'); await page.waitForTimeout(1000)
    const top = await page.evaluate(() => document.querySelector('.device__scroll').scrollTop)
    await page.screenshot({ path: `${OUT}/${w}-05-card.jpg`, type: 'jpeg', quality: 85 })
    console.log(w, 'card scrollTop', top, errors.length ? 'ERRORS ' + errors.join(' | ') : 'no page errors')
    await ctx.close()
  }
  await browser.close()
})()
