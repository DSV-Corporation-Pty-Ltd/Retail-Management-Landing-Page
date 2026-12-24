import { useEffect, useRef, useState } from 'react'
import { Link } from '../../router.jsx'
import Logo from '../../components/Logo.jsx'

export const LAST_UPDATED = '9 December 2026'
export const SUPPORT_EMAIL = 'support@dsvcorp.com.au'
export const COMPANY_ADDRESS = '37 Vanburn Rd, Truganina VIC 3029, Australia'

/* Read once, not on every render. */
const YEAR = new Date().getFullYear()

const PAGES = [
  ['/privacy', 'Privacy Policy'],
  ['/terms', 'Terms & Conditions'],
  ['/delete-account', 'Delete account'],
]

/** "3. What information we process" -> "what-information-we-process" */
function slug(text) {
  return text
    .toLowerCase()
    .replace(/^\s*\d+[.)]\s*/, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
}

/**
 * Builds the contents list from the headings the page already renders, and follows the
 * reader down it. Doing it this way means the policy text stays one plain document —
 * nobody has to keep a hand-written list of sections in step with it, which is exactly
 * the kind of thing that goes stale the first time a clause is added.
 */
function useContents(containerRef, page) {
  const [items, setItems] = useState([])
  const [active, setActive] = useState(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return undefined

    const headings = Array.from(container.querySelectorAll('h3'))
    const found = []
    for (let i = 0; i < headings.length; i++) {
      const heading = headings[i]
      const text = heading.textContent.trim()
      if (!heading.id) heading.id = slug(text) || 'section-' + (i + 1)
      found.push({ id: heading.id, text })
    }
    setItems(found)
    if (found.length === 0) return undefined

    const spy = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-12% 0px -75% 0px', threshold: 0 },
    )
    headings.forEach((heading) => spy.observe(heading))
    return () => spy.disconnect()
  }, [containerRef, page])

  return { items, active }
}

/** Appears once you are far enough down to want it. */
function BackToTop() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      type="button"
      className={show ? 'legal__totop legal__totop--show' : 'legal__totop'}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
        <path
          d="M8 13V3.5M8 3.5 3.5 8M8 3.5 12.5 8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      Top
    </button>
  )
}

/**
 * The shell every legal page sits in. These pages are opened on their own — from the
 * app stores, from inside the app, from an email — so they carry their own slim bar
 * and sign-off instead of the site header and footer.
 */
export function LegalPage({ title, intro, meta, current, children }) {
  const body = useRef(null)
  const { items, active } = useContents(body, current)
  const hasContents = items.length > 2

  return (
    <div className="legal-page">
      <div className="legal-bar">
        <div className="legal-bar__inner">
          <Link to="/" className="legal-bar__brand" aria-label="Nivitva — home">
            <Logo size={26} />
            <span>
              <strong>Nivitva</strong>
            </span>
          </Link>
          <Link to="/" className="legal-bar__back">
            Back to site
          </Link>
        </div>
      </div>

      <header className="legal-hero">
        <div className="legal-hero__inner">
          <span className="pill pill--soft">Legal</span>
          <h1>{title}</h1>
          {intro ? <p className="legal-hero__intro">{intro}</p> : null}
          {meta ? <p className="legal-hero__meta">{meta}</p> : null}
          <nav className="legal__chips" aria-label="Legal pages">
            {PAGES.map(([to, label]) => (
              <Link
                key={to}
                to={to}
                className={to === current ? 'is-active' : undefined}
                aria-current={to === current ? 'page' : undefined}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {/* Without enough headings there is no contents list, and then the page is one column:
          the grid's first track is a fixed 232px, so a body left in it comes out as a narrow
          strip (which is what the Terms page did - its sections are a numbered list, not
          headings). */}
      <div className={'legal-layout' + (hasContents ? '' : ' legal-layout--solo')}>
        {hasContents ? (
          <aside className="legal-toc" aria-label="On this page">
            <p className="legal-toc__title">On this page</p>
            <ol>
              {items.map((item) => (
                <li key={item.id}>
                  <a
                    href={'#' + item.id}
                    className={active === item.id ? 'is-active' : undefined}
                  >
                    {item.text}
                  </a>
                </li>
              ))}
            </ol>
          </aside>
        ) : null}

        <main className="legal" ref={body}>
          {children}
        </main>
      </div>

      <footer className="legal-foot">
        <div className="legal-foot__inner">
          <p>
            <strong>DSV Corporation Pty Ltd</strong>
            <br />
            {COMPANY_ADDRESS}
            <br />
            <a href={'mailto:' + SUPPORT_EMAIL}>{SUPPORT_EMAIL}</a>
          </p>
          <p className="legal-foot__links">
            {PAGES.map(([to, label]) => (
              <Link key={to} to={to}>
                {label}
              </Link>
            ))}
          </p>
          <p className="legal-foot__copy">
            © {YEAR} DSV Corporation Pty Ltd. All rights reserved.
          </p>
        </div>
      </footer>

      <BackToTop />
    </div>
  )
}
