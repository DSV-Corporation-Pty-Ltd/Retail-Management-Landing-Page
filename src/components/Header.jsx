import { useEffect, useRef, useState } from 'react'
import { Link } from '../router.jsx'
import Logo from './Logo.jsx'

/*
 * Modern reveal header: resting at the top of the page it blends into the canvas;
 * scrolling down it slides away; the first scroll up slides it back in on a glass
 * background. Links are plain anchors into the home page sections.
 */
export default function Header() {
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const lastY = useRef(0)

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

  const cls = [
    'site-header',
    hidden ? 'site-header--hidden' : '',
    scrolled ? 'site-header--scrolled' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <header className={cls}>
      <div className="site-header__inner">
        <Link to="/" className="site-header__brand" aria-label="DSV Corp Retail — home">
          <Logo />
          <span className="site-header__name">
            DSV Corp <strong>Retail</strong>
          </span>
        </Link>

        <nav className="site-header__nav" aria-label="Main">
          <Link to="/#features">Features</Link>
          <Link to="/#pricing">Pricing</Link>
          <a href="/privacy" target="_blank" rel="noopener">Legal</a>
        </nav>

        <Link to="/#early-access" className="button button--primary site-header__cta">
          Get early access
        </Link>
      </div>
    </header>
  )
}
