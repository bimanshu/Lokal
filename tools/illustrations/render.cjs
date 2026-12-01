// Renders sunita.svg and ramesh.svg (next to this file) to transparent PNGs at 2x,
// 1168×1670, straight into the deck's public/illustrations/.
// Usage: node tools/illustrations/render.cjs [sunita] [ramesh]
const { chromium } = require('/Users/bimanshu/.npm/_npx/e41f203b7505f1fb/node_modules/playwright')
const fs = require('fs')
const path = require('path')
const OUT = path.join(__dirname, '../../public/illustrations')
const names = process.argv.slice(2).length ? process.argv.slice(2) : ['sunita', 'ramesh']
;(async () => {
  const b = await chromium.launch({ executablePath: '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser', headless: true })
  const p = await b.newPage({ viewport: { width: 584, height: 835 }, deviceScaleFactor: 2 })
  for (const n of names) {
    await p.setContent(`<style>html,body{margin:0;background:transparent}</style>${fs.readFileSync(path.join(__dirname, `${n}.svg`), 'utf8')}`)
    await p.locator('svg').screenshot({ path: path.join(OUT, `${n}.png`), omitBackground: true })
    console.log('saved', `${n}.png`)
  }
  await b.close()
})()
