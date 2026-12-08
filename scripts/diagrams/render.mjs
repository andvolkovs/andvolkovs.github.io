// Renders reach-connects.html to the light and dark PNGs the page's webp images are
// made from (1760 px wide, the size the gallery shows). Needs Google Chrome and
// playwright-core: `node scripts/diagrams/render.mjs <out-dir>`.
import { chromium } from 'playwright-core'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, join, resolve } from 'node:path'

const here = dirname(fileURLToPath(import.meta.url))
const out = resolve(process.argv[2] ?? '.')
const page = pathToFileURL(join(here, 'reach-connects.html')).href
const browser = await chromium.launch({ channel: 'chrome' })
const tab = await browser.newPage({ viewport: { width: 1240, height: 680 }, deviceScaleFactor: 1760 / 1240 })
for (const theme of ['light', 'dark']) {
  await tab.goto(theme === 'dark' ? `${page}?dark` : page)
  await tab.evaluate(() => document.fonts.ready)
  await tab.screenshot({ path: join(out, `connects-${theme}.png`) })
}
await browser.close()
