import { useEffect, useRef } from 'react'
import { Link } from '../router.jsx'
import { SIGN_IN_URL, SIGN_UP_URL } from '../config.js'
import AppLink from '../components/AppLink.jsx'
import CardWall from '../components/CardWall.jsx'
import HeroCart from '../components/HeroCart.jsx'
import BranchGlobe from '../components/BranchGlobe.jsx'
import LookTabs from '../components/LookTabs.jsx'

function useReveal() {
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
      { threshold: 0.1 },
    )
    blocks.forEach((el) => seen.observe(el))
    return () => seen.disconnect()
  }, [])
  return root
}

/*
 * Three panels, each one claim with the screen that backs it up. Not a feature
 * list: the detail lives on the pages behind the menu.
 */

/* Which of our glyphs sits on each door. */

export default function Home() {
  const root = useReveal()

  return (
    <main ref={root}>
      {/* ---------- Hero: the promise on the left, the app itself on the right ---------- */}
      <section className="hero">
        <div className="hero__inner">
          <div className="hero__say">
            <span className="pill reveal">Built for Indian retail · GST ready</span>
            <h1 className="hero__title reveal">
              Run your whole shop from <span className="hero__accent">one app</span>.
            </h1>
            <p className="hero__sub reveal">
              From the first barcode of the morning to the balance sheet at the end of the
              year. Start free today — no card, no waiting list.
            </p>
            <div className="hero__actions reveal">
              <AppLink href={SIGN_UP_URL} className="button button--primary button--lg">
                Start free
              </AppLink>
              <Link to="/billing" className="button button--ghost button--lg">
                See what it does
              </Link>
            </div>
            <p className="hero__note reveal">
              Already have a shop here? <AppLink href={SIGN_IN_URL}>Sign in</AppLink>
            </p>
          </div>

          {/* The trolley scene. The actual screens come immediately below, in
              the wall, so the hero stays a picture rather than a demo. */}
          <div className="hero__deck reveal">
            <HeroCart />
          </div>
        </div>
      </section>

      {/* ---------- The wall: a glimpse of the whole thing, before a word of explanation ---------- */}
      <section className="wallband">
        <h2 className="wallband__line reveal">Everything a shop runs on, in one place</h2>
        <CardWall />
      </section>

      {/* ---------- Three claims, each with the screen that backs it ---------- */}
      <LookTabs />

      <section className="yourway">
        <div className="yourway__inner">
          <div className="yourway__say reveal">
            <span className="pill pill--soft">Your way</span>
            <h2>Fifteen languages. Fourteen styles. Each person picks their own.</h2>
            <p>
              Your cashier can work in Tamil on a light screen while you read the books in
              English after dark — same shop, same figures. Arabic turns the whole layout right
              to left, not just the words.
            </p>
          </div>
          {/* The screens sit in the same perspective deck the hero used: three
              of them, overlapping, turned into the page. Flat side by side they
              read as two thumbnails; stacked like this they read as one picture. */}
          <div className="yourway__deck reveal">
            <figure className="ycard ycard--back">
              <img
                src="/shots/reports-dark.webp"
                alt="Reports in the dark theme"
                width="1600"
                height="1000"
                loading="lazy"
              />
            </figure>
            <figure className="ycard ycard--main">
              <img
                src="/shots/appearance.webp"
                alt="The appearance settings: seven light styles, seven dark styles and fifteen languages"
                width="1600"
                height="1000"
                loading="lazy"
              />
            </figure>
            <figure className="ycard ycard--front">
              <img
                src="/shots/dashboard-arabic.webp"
                alt="The same dashboard in Arabic, laid out right to left in a dark theme"
                width="1600"
                height="1000"
                loading="lazy"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* ---------- Where to go next ---------- */}
      <BranchGlobe />

    </main>
  )
}
