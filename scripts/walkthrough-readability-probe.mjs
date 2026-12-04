/**
 * Verifies walkthrough readout uses screen-space typography (>= 20px title).
 */
import { chromium } from 'playwright'

const base = process.env.WALK_URL || 'http://127.0.0.1:5173'

const browser = await chromium.launch({ headless: true })
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
await page.goto(`${base}/`, { waitUntil: 'domcontentloaded', timeout: 30000 })
await page.waitForSelector('#runthrough', { timeout: 20000 })
await page.locator('#runthrough').scrollIntoViewIfNeeded()

let best = { titlePx: 0, pct: 0 }
for (let pct = 5; pct <= 95; pct += 15) {
  await page.evaluate((p) => {
    const el = document.getElementById('runthrough')
    if (!el) return
    const max = el.scrollHeight - window.innerHeight
    window.scrollTo({ top: el.offsetTop + (max * p) / 100, behavior: 'instant' })
  }, pct)
  await page.waitForTimeout(700)

  const readout = page.locator('.station-screen-hud')
  if ((await readout.count()) === 0) continue
  const title = readout.locator('h2').first()
  const fontSize = await title.evaluate((el) => parseFloat(getComputedStyle(el).fontSize))
  if (fontSize > best.titlePx) best = { titlePx: fontSize, pct }
}

await browser.close()

const pass = best.titlePx >= 20
console.log(JSON.stringify({ best, pass, minTitlePx: 20 }, null, 2))
process.exit(pass ? 0 : 1)
