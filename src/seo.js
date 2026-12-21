/*
 * What each page tells a search engine and a link preview.
 *
 * One entry per real address. The build reads this same table to write the
 * sitemap and to prerender, so a page cannot exist with no description, and
 * the sitemap cannot list an address that is not a page.
 */
import { FEATURES } from './features.js'

/*
 * Where the site lives. Canonical links, the sitemap and every share card
 * carry an absolute address, and a wrong one is worse than none: it tells
 * Google the real page is somewhere else.
 *
 * The domain is not settled yet (tracker row 60). Set VITE_SITE_URL in the
 * .env beside this project the day it is, and nothing else here changes.
 */
export const SITE_URL = (import.meta.env?.VITE_SITE_URL || 'https://www.dsvcorpretail.com').replace(/\/+$/, '')

export const SITE_NAME = 'DSV Corp Retail'

/* 1200x630, drawn by scripts/og-image.mjs and written into public/. */
export const OG_IMAGE = '/og.png'

const BASE = [
  {
    path: '/',
    title: 'DSV Corp Retail — billing, stock and books for Indian shops',
    description:
      'One app for the counter, the stock room and the accounts. GST billing, live stock across every branch, ' +
      'supplier purchases and books that write themselves. Free to start, no card.',
  },
  {
    path: '/features',
    title: 'All features — everything DSV Corp Retail does',
    description:
      'Every feature in one place, grouped the way a shopkeeper would group them: the counter, products, stock ' +
      'and buying, customers, money and books, people, tax and reports.',
  },
  {
    path: '/pricing',
    title: 'Pricing — simple plans for real shops',
    description:
      "Today's plans and prices, read straight from the app. Every new business starts free; change plan or stop " +
      'renewing whenever you like. Prices in Indian rupees.',
  },
  {
    path: '/contact',
    title: 'Contact us — talk to the people who built it',
    description:
      'Tell us about your shop and what you are trying to sort out. We answer within one working day, with a ' +
      'straight answer rather than a sales pitch.',
  },
]

/* An area page's words are already written on the page; its description is
   the same promise, so the snippet and the heading agree. */
const AREAS = FEATURES.map((f) => ({
  path: '/' + f.slug,
  title: f.title + ' — ' + SITE_NAME,
  description: f.blurb,
}))

/* Real pages, but nothing a search result should ever land on. */
const LEGAL = [
  { path: '/privacy', title: 'Privacy Policy — ' + SITE_NAME, description: 'How DSV Corp Retail handles your data.', noIndex: true },
  { path: '/terms', title: 'Terms & Conditions — ' + SITE_NAME, description: 'The terms you agree to when you use DSV Corp Retail.', noIndex: true },
  { path: '/delete-account', title: 'Delete your account — ' + SITE_NAME, description: 'How to delete your DSV Corp Retail account and what happens to your data.', noIndex: true },
]

export const PAGES = BASE.concat(AREAS).concat(LEGAL)

/* The ones a crawler should walk and the sitemap should list. */
export const INDEXABLE = PAGES.filter((p) => !p.noIndex)

export function seoFor(path) {
  const clean = (path || '/').replace(/\/+$/, '') || '/'
  for (const page of PAGES) {
    if (page.path === clean) return page
  }
  /* Anything else is the 404 page: give it a title, and keep it out of the index. */
  return { path: clean, title: 'Page not found — ' + SITE_NAME, description: '', noIndex: true }
}
