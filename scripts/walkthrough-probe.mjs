/**
 * Scrolls the walkthrough track and measures Html overlay footprint vs viewport.
 */
import { chromium } from 'playwright'

const base = process.env.WALK_URL || 'http://127.0.0.1:5173'
const vh = 800
const vw = 1280

function coverageRatio(box, W, H) {
  if (!box) return null
  const w = Math.min(box.width, W)
  const h = Math.min(box.height, H)
  return (w * h) / (W * H)
}

const browser = await chromium.launch({ headless: true })
const page = await browser.newPage({ viewport: { width: vw, height: vh } })
await page.goto(`${base}/`, { waitUntil: 'domcontentloaded', timeout: 30000 })
await page.waitForSelector('#runthrough canvas', { timeout: 25000 })
await page.waitForTimeout(1500)

const track = page.locator('#runthrough')
await track.scrollIntoViewIfNeeded()

const results = []
for (let pct = 8; pct <= 92; pct += 21) {
  await page.evaluate((p) => {
    const el = document.getElementById('runthrough')
    if (!el) return
    const max = el.scrollHeight - window.innerHeight
    window.scrollTo({ top: el.offsetTop + (max * p) / 100, behavior: 'instant' })
  }, pct)
  await page.waitForTimeout(900)

  const panels = await page.locator('.station-screen-panel').all()
  let worst = 0
  let count = 0
  const canvasBox = await page.locator('#runthrough canvas').boundingBox()
  for (const panel of panels) {
    const box = await panel.boundingBox()
    const baseW = canvasBox?.width ?? vw
    const baseH = canvasBox?.height ?? vh
    const cov = coverageRatio(box, baseW, baseH)
    if (cov != null) {
      count++
      worst = Math.max(worst, cov)
    }
  }
  const hud = await page.locator('text=focus').first().textContent().catch(() => '')
  results.push({ pct, panelCount: count, maxCoverage: Math.round(worst * 1000) / 10, hud: hud?.trim() })
}

await browser.close()

const tooBig = results.filter((r) => r.maxCoverage > 38)
console.log(JSON.stringify({ results, tooBig, pass: tooBig.length === 0 }, null, 2))
process.exit(tooBig.length ? 1 : 0)
