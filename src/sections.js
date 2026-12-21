/*
 * The header and footer menu: real pages, not anchors on one long page.
 *
 * Built from the feature list so a page and its menu entry can never drift apart.
 */
import { FEATURES } from './features.js'

/* The menu: the whole catalogue first, then the four areas most people come
   looking for, then pricing. The rest are a click away on the features page and
   are all listed in the footer — nine links across a header is not a menu. */
export const SECTIONS = [{ to: '/features', label: 'Features' }]
  .concat(
    FEATURES.filter((f) => ['billing', 'stock', 'accounting', 'reports'].indexOf(f.slug) !== -1).map(
      (f) => ({ to: '/' + f.slug, label: f.menu }),
    ),
  )
  .concat([
    { to: '/pricing', label: 'Pricing' },
    { to: '/contact', label: 'Contact' },
  ])

/* Everything, for the footer. */
export const ALL_PAGES = [{ to: '/features', label: 'All features' }]
  .concat(FEATURES.map((f) => ({ to: '/' + f.slug, label: f.menu })))
  .concat([
    { to: '/pricing', label: 'Pricing' },
    { to: '/contact', label: 'Contact us' },
  ])

export { SIGN_UP_URL, SIGN_IN_URL } from './config.js'
export { SIGN_UP_URL as START_HREF } from './config.js'
export const START_LABEL = 'Start free'
