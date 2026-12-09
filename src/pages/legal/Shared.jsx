import { Link } from '../../router.jsx'
import Logo from '../../components/Logo.jsx'

export const LAST_UPDATED = '9 December 2026'

/* Values still to be decided render as highlighted [placeholders]. */
export function Ph({ children }) {
  return <mark className="ph">[{children}]</mark>
}

const PAGES = [
  ['/privacy', 'Privacy Policy'],
  ['/terms', 'Terms & Conditions'],
  ['/delete-account', 'Delete account'],
]

export function LegalHead({ title, current }) {
  return (
    <div className="legal__head">
      <div className="legal__brand">
        <Logo size={26} />
        <span>
          DSV Corp <strong>Retail</strong>
        </span>
      </div>
      <h1>{title}</h1>
      <p>
        For the <strong>DSV Corp Retail</strong> website and mobile app, provided by DSV
        Corporation Pty Ltd.
      </p>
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
  )
}
