import { useEffect, useMemo, useRef, useState } from 'react'
import { SIGN_UP_URL } from '../config.js'
import AppLink from '../components/AppLink.jsx'
import { money, usePlans } from '../usePlans.js'
import { FAQ } from '../faq.js'
import Faq from '../components/Faq.jsx'
import PageHero from '../components/PageHero.jsx'

function useReveal(key) {
  const root = useRef(null)
  useEffect(() => {
    const blocks = root.current.querySelectorAll('.reveal:not(.revealed)')
    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('revealed')
            seen.unobserve(e.target)
          }
        }
      },
      { threshold: 0.08 },
    )
    blocks.forEach((el) => seen.observe(el))
    return () => seen.disconnect()
  }, [key])
  return root
}

const FEATURE_NAMES = {
  purchase: 'Purchases & suppliers',
  batches: 'Batches & expiry dates',
  accounts: 'Full accounting books',
  promotions: 'Offers & promotions',
}

const LIMIT_NAMES = {
  stores: ['shop', 'shops'],
  registers_per_store: ['counter per shop', 'counters per shop'],
  users: ['team member', 'team members'],
  products: ['product', 'products'],
}

/* The app's own tick, drawn the same way: round cap, heavy stroke, accent colour. */
function Tick() {
  return (
    <svg className="plan-card__tick" viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
      <path
        d="M20 6 9 17l-5-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function limitLine(key, value) {
  const names = LIMIT_NAMES[key]
  if (!names) return null
  const n = Number(value)
  if (!n || n < 0) return null
  return n.toLocaleString('en-IN') + ' ' + (n === 1 ? names[0] : names[1])
}

export default function Pricing() {
  const { loading, failed, plans, currencyCode } = usePlans()
  const root = useReveal(loading + '|' + failed + '|' + plans.length)

  const periods = useMemo(() => {
    const found = []
    for (const plan of plans) {
      for (const price of plan.prices || []) {
        if (found.indexOf(price.months) === -1) found.push(price.months)
      }
    }
    return found.sort((a, b) => a - b)
  }, [plans])

  const savingOf = useMemo(() => {
    const saving = {}
    for (const m of periods) {
      if (m === 1) continue
      let full = 0
      let paid = 0
      for (const plan of plans) {
        const monthly = (plan.prices || []).find((p) => p.months === 1)
        const longer = (plan.prices || []).find((p) => p.months === m)
        if (!monthly || !longer) continue
        full += monthly.amountMinor * m
        paid += longer.amountMinor
      }
      if (full > 0 && paid > 0 && paid < full) saving[m] = Math.round(((full - paid) / full) * 100)
    }
    return saving
  }, [periods, plans])

  const [months, setMonths] = useState(null)
  const chosen = months !== null && periods.indexOf(months) !== -1 ? months : periods[0]

  return (
    <main ref={root} className="page">
      <PageHero
        eyebrow="Pricing"
        title="Simple plans, priced for real shops"
        blurb={
          'Every new business starts free. Change plan or stop renewing whenever you like \u2014 ' +
          'nothing is locked in. These are today\u2019s prices, read straight from the app.'
        }
        kind="pricing"
      >
        <AppLink href={SIGN_UP_URL} className="button button--primary button--lg">
          Start free
        </AppLink>
      </PageHero>

      <section className="section section--tight plan-compare">
        {loading ? (
          <div className="plan-grid" aria-busy="true">
            {[0, 1, 2].map((i) => (
              <div key={i} className="plan-card plan-card--waiting" aria-hidden="true">
                <span className="bar bar--sm" />
                <span className="bar bar--lg" />
                <span className="bar" />
                <span className="bar" />
                <span className="bar bar--sm" />
              </div>
            ))}
          </div>
        ) : failed ? (
          <div className="placeholder reveal">
            <h3>The plans live inside the app</h3>
            <p>
              We couldn&rsquo;t load today&rsquo;s prices just now. Open the app and the current plans
              are on the Subscription page — and every new shop starts on a free trial.
            </p>
            <AppLink href={SIGN_UP_URL} className="button button--primary">
              Start free
            </AppLink>
          </div>
        ) : (
          <>
            {/* The band's own heading, in white on the gradient, exactly as the
                app's Subscription page carries it. */}
            <div className="plan-compare__head reveal">
              <div>
                <h2 className="plan-compare__title">Compare the plans</h2>
                <p className="plan-compare__hint">
                  Every new business starts free. Change plan or stop renewing whenever you like.
                </p>
              </div>
            </div>

            {periods.length > 1 && (
              <div className="plan-periods reveal">
                <div
                  className="segmented"
                  role="group"
                  aria-label="Billing period"
                  style={{ '--segments': periods.length }}
                >
                  {periods.map((m) => (
                    <button
                      key={m}
                      type="button"
                      className={'segmented__option' + (m === chosen ? ' is-selected' : '')}
                      aria-pressed={m === chosen}
                      onClick={() => setMonths(m)}
                    >
                      {m === 1 ? 'Monthly' : m === 12 ? 'Yearly' : m + ' months'}
                      {savingOf[m] > 0 && <span className="segmented__save">save {savingOf[m]}%</span>}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="plan-grid">
              <div className="plan-grid__stage">
              {plans.map((plan, i) => {
                const price = (plan.prices || []).find((p) => p.months === chosen)
                const best = plans.length > 1 && i === Math.floor(plans.length / 2)
                /* The same tint ramp the app uses: the higher the plan, the deeper
                   its header. One plan on its own sits at the top of the ramp. */
                const level = plans.length > 1 ? i / (plans.length - 1) : 1
                const perMonth =
                  price && chosen > 1
                    ? money(Math.round(price.amountMinor / chosen), price.currencyCode || currencyCode)
                    : null
                return (
                  <article
                    key={plan.code}
                    className={'plan-card reveal' + (best ? ' is-recommended' : '')}
                    style={{ '--level': level.toFixed(3) }}
                  >
                    {best && <span className="plan-card__tag">Most shops pick this</span>}

                    <div className="plan-card__top">
                      <h3 className="plan-card__name">{plan.name}</h3>
                      <div className="plan-card__price">
                        {price ? (
                          <>
                            <strong>{money(price.amountMinor, price.currencyCode || currencyCode)}</strong>
                            <span>
                              {chosen === 1 ? 'per month' : chosen === 12 ? 'per year' : 'per ' + chosen + ' months'}
                            </span>
                            {perMonth && <small className="plan-card__per-month">{perMonth} a month</small>}
                          </>
                        ) : (
                          <span className="plan-card__price-soon">Ask us</span>
                        )}
                      </div>
                      <AppLink
                        href={SIGN_UP_URL}
                        className={'button plan-card__button' + (best ? '' : ' plan-card__button--quiet')}
                      >
                        Start free
                      </AppLink>
                      {plan.trialDays > 0 && (
                        <small className="plan-card__trial">{plan.trialDays} days free to try</small>
                      )}
                    </div>

                    <ul className="plan-card__list">
                      {plan.description && (
                        <li className="plan-card__blurb">
                          <span>{plan.description}</span>
                        </li>
                      )}
                      {Object.keys(plan.limits || {}).map((key) => {
                        const line = limitLine(key, plan.limits[key])
                        return line ? (
                          <li key={key}>
                            <Tick />
                            <span>{line}</span>
                          </li>
                        ) : null
                      })}
                      {(plan.features || []).map((code) =>
                        FEATURE_NAMES[code] ? (
                          <li key={code}>
                            <Tick />
                            <span>{FEATURE_NAMES[code]}</span>
                          </li>
                        ) : null,
                      )}
                    </ul>
                  </article>
                )
              })}
              </div>
            </div>
            <p className="plan-page__note reveal">
              Prices in {currencyCode === 'INR' ? 'Indian rupees' : currencyCode}, shown as you will be
              charged. Taxes as applicable.
            </p>
          </>
        )}
      </section>

      <section className="section">
        <div className="section__head reveal">
          <span className="pill pill--soft">Questions</span>
          <h2>What shopkeepers ask first</h2>
        </div>
        <div className="reveal">
          <Faq items={FAQ} />
        </div>
      </section>
    </main>
  )
}
