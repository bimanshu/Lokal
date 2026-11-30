// Drives the app with a fake speech recogniser that behaves like real phones do.
const { chromium } = require('/Users/bimanshu/.npm/_npx/e41f203b7505f1fb/node_modules/playwright')
const fake = () => {
  window.__said = []
  class FakeRec {
    start() {
      const step = window.__said.shift() || { error: 'no-speech' }
      setTimeout(() => {
        if (step.error) { this.onerror && this.onerror({ error: step.error }); this.onend && this.onend(); return }
        const res = [{ transcript: step.text }]; res.isFinal = !!step.final
        this.onresult && this.onresult({ resultIndex: 0, results: [res] })
        setTimeout(() => this.onend && this.onend(), 120)
      }, 150)
    }
    stop() {} abort() {}
  }
  window.webkitSpeechRecognition = FakeRec
  window.SpeechRecognition = FakeRec
}
const seeker = { lang: 'hi', gender: null, guide: 'lakshmi', guideChosenBy: 'default', name: 'Sunita', age: null, skills: [], otherSkill: '', places: { near: null, town: false, cities: null }, phone: '', contact: null }
const state = { screen: 'gender', seeker, decisions: {}, applications: [], applyingFor: null, round: [], openJob: null, resume: null, reports: [] }
;(async () => {
  const b = await chromium.launch({ executablePath: '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser', headless: true })
  const run = async (title, said, after) => {
    const ctx = await b.newContext({ viewport: { width: 393, height: 852 }, isMobile: true, hasTouch: true })
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(String(e)))
    await p.route('**/agentation*', (r) => r.fulfill({ contentType: 'application/javascript', body: 'export function Agentation(){return null}' }))
    await p.addInitScript(fake)
    await p.goto('http://localhost:5190/')
    await p.evaluate((s) => localStorage.setItem('saathi:v1', JSON.stringify(s)), state)
    await p.reload(); await p.waitForTimeout(400)
    await p.evaluate((s) => { window.__said = s }, said)
    await p.click('.welcome .btn--primary'); await p.waitForTimeout(800)
    const out = await after(p)
    console.log((out.pass ? 'PASS ' : 'FAIL ') + title + ' → ' + out.note + (errs.length ? ' | page errors: ' + errs.join(' ; ') : ''))
    await ctx.close()
  }
  const where = (p) => p.evaluate(() => JSON.parse(localStorage.getItem('saathi:v1')))
  const tapMic = async (p) => { await p.click('button.mic'); await p.waitForTimeout(2200) }

  await run('Say "पुरुष", never marked final (iPhone / tap-to-stop)', [{ text: 'पुरुष' }], async (p) => {
    await tapMic(p); const s = await where(p)
    return { pass: s.seeker.gender === 'man' && s.seeker.guide === 'gopal' && s.screen === 'name', note: `gender=${s.seeker.gender}, guide=${s.seeker.guide}, screen=${s.screen}` }
  })
  await run('Say "mahila" written in English letters', [{ text: 'Mahila', final: true }], async (p) => {
    await tapMic(p); const s = await where(p)
    return { pass: s.seeker.gender === 'woman' && s.screen === 'name', note: `gender=${s.seeker.gender}, screen=${s.screen}` }
  })
  await run('Say "woman" (used to match "man" too)', [{ text: 'woman', final: true }], async (p) => {
    await tapMic(p); const s = await where(p)
    return { pass: s.seeker.gender === 'woman', note: `gender=${s.seeker.gender}` }
  })
  await run('Say "पुरुष", then say a name "रमेश" (not final)', [{ text: 'पुरुष' }, { text: 'रमेश' }], async (p) => {
    await tapMic(p)
    // The name screen opens with the saved name read back; "Say it again" listens
    await p.click('.dock .btn--secondary'); await p.waitForTimeout(2200)
    const chip = await p.locator('.answer__value').textContent().catch(() => null)
    const typing = await p.locator('#ask-input').count()
    return { pass: chip === 'रमेश' && typing === 0, note: `heard chip="${chip}", keyboard open=${typing > 0}` }
  })
  await run('Browser blocks speech (Brave: "network" every time)', [{ error: 'network' }, { error: 'network' }], async (p) => {
    await tapMic(p); const micAfter1 = await p.locator('button.mic').count()
    await tapMic(p); const micAfter2 = await p.locator('button.mic').count()
    const caption = await p.locator('.bubble__hi').textContent()
    return { pass: micAfter1 === 1 && micAfter2 === 0, note: `mic after 1st fail=${micAfter1}, after 2nd=${micAfter2}, guide says "${caption.trim().slice(0, 40)}"` }
  })
  await run('Mic permission refused', [{ error: 'not-allowed' }], async (p) => {
    await tapMic(p); const mic = await p.locator('button.mic').count()
    return { pass: mic === 0, note: `mic shown=${mic}` }
  })
  await b.close()
})()
