import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { SIGN_UP_URL } from '../config.js'
import AppLink from '../components/AppLink.jsx'
import { CATEGORIES, UPCOMING, countFeatures } from '../allFeatures.js'
import Glyph from '../glyphs.jsx'
import PageHero from '../components/PageHero.jsx'

gsap.registerPlugin(ScrollTrigger)

/*
 * Everything the app does, on one page.
 *
 * Clicking a card opens it where it stands: it takes the full width of its row
 * and grows, slowly, to show what the feature is for. No hover tricks and no
 * modal — the same single action works with a mouse, a finger and a keyboard.
 */
export default function Features() {
  const root = useRef(null)
  const [openKey, setOpenKey] = useState(null)

  /* ---- the scroll animation ---- */
  useEffect(() => {
    // The hero is above the fold, so it simply arrives. This happens before the
    // reduced-motion check below: without it the hero would never appear at all
    // for anyone who has asked for less movement.
    for (const el of root.current.querySelectorAll('.phero .reveal')) {
      el.classList.add('revealed')
    }

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (still) return undefined // the cards are already visible; leave them alone

    const ctx = gsap.context(() => {
      /* Where a card starts: off the side of the screen it is nearest to, so
         the grid gathers itself inward as you reach it. A card near the middle
         has almost no sideways distance to cover and simply rises. Measured
         before anything is moved — a transform does not disturb a neighbour's
         layout, so each rect is still the card's resting place. */
      const away = (el) => {
        const r = el.getBoundingClientRect()
        const half = window.innerWidth / 2
        return (r.left + r.width / 2 - half) / half
      }

      gsap.set('.ffcard', {
        opacity: 0,
        x: (i, el) => away(el) * window.innerWidth * 0.6,
        y: 46,
        rotate: (i, el) => away(el) * 5,
        scale: 0.92,
        transformOrigin: '50% 50%',
      })
      gsap.set('.ffcat__head', { opacity: 0, x: -40 })

      // Batched, so a row of cards arrives together with a slight stagger
      // rather than each one firing its own animation.
      ScrollTrigger.batch('.ffcard', {
        start: 'top 88%',
        onEnter: (els) =>
          gsap.to(els, {
            opacity: 1,
            x: 0,
            y: 0,
            rotate: 0,
            scale: 1,
            duration: 0.85,
            stagger: 0.07,
            ease: 'power3.out',
            overwrite: true,
            clearProps: 'transform',
          }),
      })

      for (const head of gsap.utils.toArray('.ffcat__head')) {
        gsap.to(head, {
          opacity: 1,
          x: 0,
          duration: 0.55,
          ease: 'power2.out',
          scrollTrigger: { trigger: head, start: 'top 92%' },
        })
      }
    }, root)

    return () => ctx.revert()
  }, [])

  /* An opened card changes the height of everything below it, so the scroll
     positions GSAP measured are stale until we tell it to look again. */
  useEffect(() => {
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 520)
    return () => window.clearTimeout(t)
  }, [openKey])

  const toggle = useCallback((key) => {
    setOpenKey((was) => (was === key ? null : key))
  }, [])

  const onKey = useCallback((e) => {
    if (e.key === 'Escape') setOpenKey(null)
  }, [])

  const total = countFeatures()

  return (
    <main ref={root} className="page">
      <PageHero
        eyebrow="Everything it does"
        title={'All ' + total + ' features, in one place'}
        blurb={
          'The counter, the stockroom, the customers, the books, the tax and the people — ' +
          'grouped the way a shopkeeper would group them. Open any one to see what it is for.'
        }
        kind="features"
      >
        <AppLink href={SIGN_UP_URL} className="button button--primary button--lg">
          Start free
        </AppLink>
        <a href="#upcoming" className="button button--ghost button--lg">
          What&rsquo;s coming
        </a>
      </PageHero>

      {CATEGORIES.map((cat, ci) => (
        <section className={'ffcat ffcat--t' + (ci % 5)} id={cat.key} key={cat.key}>
          <div className="ffcat__head">
            <h2>{cat.name}</h2>
            <p>{cat.blurb}</p>
          </div>
          <ul className="ffgrid">
            {cat.items.map((item, i) => {
              const open = openKey === item.key
              return (
                <li key={item.key} className={open ? 'is-open' : undefined}>
                  <button
                    type="button"
                    className={'ffcard' + (open ? ' is-open' : '')}
                    aria-expanded={open}
                    onClick={() => toggle(item.key)}
                    onKeyDown={onKey}
                  >
                    {/* The group's own number, set large and pale behind the
                        words: it tells you where you are in a long page without
                        another line of text to read. */}
                    <span className="ffcard__num" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="ffcard__mark">
                      <Glyph name={item.glyph} size={24} />
                    </span>
                    <span className="ffcard__name">{item.name}</span>
                    <span className="ffcard__short">{item.short}</span>
                    <span className="ffcard__more">
                      {open ? 'Close' : 'Read more'}
                      <span className="ffcard__arrow" aria-hidden="true">&rarr;</span>
                    </span>

                    {/* Always in the markup, so the height can animate and so a
                        reader using a screen reader is not told about a panel
                        that does not exist yet. */}
                    <span className="ffcard__detail">
                      <span className="ffcard__detailinner">
                        <span className="ffcard__pane">
                          <span>
                            <h4>The problem</h4>
                            <p>{item.problem}</p>
                          </span>
                          <span>
                            <h4>What it does</h4>
                            <ul>
                              {item.does.map((d) => (
                                <li key={d}>{d}</li>
                              ))}
                            </ul>
                          </span>
                          <span>
                            <h4>What you get</h4>
                            <p>{item.helps}</p>
                          </span>
                        </span>
                      </span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </section>
      ))}

      <section className="ffcat" id="upcoming">
        <div className="ffcat__head">
          <h2>Still to come</h2>
          <p>Named here because it is honest to, not because it is ready.</p>
        </div>
        <ul className="ffgrid ffgrid--soon">
          {UPCOMING.map((item) => (
            <li key={item.key}>
              <div className="ffcard ffcard--soon">
                <span className="ffcard__mark">
                  <Glyph name={item.glyph} size={24} />
                </span>
                <span className="ffcard__name">{item.name}</span>
                <span className="ffcard__short">{item.short}</span>
                <span className="ffcard__soon">Coming soon</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="page__foot">
        <div className="page__footinner">
          <div>
            <h2>Try the lot on your own shop</h2>
            <p>Free to start, no card, and your books begin the day you do.</p>
          </div>
          <div className="page__footactions">
            <AppLink href={SIGN_UP_URL} className="button button--primary button--lg">
              Start free
            </AppLink>
          </div>
        </div>
      </section>

    </main>
  )
}
