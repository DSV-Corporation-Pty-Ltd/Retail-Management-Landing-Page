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
          <a href="/privacy" target="_blank" rel="noopener">Privacy Policy</a>
          <a href="/terms" target="_blank" rel="noopener">Terms &amp; Conditions</a>
          <a href="/delete-account" target="_blank" rel="noopener">Delete account</a>
        </nav>

        <div className="site-footer__col" aria-label="Contact">
          <h4>Contact</h4>
          <p className="site-footer__address">
            <strong>DSV Corporation Pty Ltd</strong>
            <br />
            37 Vanburn Rd
            <br />
            Truganina VIC 3029, Australia
          </p>
          <a href="tel:130092180">1300 92 180</a>
          <a href="mailto:support@dsvcorp.com.au">support@dsvcorp.com.au</a>
        </div>
      </div>

      <div className="site-footer__bottom">
        <span>
          © {year} DSV Corporation Pty Ltd. All rights reserved.
        </span>
        <span className="site-footer__bottomlinks">
          <a href="/privacy" target="_blank" rel="noopener">Privacy</a>
          <span aria-hidden="true">·</span>
          <a href="/terms" target="_blank" rel="noopener">Terms</a>
          <span aria-hidden="true">·</span>
          <a href="/delete-account" target="_blank" rel="noopener">Delete account</a>
        </span>
      </div>
    </footer>
  )
}
