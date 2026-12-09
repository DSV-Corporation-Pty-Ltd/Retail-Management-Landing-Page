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
          <Link to="/legal#privacy">Privacy Policy</Link>
          <Link to="/legal#terms">Terms &amp; Conditions</Link>
          <Link to="/legal#delete-account">Delete account</Link>
        </nav>
      </div>

      <div className="site-footer__bottom">
        <span>
          © {year} DSV Corporation Pty Ltd. All rights reserved.
        </span>
        <span className="site-footer__bottomlinks">
          <Link to="/legal#privacy">Privacy</Link>
          <span aria-hidden="true">·</span>
          <Link to="/legal#terms">Terms</Link>
          <span aria-hidden="true">·</span>
          <Link to="/legal#delete-account">Delete account</Link>
        </span>
      </div>
    </footer>
  )
}
