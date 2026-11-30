const { chromium } = require('/Users/bimanshu/.npm/_npx/e41f203b7505f1fb/node_modules/playwright')
const URL = process.argv[2] || 'https://saathi-three-flax.vercel.app/'
const LANG = process.argv[3] || 'hi'
;(async () => {
  const b = await chromium.launch({ executablePath: '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser', headless: true })
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } })
  const p = await ctx.newPage()
  await p.route('**/agentation*', (r) => r.fulfill({ contentType: 'application/javascript', body: 'export function Agentation(){return null}' }))
  await p.addInitScript(() => {
    window.__log = []
    const orig = HTMLMediaElement.prototype.play
    HTMLMediaElement.prototype.play = function () {
      const src = this.src.replace(location.origin, '')
      if (!this.__hooked) {
        this.__hooked = true
        this.addEventListener('ended', () => window.__log.push('  ended   ' + this.src.replace(location.origin, '')))
        this.addEventListener('error', () => window.__log.push('  ERROR   ' + this.src.replace(location.origin, '') + ' code=' + (this.error && this.error.code)))
      }
      const pr = orig.call(this)
      window.__log.push('  play    ' + src)
      pr.catch((e) => window.__log.push('  REFUSED ' + src + ' ' + e.name))
      return pr
    }
  })
  const muted = () => p.evaluate(() => JSON.parse(localStorage.getItem('saathi:v1') || '{}'))
  const step = async (name, fn, wait = 3500) => {
    await fn(); await p.waitForTimeout(wait)
    const log = await p.evaluate(() => window.__log.splice(0))
    const cap = await p.locator('.bubble__hi, .mini-bubble__text').first().textContent().catch(() => '')
    console.log(`\n[${name}] caption: ${cap.trim().slice(0, 50)}`); console.log(log.join('\n') || '  (no audio)')
  }
  await p.goto(URL, { waitUntil: 'networkidle' })
  if (LANG === 'en') await p.click('[role=radio][aria-label="English"]')
  await step('welcome → Start', () => p.click('.welcome .btn--primary'), 6000)
  await step('gender: tap पुरुष', () => (LANG === 'en' ? p.getByRole('button', { name: 'Man', exact: true }) : p.getByRole('button', { name: /पुरुष/ })).click())
  await step('name: type Ramesh', async () => { await p.click('[aria-label="Type instead"]'); await p.fill('#ask-input', 'Ramesh'); await p.click('button[type=submit]') })
  await step('age: type 24', async () => { await p.click('[aria-label="Type instead"]'); await p.fill('#ask-input', '24'); await p.click('button[type=submit]') })
  await step('skills: tap tailoring + continue', async () => { await p.locator('.tile').first().click(); await p.waitForTimeout(1500); await p.click('.dock .btn--primary') })
  await step('places: tap near home + continue', async () => { await p.locator('.option').first().click(); await p.waitForTimeout(1500); await p.click('.dock .btn--primary') })
  await step('shelf: open first job', () => p.locator('.pin').first().click(), 6000)
  await step('card: Haan', () => p.click('.dock .btn--primary'))
  await step('phone: type number', async () => { await p.click('[aria-label="Type instead"]'); await p.fill('#ask-input', '9876543210'); await p.click('button[type=submit]') })
  console.log('\nmuted in saved state?', (await muted()).seeker ? 'n/a' : '')
  await b.close()
})()
