import { useEffect, useRef } from 'react'
import { Link } from '../router.jsx'
import { SIGN_UP_URL } from '../config.js'
import AppLink from '../components/AppLink.jsx'
import { featureBySlug } from '../features.js'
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

/* One part of the business, on its own page. */
export default function Feature({ slug }) {
  const page = featureBySlug(slug)
  const root = useReveal(slug)
  const next = page && featureBySlug(page.next)

  if (!page) return null

  return (
    <main ref={root} className="page">
      <PageHero eyebrow={page.eyebrow} title={page.title} blurb={page.blurb} kind={page.slug}>
        <AppLink href={SIGN_UP_URL} className="button button--primary button--lg">
          Start free
        </AppLink>
        <Link to="/features" className="button button--ghost button--lg">
          All features
        </Link>
      </PageHero>

      <section className={'page__points pts--' + page.slug}>
        <ul className="points">
          {page.points.map((p, i) => (
            <li key={p.title} className="points__item reveal">
              <span className="points__no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <div className="points__body">
                <h2>{p.title}</h2>
                <p>{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="page__foot">
        <div className="page__footinner reveal">
          <div>
            <h2>Try it on your own shop</h2>
            <p>Free to start, no card, and your books begin the day you do.</p>
          </div>
          <div className="page__footactions">
            <AppLink href={SIGN_UP_URL} className="button button--primary button--lg">
              Start free
            </AppLink>
            {next && (
              <Link to={'/' + next.slug} className="button button--ghost button--lg">
                Next: {next.menu} →
              </Link>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
