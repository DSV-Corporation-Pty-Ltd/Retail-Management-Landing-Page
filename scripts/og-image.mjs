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
      <!-- Nivitva's mark, the same artwork as public/favicon.svg and src/components/Logo.jsx. -->
      <svg width="38" height="38" viewBox="0 0 40 40">
        <path fill="#1e3a8a" fill-rule="evenodd" d="M29.96 27.23Q28.75 27.23 28.28 27.03Q27.81 26.84 23.79 22.93L19.77 19.02L19.71 19.04L19.65 19.06L19.18 21.80Q18.71 24.53 18.52 25.27Q18.32 26.02 17.99 26.39Q17.66 26.76 17.19 26.95Q16.72 27.15 16.02 27.15Q15.31 27.15 15.00 27.03Q14.69 26.91 14.39 26.62Q14.10 26.33 14.02 26.17Q13.95 26.02 13.91 25.51Q13.87 25.00 14.61 21.13Q15.35 17.27 15.35 16.56Q15.35 15.86 15.23 15.31Q15.12 14.77 14.57 13.36Q14.02 11.95 13.85 11.74L13.67 11.52L10.20 11.52Q6.72 11.52 6.48 11.41Q6.25 11.29 6.04 11.07Q5.82 10.86 5.74 10.70Q5.66 10.55 5.66 10.12Q5.66 9.69 5.82 9.41Q5.98 9.14 6.31 8.93Q6.64 8.71 6.84 8.67Q7.03 8.63 10.82 8.63Q14.61 8.63 15.23 8.83Q15.86 9.02 16.21 9.26Q16.56 9.49 17.66 10.51Q18.75 11.52 23.55 16.21L28.36 20.90L28.42 20.88L28.48 20.86L28.52 20.70Q28.55 20.55 29.26 16.68Q29.96 12.81 30.12 12.38Q30.27 11.95 30.53 11.70Q30.78 11.45 31.21 11.29Q31.64 11.13 32.93 11.13Q34.22 11.13 34.57 11.29Q34.92 11.45 35.14 11.78Q35.35 12.11 35.35 12.50Q35.35 12.89 34.80 15.59Q34.26 18.28 33.59 21.99Q32.93 25.70 32.73 26.05Q32.54 26.41 32.36 26.58Q32.19 26.76 31.68 26.99Q31.17 27.23 29.96 27.23ZM17.27 32.70Q16.72 32.70 16.25 32.46Q15.78 32.23 15.53 31.93Q15.27 31.64 15.12 31.21Q14.96 30.78 14.96 30.39Q14.96 30.00 15.16 29.53Q15.35 29.06 15.64 28.77Q15.94 28.48 16.37 28.28Q16.80 28.09 17.30 28.09Q17.81 28.09 18.20 28.24Q18.59 28.40 18.93 28.73Q19.26 29.06 19.41 29.41Q19.57 29.77 19.61 30.16Q19.65 30.55 19.45 31.09Q19.26 31.64 19.00 31.93Q18.75 32.23 18.28 32.46Q17.81 32.70 17.27 32.70ZM27.58 32.73Q27.19 32.70 26.84 32.54Q26.48 32.38 26.19 32.09Q25.90 31.80 25.70 31.37Q25.51 30.94 25.51 30.43Q25.51 29.92 25.70 29.49Q25.90 29.06 26.19 28.77Q26.48 28.48 26.95 28.28Q27.42 28.09 27.81 28.09Q28.20 28.09 28.63 28.24Q29.06 28.40 29.43 28.77Q29.80 29.14 29.96 29.53Q30.12 29.92 30.12 30.39Q30.12 30.86 29.84 31.41Q29.57 31.95 29.20 32.25Q28.83 32.54 28.40 32.66Q27.97 32.77 27.58 32.73Z"/>
        <path fill="#feaa05" fill-rule="evenodd" d="M8.55 24.10Q8.20 24.02 6.64 23.12Q5.08 22.23 4.94 22.01Q4.80 21.80 4.80 21.48Q4.80 21.17 6.21 18.83Q7.62 16.48 7.91 16.11Q8.20 15.74 8.48 15.59Q8.75 15.43 9.53 15.27L10.31 15.12L10.57 14.51Q10.82 13.91 11.19 13.50Q11.56 13.09 11.80 12.93Q12.03 12.77 12.70 12.54Q13.36 12.30 13.71 12.30L14.06 12.30L14.14 12.58L14.22 12.85L13.71 12.85Q13.20 12.85 12.73 13.05Q12.27 13.24 11.78 13.69Q11.29 14.14 11.13 14.45Q10.98 14.77 11.00 14.90L11.02 15.04L11.33 15.08Q11.64 15.12 11.86 15.33Q12.07 15.55 12.15 15.78L12.23 16.02L12.36 16.07L12.50 16.13L12.89 15.98Q13.28 15.82 13.65 15.49Q14.02 15.16 14.22 14.84Q14.41 14.53 14.51 14.08L14.61 13.63L14.79 14.08L14.96 14.53L14.73 14.96Q14.49 15.39 14.16 15.72Q13.83 16.05 13.48 16.25Q13.12 16.45 12.79 16.54L12.46 16.64L12.62 17.11Q12.77 17.58 12.77 17.85Q12.77 18.12 12.70 18.40Q12.62 18.67 11.05 21.25Q9.49 23.83 9.20 24.00L8.91 24.18L8.55 24.10ZM11.00 17.17Q11.09 17.15 11.23 17.01Q11.37 16.88 11.41 16.64L11.45 16.41L11.27 16.19L11.09 15.98L10.90 15.94L10.70 15.90L10.45 16.07L10.20 16.25L10.16 16.45L10.12 16.64L10.29 16.89L10.47 17.15L10.68 17.17Q10.90 17.19 11.00 17.17Z"/>
      </svg>
    </div>
    <span><b>Nivitva</b></span>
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
