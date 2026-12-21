import { useEffect, useRef, useState } from 'react'
import { Link, navigate, isExternal, useRoute } from '../router.jsx'
import { SECTIONS, START_HREF, START_LABEL } from '../sections.js'
import AppLink from './AppLink.jsx'
import Logo from './Logo.jsx'
import Glyph from '../glyphs.jsx'
import { readTheme, applyTheme } from '../theme.js'

/*
 * Site header.
 *
 * Resting at the top it sits on the canvas with no chrome at all; once you scroll it
 * becomes a floating glass bar, and it slides out of the way going down and back in
 * going up — so the page keeps its full height while reading, and the call to action
 * is one small scroll away at any point.
 *
 * On a narrow screen the links move into a full-height sheet, because a row of six
 * links squeezed into 360px is how most sites quietly become unusable on a phone.
 */

const LINKS = SECTIONS

export default function Header() {
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState(readTheme)
  const lastY = useRef(0)
  const here = useRoute().path.replace(/\/+$/, '') || '/'

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 12)
      const goingDown = y > lastY.current
      if (y < 80) {
        setHidden(false)
      } else if (goingDown && y - lastY.current > 2) {
        setHidden(true)
      } else if (!goingDown && lastY.current - y > 2) {
        setHidden(false)
      }
      lastY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // The sheet is a layer over the page: the page behind it must not scroll, and Escape
  // must close it, or a phone user can end up trapped.
  useEffect(() => {
    if (!menuOpen) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  const go = (event, to) => {
    if (isExternal(to)) {
      setMenuOpen(false)
      return // a real link out of here: let it go
    }
    event.preventDefault()
    setMenuOpen(false)
    navigate(to)
  }

  const cls = [
    'site-header',
    hidden && !menuOpen ? 'site-header--hidden' : '',
    scrolled ? 'site-header--scrolled' : '',
    menuOpen ? 'site-header--open' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <>
      <header className={cls}>
        <div className="site-header__inner">
          <Link to="/" className="site-header__brand" aria-label="DSV Corp Retail — home">
            <Logo />
            <span className="site-header__name">
              DSV Corp <strong>Retail</strong>
            </span>
          </Link>

          <nav className="site-header__nav" aria-label="Main">
            {LINKS.map((link) => (
              <a
                key={link.to}
                href={link.to}
                onClick={(event) => go(event, link.to)}
                className={here === link.to ? 'is-active' : undefined}
                aria-current={here === link.to ? 'page' : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="site-header__end">
            {/* Light or dark for the whole site. The app has the same switch. */}
            <button
              type="button"
              className="site-header__theme"
              aria-label={theme === 'dark' ? 'Switch to light' : 'Switch to dark'}
              aria-pressed={theme === 'dark'}
              title={theme === 'dark' ? 'Switch to light' : 'Switch to dark'}
              onClick={() => {
                const next = theme === 'dark' ? 'light' : 'dark'
                applyTheme(next)
                setTheme(next)
              }}
            >
              <Glyph name={theme === 'dark' ? 'sun' : 'moon'} size={19} />
            </button>
            <AppLink
              href={START_HREF}
              onClick={() => setMenuOpen(false)}
              className="button button--primary site-header__cta"
            >
              {START_LABEL}
            </AppLink>
            <button
              type="button"
              className="site-header__burger"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        className={menuOpen ? 'site-sheet site-sheet--open' : 'site-sheet'}
        hidden={!menuOpen}
      >
        <nav className="site-sheet__nav" aria-label="Main (mobile)">
          {LINKS.map((link, index) => (
            <a
              key={link.to}
              href={link.to}
              onClick={(event) => go(event, link.to)}
              style={{ '--i': index }}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <AppLink
          href={START_HREF}
          onClick={() => setMenuOpen(false)}
          className="button button--primary button--lg site-sheet__cta"
        >
          {START_LABEL}
        </AppLink>
        <p className="site-sheet__foot">
          <a href="/privacy" target="_blank" rel="noopener">
            Privacy
          </a>
          <span aria-hidden="true">·</span>
          <a href="/terms" target="_blank" rel="noopener">
            Terms
          </a>
        </p>
      </div>
    </>
  )
}
