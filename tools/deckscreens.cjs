// The deck's seeker-screen images: each app screenshot (375×782) under an
// Android status bar, as one 375×812 picture at 2x. The deck's phone frame
// draws the punch-hole camera, so the bar leaves its middle clear.
const { chromium } = require('/Users/bimanshu/.npm/_npx/e41f203b7505f1fb/node_modules/playwright')
const OUT = '/Users/bimanshu/Downloads/visuals/Lokal/public/screens'
require('fs').mkdirSync(OUT, { recursive: true })
const pick = [
  ['s01', '01-welcome', '#fdb100'], ['s02', '02-gender'], ['s03', '04-name-readback'], ['s04', '06-skills'], ['s05', '07-places'],
  ['s06', '08-shelf'], ['s07', '09-card'], ['s08', '10-phone'], ['s09', '11-congratulations'], ['s10', '13-proof'],
]
;(async () => {
  const b = await chromium.launch({ executablePath: '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser', headless: true, args: ['--allow-file-access-from-files'] })
  const p = await b.newPage({ viewport: { width: 375, height: 812 }, deviceScaleFactor: 2 })
  for (const [name, shot, bar = '#ffffff'] of pick) {
    const html = `${__dirname}/deckscreen-${name}.html`
    require('fs').writeFileSync(html, `<html><body style="margin:0;width:375px;height:812px;overflow:hidden;font-family:-apple-system,system-ui,sans-serif">
      <div style="height:30px;background:${bar};display:flex;align-items:center;justify-content:space-between;padding:2px 22px 0 24px;box-sizing:border-box;font-weight:600;font-size:13px;color:#000">
        <span>10:30</span>
        <span style="display:inline-flex;gap:4px;align-items:center">
          <svg viewBox="0 0 16 16" width="13" height="13"><path d="M1 13h2v2H1zM5 10h2v5H5zM9 7h2v8H9zM13 3h2v12h-2z" fill="#000"/></svg>
          <svg viewBox="0 0 16 16" width="13" height="13"><path d="M8 14.5 15.6 5A12 12 0 0 0 .4 5z" fill="#000"/></svg>
          <svg viewBox="0 0 24 12" width="22" height="11"><rect x=".75" y=".75" width="20" height="10.5" rx="2.5" fill="none" stroke="#000" stroke-width="1.5"/><rect x="2.75" y="2.75" width="13" height="6.5" rx="1.25" fill="#000"/><rect x="22" y="4" width="1.75" height="4" rx=".75" fill="#000"/></svg>
        </span>
      </div>
      <img src="file://${__dirname}/deckraw/${shot}.jpg" style="display:block;width:375px;height:782px">
    </body></html>`)
    await p.goto('file://' + html)
    await p.waitForFunction(() => document.images[0].complete && document.images[0].naturalWidth > 0)
    await p.screenshot({ path: `${OUT}/${name}.jpg`, type: 'jpeg', quality: 88 })
    console.log('saved', name, '←', shot)
  }
  await b.close()
})()
