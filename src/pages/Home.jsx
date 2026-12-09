import { useEffect, useRef } from 'react'
import { Link } from '../router.jsx'

/* Adds .revealed to .reveal blocks as they scroll into view. */
function useReveal() {
  const root = useRef(null)
  useEffect(() => {
    const blocks = root.current.querySelectorAll('.reveal')
    const seen = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            seen.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.12 },
    )
    blocks.forEach((el) => seen.observe(el))
    return () => seen.disconnect()
  }, [])
  return root
}

const FEATURES = [
  {
    title: 'Billing counter (POS)',
    text: 'Fast barcode billing with held bills, UPI and card payments, and printed or WhatsApp receipts — it even keeps billing when the internet drops.',
  },
  {
    title: 'Inventory & purchases',
    text: 'Live stock across shops and warehouses, purchase orders, supplier bills, batches and stock counts that match the shelf.',
  },
  {
    title: 'GST & tax, done right',
    text: 'GST-ready invoices, HSN codes and tax reports built in — with country packs for the UAE, Bahrain, Kuwait, Qatar, Malaysia and Singapore.',
  },
  {
    title: 'Accounting without an accountant',
    text: 'Every sale, purchase and expense posts itself into real double-entry books: trial balance, profit & loss and balance sheet, always up to date.',
  },
  {
    title: 'Customers & loyalty',
    text: 'Customer dues, loyalty points, gift cards and store credit, so regulars keep coming back.',
  },
  {
    title: 'Reports that answer questions',
    text: 'A live dashboard for every shop and clear reports on sales, stock, expenses and profit — on web and mobile.',
  },
]

export default function Home() {
  const root = useReveal()

  return (
    <main ref={root}>
      {/* ---------- Hero ---------- */}
      <section className="hero">
        <div className="hero__glow" aria-hidden="true" />
        <div className="hero__inner">
          <span className="pill reveal">Launching soon</span>
          <h1 className="hero__title reveal">
            Run your whole shop
            <br />
            from <span className="hero__accent">one app</span>.
          </h1>
          <p className="hero__sub reveal">
            DSV Corp Retail brings the billing counter, inventory, GST and the account
            books together — for single shops and growing chains, on web and mobile.
          </p>
          <div className="hero__actions reveal">
            <Link to="/#features" className="button button--primary button--lg">
              See what&rsquo;s coming
            </Link>
            <Link to="/#early-access" className="button button--ghost button--lg">
              Get early access
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Features preview ---------- */}
      <section id="features" className="section">
        <div className="section__head reveal">
          <span className="pill pill--soft">Features</span>
          <h2>Everything a retail business runs on</h2>
          <p>A first look — the full tour of every screen is on its way.</p>
        </div>
        <div className="feature-grid">
          {FEATURES.map((f) => (
            <article key={f.title} className="feature-card reveal">
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- Pricing: coming soon ---------- */}
      <section id="pricing" className="section">
        <div className="placeholder reveal">
          <span className="pill pill--soft">Pricing</span>
          <h2>Simple plans, priced for real shops</h2>
          <p>
            Monthly and yearly plans are being finalised. Fair pricing, no hidden
            charges, cancel any time.
          </p>
          <span className="soon-badge">Coming soon</span>
        </div>
      </section>

      {/* ---------- Early access: coming soon ---------- */}
      <section id="early-access" className="section section--last">
        <div className="placeholder placeholder--accent reveal">
          <span className="pill pill--soft">Early access</span>
          <h2>Be first behind the counter</h2>
          <p>
            We&rsquo;re opening the doors to a small group of shops first. Sign-ups open
            here shortly — check back soon.
          </p>
          <span className="soon-badge">Coming soon</span>
        </div>
      </section>
    </main>
  )
}
