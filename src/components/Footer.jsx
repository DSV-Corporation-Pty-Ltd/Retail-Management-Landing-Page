import { navigate, isExternal } from '../router.jsx'
import { ALL_PAGES as SECTIONS, START_HREF, START_LABEL } from '../sections.js'
import Logo from './Logo.jsx'

/*
 * Site footer: the last thing a visitor reads, so it carries the real company details
 * rather than a row of grey links. Four columns on a desktop, stacking to one on a
 * phone, over a bottom bar with the copyright and the legal links.
 *
 * Every link here goes somewhere that exists. Nothing is listed "coming soon" to pad
 * out a column.
 */

const PRODUCT = SECTIONS.map((s) => [s.to, s.label])

const LEGAL = [
  ['/privacy', 'Privacy Policy'],
  ['/terms', 'Terms & Conditions'],
  ['/delete-account', 'Delete your account'],
]

/* Read once, not on every render: the year does not change while the page is open. */
const YEAR = new Date().getFullYear()

export default function Footer() {
  const year = YEAR

  const go = (event, to) => {
    if (isExternal(to)) return // a real link out of here: let it go
    event.preventDefault()
    navigate(to)
  }

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <a
            href="/"
            className="site-footer__brandline"
            onClick={(event) => go(event, '/')}
            aria-label="DSV Corp Retail — home"
          >
            <Logo size={30} />
            <span className="site-footer__name">
              DSV Corp <strong>Retail</strong>
            </span>
          </a>
          <p className="site-footer__tagline">
            The billing counter, the stock room and the account books in one app — for
            single shops and growing chains.
          </p>
          <a
            href={START_HREF}
            onClick={(event) => go(event, START_HREF)}
            className="button button--primary site-footer__cta"
          >
            {START_LABEL}
          </a>
        </div>

        <nav className="site-footer__col" aria-label="Product">
          <h4>Product</h4>
          {PRODUCT.map(([to, label]) => (
            <a key={to} href={to} onClick={(event) => go(event, to)}>
              {label}
            </a>
          ))}
        </nav>

        <nav className="site-footer__col" aria-label="Legal">
          <h4>Legal</h4>
          {LEGAL.map(([to, label]) => (
            <a key={to} href={to} target="_blank" rel="noopener">
              {label}
            </a>
          ))}
        </nav>

        <div className="site-footer__col site-footer__col--contact" aria-label="Contact">
          <h4>Contact</h4>
          <address className="site-footer__address">
            <strong>DSV Corporation Pty Ltd</strong>
            <br />
            37 Vanburn Rd
            <br />
            Truganina VIC 3029
            <br />
            Australia
          </address>
          <a href="tel:130092180" className="site-footer__contactline">
            1300 92 180
          </a>
          <a href="mailto:support@dsvcorp.com.au" className="site-footer__contactline">
            support@dsvcorp.com.au
          </a>
        </div>
      </div>

      <div className="site-footer__bottom">
        <span>© {year} DSV Corporation Pty Ltd. All rights reserved.</span>
        <span className="site-footer__bottomlinks">
          <a href="/privacy" target="_blank" rel="noopener">
            Privacy
          </a>
          <span aria-hidden="true">·</span>
          <a href="/terms" target="_blank" rel="noopener">
            Terms
          </a>
          <span aria-hidden="true">·</span>
          <a href="/delete-account" target="_blank" rel="noopener">
            Delete account
          </a>
        </span>
      </div>
    </footer>
  )
}
