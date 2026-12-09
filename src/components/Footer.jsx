import { Link } from '../router.jsx'
import Logo from './Logo.jsx'

const YEAR = new Date().getFullYear()

export default function Footer() {
  const year = YEAR
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <div className="site-footer__brandline">
            <Logo size={26} />
            <span className="site-footer__name">
              DSV Corp <strong>Retail</strong>
            </span>
          </div>
          <p className="site-footer__tagline">
            Billing, inventory, GST and accounting for retail shops — one app for the
            counter, the stock room and the books.
          </p>
        </div>

        <nav className="site-footer__col" aria-label="Product">
          <h4>Product</h4>
          <Link to="/#features">Features</Link>
          <Link to="/#pricing">
            Pricing <span className="soon-tag">Soon</span>
          </Link>
          <Link to="/#early-access">
            Early access
          </Link>
        </nav>

        <nav className="site-footer__col" aria-label="Legal">
          <h4>Legal</h4>
          <a href="/legal#privacy" target="_blank" rel="noopener">Privacy Policy</a>
          <a href="/legal#terms" target="_blank" rel="noopener">Terms &amp; Conditions</a>
          <a href="/legal#delete-account" target="_blank" rel="noopener">Delete account</a>
        </nav>
      </div>

      <div className="site-footer__bottom">
        <span>
          © {year} DSV Corporation Pty Ltd. All rights reserved.
        </span>
        <span className="site-footer__bottomlinks">
          <a href="/legal#privacy" target="_blank" rel="noopener">Privacy</a>
          <span aria-hidden="true">·</span>
          <a href="/legal#terms" target="_blank" rel="noopener">Terms</a>
          <span aria-hidden="true">·</span>
          <a href="/legal#delete-account" target="_blank" rel="noopener">Delete account</a>
        </span>
      </div>
    </footer>
  )
}
