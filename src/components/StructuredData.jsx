import { useEffect } from 'react'
import { SITE_NAME, SITE_URL } from '../seo.js'
import { FAQ } from '../faq.js'

/*
 * What the site is, in the form a search engine reads rather than renders.
 *
 * One script tag, replaced whenever the page changes. Only what is actually on
 * the page goes in: marking up an FAQ that is not there, or a price that is
 * not shown, is what gets a site's rich results switched off.
 */

function organisation() {
  return {
    '@type': 'Organization',
    '@id': SITE_URL + '/#organisation',
    name: 'DSV Corporation Pty Ltd',
    url: SITE_URL,
    logo: SITE_URL + '/og.png',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '37 Vanburn Rd',
      addressLocality: 'Truganina',
      addressRegion: 'VIC',
      postalCode: '3029',
      addressCountry: 'AU',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: 'hello@dsvcorp.com.au',
      url: SITE_URL + '/contact',
    },
  }
}

function software() {
  return {
    '@type': 'SoftwareApplication',
    '@id': SITE_URL + '/#app',
    name: SITE_NAME,
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Point of Sale',
    operatingSystem: 'Web, Android, iOS',
    url: SITE_URL,
    publisher: { '@id': SITE_URL + '/#organisation' },
    description:
      'Billing, stock, purchases, GST and accounting for retail shops — one app for the counter, the stock ' +
      'room and the books.',
    /* No price and no rating here on purpose. The prices are the super admin's
       and change; a figure baked into the markup would go stale the day they
       do, and a rating we have not collected would be an invention. */
  }
}

function breadcrumb(path, title) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL + '/' },
      { '@type': 'ListItem', position: 2, name: title, item: SITE_URL + path },
    ],
  }
}

function faq() {
  const items = []
  for (const entry of FAQ) {
    items.push({
      '@type': 'Question',
      name: entry.q,
      acceptedAnswer: { '@type': 'Answer', text: entry.a },
    })
  }
  return { '@type': 'FAQPage', mainEntity: items }
}

export default function StructuredData({ path, title }) {
  useEffect(() => {
    const clean = (path || '/').replace(/\/+$/, '') || '/'
    const graph = [organisation(), software()]

    if (clean !== '/') graph.push(breadcrumb(clean, title))
    /* The questions are on the pricing page and nowhere else. */
    if (clean === '/pricing' && FAQ && FAQ.length > 0) graph.push(faq())

    const data = { '@context': 'https://schema.org', '@graph': graph }

    let el = document.head.querySelector('script[data-seo="graph"]')
    if (!el) {
      el = document.createElement('script')
      el.type = 'application/ld+json'
      el.setAttribute('data-seo', 'graph')
      document.head.appendChild(el)
    }
    el.textContent = JSON.stringify(data)
  }, [path, title])

  return null
}
