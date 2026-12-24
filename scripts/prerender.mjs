/*
 * Turns the built single-page app into real HTML files, one per address.
 *
 * Why this exists. Catalyst serves static files. /features is not a file, so
 * without this a crawler asking for it gets nothing — only the home page was
 * ever reachable. And the pages are drawn by JavaScript, which Googlebot runs
 * slowly and WhatsApp, LinkedIn and the rest do not run at all.
 *
 * After this, dist/features/index.html is a real file with its own title,
 * description, share card and address already in the source. The app still
 * takes over the moment its JavaScript loads; the HTML is what anyone who
 * never gets that far reads.
 *
 * TWO WAYS OF WRITING THOSE FILES. With a real browser we load each page and
 * keep what it drew, words and all. Catalyst's build machine has no browser
 * and cannot be given one, so there we write the same files from the built
 * shell with each page's head tags filled in. The share cards, the canonical
 * links, the sitemap and the deep links all come out identical; what the
 * second way leaves out is the visible words, which only matter to a crawler
 * that runs no JavaScript at all. A deploy must never fail over this, so a
 * missing browser is a notice, not an error.
 *
 * It also writes sitemap.xml and fills the address into robots.txt, both from
 * the same table the pages use, so the three can never disagree.
 */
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
const { OG_IMAGE, PAGES, INDEXABLE, SITE_NAME, SITE_URL } = await vite.ssrLoadModule('/src/seo.js')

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

const addressOf = (page) => SITE_URL + (page.path === '/' ? '/' : page.path)
const fileFor = (page) =>
  page.path === '/' ? path.join(dist, 'index.html') : path.join(dist, page.path.slice(1), 'index.html')

async function write(page, html) {
  const out = fileFor(page)
  await fs.mkdir(path.dirname(out), { recursive: true })
  await fs.writeFile(out, html, 'utf8')
  console.log('  ' + page.path.padEnd(18) + Math.round(html.length / 1024) + ' kB')
}

/* ---------------------------------------------------------------- the browser */

/* playwright-core ships no browser of its own: it drives one that is already
   on the machine. On a build machine there is none, and that is not a fault
   to stop the deploy for. */
async function openBrowser() {
  try {
    const { chromium } = await import('playwright-core')
    return await chromium.launch()
  } catch (err) {
    const why = String((err && err.message) || err).split('\n')[0]
    console.warn(
      '\n  ! No browser to prerender with (' + why + ')\n' +
      '    Writing each page from the built shell instead: every address, title,\n' +
      '    description and share card is still there; the visible words are not.\n' +
      '    Run this where a Chromium is installed for the full version.\n',
    )
    return null
  }
}

async function prerenderWithBrowser(browser) {
  /* Serve what was built, exactly as Catalyst will. */
  const preview = await vitePreview()
  const base = 'http://localhost:4321'
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })

  /* No animation: GSAP and the reveal observer start elements invisible, and a
     crawler should not be served opacity:0 words. */
  await page.emulateMedia({ reducedMotion: 'reduce' })

  let warnings = 0

  for (const entry of PAGES) {
    await page.goto(base + entry.path, { waitUntil: 'networkidle' })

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

    await write(entry, '<!doctype html>\n' + (await page.evaluate(() => document.documentElement.outerHTML)))
  }

  await browser.close()
  await preview.close()
  return warnings
}

async function vitePreview() {
  const m = await import('vite')
  return m.preview({ root, preview: { port: 4321, strictPort: true } })
}

/* ------------------------------------------------------- without the browser */

/* Attribute values go inside double quotes, and a stray & or " there would
   break the tag. The descriptions are prose, so this is not hypothetical. */
function attr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/*
 * The same tags src/components/Seo.jsx sets once the app is running. The two
 * lists must stay in step: this one is what a crawler reads, that one is what
 * a reader clicking through the menu gets. Changing one means changing both.
 */
function headTags(page) {
  const url = addressOf(page)
  const image = SITE_URL + OG_IMAGE
  const tags = [
    '<link rel="canonical" href="' + attr(url) + '" />',
    page.noIndex ? '<meta name="robots" content="noindex, follow" />' : '',
    '<meta property="og:site_name" content="' + attr(SITE_NAME) + '" />',
    '<meta property="og:type" content="website" />',
    '<meta property="og:url" content="' + attr(url) + '" />',
    '<meta property="og:title" content="' + attr(page.title) + '" />',
    '<meta property="og:description" content="' + attr(page.description) + '" />',
    '<meta property="og:image" content="' + attr(image) + '" />',
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta property="og:locale" content="en_IN" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    '<meta name="twitter:title" content="' + attr(page.title) + '" />',
    '<meta name="twitter:description" content="' + attr(page.description) + '" />',
    '<meta name="twitter:image" content="' + attr(image) + '" />',
  ]
  return tags.filter(Boolean).map((one) => '    ' + one).join('\n')
}

async function prerenderFromShell() {
  /* Read it before the home page is written over it. */
  const shell = await fs.readFile(path.join(dist, 'index.html'), 'utf8')
  if (!shell.includes('</head>')) {
    throw new Error('dist/index.html has no </head> — nothing to fill in')
  }

  for (const entry of PAGES) {
    let html = shell
      .replace(/<title>[\s\S]*?<\/title>/, '<title>' + attr(entry.title) + '</title>')
      .replace(
        /<meta\s+name="description"[\s\S]*?\/>/,
        '<meta name="description" content="' + attr(entry.description) + '" />',
      )
    html = html.replace('</head>', headTags(entry) + '\n  </head>')
    await write(entry, html)
  }
  return 0
}

/* -------------------------------------------------------------- do the work */

const browser = await openBrowser()
const warnings = browser ? await prerenderWithBrowser(browser) : await prerenderFromShell()
await vite.close()

/* ---- sitemap.xml, from the same table ---- */
const today = new Date().toISOString().slice(0, 10)
const urls = INDEXABLE.map((p) => {
  /* Home first, then the pages a shop decides on, then the rest. */
  const priority = p.path === '/' ? '1.0' : ['/pricing', '/features'].includes(p.path) ? '0.9' : '0.8'
  return (
    '  <url>\n' +
    '    <loc>' + addressOf(p) + '</loc>\n' +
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
