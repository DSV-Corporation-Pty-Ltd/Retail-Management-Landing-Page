/*
 * Turns the built single-page app into real HTML files, one per address.
 *
 * Why this exists. Catalyst serves static files. /features is not a file, so
 * without this a crawler asking for it gets nothing — only the home page was
 * ever reachable. And the pages are drawn by JavaScript, which Googlebot runs
 * slowly and WhatsApp, LinkedIn and the rest do not run at all.
 *
 * After this, dist/features/index.html is a real file with its own title,
 * description, share card and visible words already in the source. The app
 * still takes over the moment its JavaScript loads; the HTML is what anyone
 * who never gets that far reads.
 *
 * It also writes sitemap.xml and fills the address into robots.txt, both from
 * the same table the pages use, so the three can never disagree.
 */
import { chromium } from 'playwright-core'
import { createServer } from 'vite'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(here, '..')
const dist = path.join(root, 'dist')

/* The table lives in src/, which is ESM the build understands and node does
   not (it reads import.meta.env). Vite loads it for us. */
const vite = await createServer({ root, server: { middlewareMode: true }, appType: 'custom' })
const { PAGES, INDEXABLE, SITE_URL } = await vite.ssrLoadModule('/src/seo.js')

/* A canonical link pointing at the wrong address is worse than none: it tells
   Google the real page is somewhere else. The domain is not settled yet, so
   say so rather than let a placeholder ship quietly. */
if (!process.env.VITE_SITE_URL) {
  console.warn(
    '\n  ! VITE_SITE_URL is not set — canonical links, the sitemap and the share\n' +
    '    card will all carry ' + SITE_URL + '\n' +
    '    Set it in .env before deploying, or every page points at the wrong site.\n',
  )
}

/* Serve what was built, exactly as Catalyst will. */
const preview = await import('vite').then((m) =>
  m.preview({ root, preview: { port: 4321, strictPort: true } }),
)
const base = 'http://localhost:4321'

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })

/* No animation: GSAP and the reveal observer start elements invisible, and a
   crawler should not be served opacity:0 words. */
await page.emulateMedia({ reducedMotion: 'reduce' })

let warnings = 0

for (const entry of PAGES) {
  const url = base + entry.path
  await page.goto(url, { waitUntil: 'networkidle' })

  /* Everything that only appears once something resolves. */
  if (entry.path === '/pricing') {
    /* The prices come from platform-service. If they are not there, the file
       would be written with "we couldn't load today's prices" baked in, which
       is worse than no file: say so loudly rather than ship it quietly. */
    const got = await page
      .waitForSelector('.plan-card:not(.plan-card--waiting)', { timeout: 15000 })
      .then(() => true, () => false)
    if (!got) {
      warnings++
      console.warn('  ! /pricing prerendered with no plans — platform-service did not answer')
    }
  }

  /* Reveal-on-scroll leaves blocks at opacity 0 until they are seen. Nobody
     scrolls a prerender, so mark them seen. */
  await page.evaluate(() => {
    for (const el of document.querySelectorAll('.reveal')) el.classList.add('revealed')
    for (const el of document.querySelectorAll('[style*="opacity"]')) {
      if (el.style.opacity === '0') el.style.removeProperty('opacity')
    }
    /* The theme is whatever the reader's browser remembers; do not bake one in. */
    document.documentElement.removeAttribute('data-theme')
  })
  await page.waitForTimeout(250)

  const html = '<!doctype html>\n' + (await page.evaluate(() => document.documentElement.outerHTML))

  const out =
    entry.path === '/' ? path.join(dist, 'index.html') : path.join(dist, entry.path.slice(1), 'index.html')
  await fs.mkdir(path.dirname(out), { recursive: true })
  await fs.writeFile(out, html, 'utf8')
  console.log('  ' + entry.path.padEnd(18) + Math.round(html.length / 1024) + ' kB')
}

await browser.close()
await preview.close()
await vite.close()

/* ---- sitemap.xml, from the same table ---- */
const today = new Date().toISOString().slice(0, 10)
const urls = INDEXABLE.map((p) => {
  /* Home first, then the pages a shop decides on, then the rest. */
  const priority = p.path === '/' ? '1.0' : ['/pricing', '/features'].includes(p.path) ? '0.9' : '0.8'
  return (
    '  <url>\n' +
    '    <loc>' + SITE_URL + (p.path === '/' ? '/' : p.path) + '</loc>\n' +
    '    <lastmod>' + today + '</lastmod>\n' +
    '    <changefreq>weekly</changefreq>\n' +
    '    <priority>' + priority + '</priority>\n' +
    '  </url>'
  )
}).join('\n')

await fs.writeFile(
  path.join(dist, 'sitemap.xml'),
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls +
    '\n</urlset>\n',
  'utf8',
)
console.log('  sitemap.xml      ' + INDEXABLE.length + ' pages')

/* ---- robots.txt gets the real address ---- */
const robots = await fs.readFile(path.join(dist, 'robots.txt'), 'utf8')
await fs.writeFile(path.join(dist, 'robots.txt'), robots.replace('__SITE_URL__', SITE_URL), 'utf8')
console.log('  robots.txt       ' + SITE_URL)

if (warnings > 0) {
  console.warn('\n' + warnings + ' warning(s) above — check before deploying.')
}
