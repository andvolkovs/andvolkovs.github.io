// Still pictures of every live demo in the project galleries, in light and dark: the gallery
// shows one at once while its demo loads, then the demo fades in over it.
//
//   npm run build && npx astro preview --port 4322     (in another terminal)
//   node scripts/posters.mjs [http://localhost:4322]
//
// Each `type: embed` item with a `poster` writes that file and its `posterLight`. The picture is
// the demo's first frame (its stage drawn, fonts in), so the swap to the live demo is seamless.
// Needs Google Chrome and playwright-core.
import { chromium } from 'playwright-core'
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const base = process.argv[2] ?? 'http://localhost:4322'
const projects = join(root, 'src/content/projects')

/** The embed items of every project, read straight from the front matter. */
function embeds() {
  const out = []
  for (const file of readdirSync(projects).filter((f) => f.endsWith('.md'))) {
    const text = readFileSync(join(projects, file), 'utf8')
    for (const block of text.split(/\n\s+- type: /).slice(1)) {
      if (!block.startsWith('embed')) continue
      const field = (k) => block.match(new RegExp(`\\n\\s+${k}: (.+)`))?.[1].trim().replace(/^['"]|['"]$/g, '')
      const item = { src: field('src'), aspect: Number(field('aspect') ?? 1.6), poster: field('poster'), posterLight: field('posterLight') }
      if (item.src && item.poster) out.push(item)
    }
  }
  return out
}

const WIDE = 960 // CSS px; shown at most ~880 px wide, so 1.5× covers sharp screens
const browser = await chromium.launch({ channel: 'chrome' })
for (const item of embeds()) {
  for (const [theme, path] of [['dark', item.poster], ['light', item.posterLight]]) {
    if (!path) continue
    const phone = item.aspect < 1
    const width = phone ? 380 : WIDE
    const height = Math.round(width / item.aspect)
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: phone ? 2 : 1.5, colorScheme: theme })
    const cdp = await page.context().newCDPSession(page)
    // The phone sits on nothing: keep its corners see-through
    await cdp.send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } })
    await page.goto(`${base}${item.src}&theme=${theme}`)
    // First frame: the stage is placed and its fonts are in
    await page.waitForFunction(() => {
      const stage = document.querySelector('.ss-stage')
      return stage && !stage.hasAttribute('data-placing') && document.fonts.status === 'loaded'
    })
    const { data } = await cdp.send('Page.captureScreenshot', { format: 'webp', quality: 82 })
    const file = join(root, 'public', path)
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, Buffer.from(data, 'base64'))
    console.log(`${path}  ${Math.round(Buffer.from(data, 'base64').length / 1024)} KB`)
    await page.close()
  }
}
await browser.close()
