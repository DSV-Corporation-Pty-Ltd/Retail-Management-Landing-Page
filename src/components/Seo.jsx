import { useEffect } from 'react'
import { OG_IMAGE, SITE_NAME, SITE_URL, seoFor } from '../seo.js'

/*
 * The head tags for whichever page is open.
 *
 * The build prerenders these into each page's HTML, so a crawler that runs no
 * JavaScript already has them. This keeps them right afterwards, when somebody
 * clicks through the menu and the address changes without a page load — the
 * prerendered tags would otherwise stay on the first page they landed on.
 */

function tag(selector, make) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = make()
    document.head.appendChild(el)
  }
  return el
}

function meta(name, content, byProperty) {
  const attr = byProperty ? 'property' : 'name'
  const el = tag('meta[' + attr + '="' + name + '"]', () => {
    const made = document.createElement('meta')
    made.setAttribute(attr, name)
    return made
  })
  el.setAttribute('content', content)
}

function dropMeta(name) {
  const el = document.head.querySelector('meta[name="' + name + '"]')
  if (el) el.remove()
}

export default function Seo({ path }) {
  useEffect(() => {
    const page = seoFor(path)
    const url = SITE_URL + (page.path === '/' ? '/' : page.path)

    document.title = page.title
    meta('description', page.description)

    /* One address per page, so two ways of reaching it are not read as two
       pages competing with each other. */
    const canonical = tag('link[rel="canonical"]', () => {
      const made = document.createElement('link')
      made.setAttribute('rel', 'canonical')
      return made
    })
    canonical.setAttribute('href', url)

    if (page.noIndex) meta('robots', 'noindex, follow')
    else dropMeta('robots')

    /* What WhatsApp, LinkedIn and the rest show when somebody shares the link.
       None of them run JavaScript, which is why these are prerendered too. */
    meta('og:site_name', SITE_NAME, true)
    meta('og:type', 'website', true)
    meta('og:url', url, true)
    meta('og:title', page.title, true)
    meta('og:description', page.description, true)
    meta('og:image', SITE_URL + OG_IMAGE, true)
    meta('og:image:width', '1200', true)
    meta('og:image:height', '630', true)
    meta('og:locale', 'en_IN', true)

    meta('twitter:card', 'summary_large_image')
    meta('twitter:title', page.title)
    meta('twitter:description', page.description)
    meta('twitter:image', SITE_URL + OG_IMAGE)
  }, [path])

  return null
}
