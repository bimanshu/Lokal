// Slide-ready before/after images for each iteration, plus the user flow.
// 1920×1080 PNG, transparent background, phones in an Android frame.
const { chromium } = require('/Users/bimanshu/.npm/_npx/e41f203b7505f1fb/node_modules/playwright')
const fs = require('fs')
const path = require('path')

const IT = '/Users/bimanshu/Downloads/visuals/Lokal/case-study/iterations'
const OUT = '/Users/bimanshu/Downloads/visuals/Lokal/case-study/deck-images'
const FLOW = path.join(__dirname, 'saathi-user-flow.html')
fs.mkdirSync(OUT, { recursive: true })

// [file name, before screens, after screens, optional labels under the after screens]
const sets = [
  ['01-haan-is-the-application', ['01-haan-flow/before/3-proof-worked-before.jpg', '01-haan-flow/before/4-proof-how-learned-no-skip.jpg'], ['01-haan-flow/after/2-congratulations-right-after-phone.jpg', '01-haan-flow/after/3-proof-optional-with-skip.jpg']],
  ['03-pick-more-than-one', ['03-choose-more-than-one/before/1-skills.jpg', '03-choose-more-than-one/before/2-places.jpg'], ['03-choose-more-than-one/after/1-skills-hindi.jpg', '03-choose-more-than-one/after/2-places-hindi.jpg']],
  ['04-shelf-then-cards', ['04-shelf-then-cards/before/1-one-card-at-a-time.jpg'], ['04-shelf-then-cards/after/1-shelf-gujarati.jpg', '04-shelf-then-cards/after/2-card-from-shelf-gujarati.jpg']],
  ['05-language-in-one-tap', ['05-language-button/before/1-dock-no-language.jpg'], ['05-language-button/after/3-gender-gujarati-chip-in-dock.jpg', '05-language-button/after/5-card-switched-to-hindi.jpg']],
  ['07-one-language-at-a-time', ['07-one-language/before/09-card.jpg'], ['07-one-language/after/09-card-hindi.jpg', '07-one-language/after/08-card-english.jpg', '07-one-language/after/10-card-gujarati.jpg'], ['हिंदी', 'English', 'ગુજરાતી'], true],
  ['08a-visual-polish-gender-skills', ['08-visual-polish/before/02-gender.jpg', '08-visual-polish/before/06-skills.jpg'], ['08-visual-polish/after/02-gender.jpg', '08-visual-polish/after/06-skills.jpg']],
  ['08b-visual-polish-card-congratulations', ['08-visual-polish/before/09-card.jpg', '08-visual-polish/before/11-congratulations.jpg'], ['08-visual-polish/after/09-card.jpg', '08-visual-polish/after/11-congratulations.jpg']],
  ['09-two-column-cards', ['09-two-column-cards/before/01-shelf.jpg', '09-two-column-cards/before/02-shelf-applied.jpg'], ['09-two-column-cards/after/01-shelf.jpg', '09-two-column-cards/after/02-shelf-applied.jpg']],
]

const status = `<div class="status"><span>10:30</span><i class="cam"></i><span class="icons">
  <svg viewBox="0 0 16 16" width="13" height="13"><path d="M1 13h2v2H1zM5 10h2v5H5zM9 7h2v8H9zM13 3h2v12h-2z" fill="currentColor"/></svg>
  <svg viewBox="0 0 16 16" width="13" height="13"><path d="M8 14.5 15.6 5A12 12 0 0 0 .4 5z" fill="currentColor"/></svg>
  <svg viewBox="0 0 24 12" width="22" height="11"><rect x=".75" y=".75" width="20" height="10.5" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="2.75" y="2.75" width="13" height="6.5" rx="1.25" fill="currentColor"/><rect x="22" y="4" width="1.75" height="4" rx=".75" fill="currentColor"/></svg>
</span></div>`

const phone = (src, label, patch) =>
  `<figure class="ph"><div class="body"><div class="screen">${status}<img src="file://${IT}/${src}">${patch ? '<i class="patch"></i>' : ''}</div></div>${label ? `<figcaption>${label}</figcaption>` : ''}</figure>`

const page = (before, after, labels = [], patch = false) => `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Hind:wght@600;700&family=Hind+Vadodara:wght@600&display=swap" rel="stylesheet">
<style>
html,body{margin:0;background:transparent}
body{width:1920px;height:1080px;display:flex;align-items:center;justify-content:center;gap:44px;font-family:Hind,'Hind Vadodara',sans-serif}
.group{display:flex;flex-direction:column;align-items:center;gap:22px}
.tag{font-weight:700;font-size:26px;line-height:1;padding:12px 26px 10px;border-radius:999px;background:#fff;color:#141414;box-shadow:inset 0 0 0 2px #d9d9d9}
.tag.after{background:#fdb100;box-shadow:none}
.phones{display:flex;gap:32px;align-items:flex-start}
.ph{margin:0;display:flex;flex-direction:column;align-items:center;gap:14px}
.body{padding:10px;border-radius:48px;background:#0f0f10;box-shadow:inset 0 0 0 2px #3b3b3e,inset 0 0 0 4px #0f0f10,0 0 0 1px #000,0 24px 50px rgba(0,0,0,.28)}
.screen{position:relative;width:375px;border-radius:38px;overflow:hidden;background:#fff}
.status{height:28px;display:flex;align-items:center;justify-content:space-between;padding:2px 20px 0 24px;background:#fff;color:#000;font:600 13px/1 Hind,sans-serif;position:relative}
.cam{position:absolute;left:50%;top:7px;width:13px;height:13px;margin-left:-6.5px;border-radius:50%;background:#0b0b0c;box-shadow:inset 0 0 0 3px #1d1d20}
.icons{display:inline-flex;align-items:center;gap:4px}
.screen img{display:block;width:375px;height:812px;object-fit:cover;object-position:top}
figcaption{font-weight:700;font-size:22px;line-height:1;padding:10px 20px 8px;border-radius:999px;background:#fff;color:#141414;box-shadow:inset 0 0 0 2px #d9d9d9}
.patch{position:absolute;left:300px;top:770px;width:58px;height:60px;border-radius:0 30px 30px 0;background:rgb(254,176,3)}
.arrow{width:72px;height:72px;border-radius:50%;background:#fdb100;display:grid;place-items:center;box-shadow:0 5px 0 #d08a00;margin-top:52px}
</style></head><body>
<div class="group"><div class="tag">Before</div><div class="phones">${before.map((s) => phone(s)).join('')}</div></div>
<div class="arrow"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#141414" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15M13 6l6 6-6 6"/></svg></div>
<div class="group"><div class="tag after">After</div><div class="phones">${after.map((s, i) => phone(s, labels[i], patch)).join('')}</div></div>
</body></html>`

;(async () => {
  for (const [, b, a] of sets) for (const s of [...b, ...a]) if (!fs.existsSync(`${IT}/${s}`)) throw new Error('missing ' + s)
  const browser = await chromium.launch({ executablePath: '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser', headless: true })
  const p = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 })
  for (const [name, before, after, labels, patch] of sets) {
    const html = path.join(__dirname, `deck-${name}.html`)
    fs.writeFileSync(html, page(before, after, labels, patch))
    await p.goto('file://' + html)
    await p.waitForLoadState('networkidle')
    await p.waitForTimeout(400)
    await p.screenshot({ path: `${OUT}/${name}.png`, omitBackground: true })
    console.log('saved', name)
  }
  // The user flow, as a crisp wide image on white
  const f = await browser.newPage({ viewport: { width: 1440, height: 1100 }, deviceScaleFactor: 2, colorScheme: 'light' })
  await f.goto('file://' + FLOW)
  await f.waitForLoadState('networkidle')
  await f.waitForTimeout(600)
  await f.locator('figure').screenshot({ path: `${OUT}/00-user-flow.png` })
  console.log('saved 00-user-flow')
  await browser.close()
})()
