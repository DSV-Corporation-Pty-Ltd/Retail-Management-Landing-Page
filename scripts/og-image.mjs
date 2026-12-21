/*
 * Draws public/og.png — the 1200x630 card WhatsApp, LinkedIn and the rest show
 * when somebody shares a link to the site.
 *
 * Run it by hand (npm run og) when the wording or the brand changes. It is not
 * part of the build: the picture does not change between deploys, and a build
 * that needs a browser to make a file it already has is a build that breaks on
 * a machine without one.
 */
import { chromium } from 'playwright-core'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const here = path.dirname(fileURLToPath(import.meta.url))
const out = path.join(here, '..', 'public', 'og.png')

const html = `<!doctype html>
<html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;800&display=swap" rel="stylesheet">
<style>
  * { margin: 0; box-sizing: border-box; }
  body {
    width: 1200px; height: 630px; display: flex; flex-direction: column;
    justify-content: center; padding: 0 86px; font-family: 'Plus Jakarta Sans', sans-serif;
    background: linear-gradient(120deg, #1e3a8a 0%, #2a5fd0 54%, #3b82f6 100%);
    color: #fff; position: relative; overflow: hidden;
  }
  /* The same dot texture the app lays over its coloured bands. */
  body::before {
    content: ''; position: absolute; inset: 0;
    background-image: radial-gradient(rgba(255,255,255,0.10) 1px, transparent 1.4px);
    background-size: 16px 16px;
  }
  .brand { display: flex; align-items: center; gap: 18px; margin-bottom: 40px; position: relative; }
  .mark {
    width: 64px; height: 64px; border-radius: 18px; background: #fff;
    display: grid; place-items: center;
  }
  .brand span { font-size: 30px; font-weight: 600; letter-spacing: -0.01em; }
  .brand b { font-weight: 800; }
  h1 {
    font-size: 72px; line-height: 1.05; font-weight: 800; letter-spacing: -0.035em;
    max-width: 880px; position: relative;
  }
  p {
    margin-top: 28px; font-size: 29px; line-height: 1.45; font-weight: 400;
    color: rgba(255,255,255,0.84); max-width: 860px; position: relative;
  }
  .foot {
    position: absolute; left: 86px; bottom: 56px; display: flex; gap: 14px; align-items: center;
    font-size: 23px; font-weight: 600; color: rgba(255,255,255,0.72);
  }
  .dot { width: 7px; height: 7px; border-radius: 50%; background: rgba(255,255,255,0.5); }
</style></head>
<body>
  <div class="brand">
    <div class="mark">
      <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#1e3a8a"
           stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/>
        <path d="M2 3h2.2l2.3 11.2a2 2 0 0 0 2 1.6h8.1a2 2 0 0 0 2-1.5L21 7H5.1"/>
      </svg>
    </div>
    <span>DSV Corp <b>Retail</b></span>
  </div>
  <h1>Run your whole shop from one app</h1>
  <p>Billing, live stock across every branch, supplier purchases, GST and books that write themselves.</p>
  <div class="foot"><span>Free to start</span><i class="dot"></i><span>No card</span><i class="dot"></i><span>Built for India</span></div>
</body></html>`

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await page.setContent(html, { waitUntil: 'networkidle' })
await page.waitForTimeout(600) // the webfont
await page.screenshot({ path: out })
await browser.close()
console.log('wrote', out)
