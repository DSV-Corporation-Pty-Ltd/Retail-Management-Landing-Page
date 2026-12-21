import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from '../router.jsx'
import Glyph from '../glyphs.jsx'
import LookArt from '../lookart.jsx'

/*
 * "Have a proper look" — three groups of three.
 *
 * A dark strip carries the heading and the three names, each with a bar that
 * fills as its turn runs; under it, three full-height colour panels, each with
 * one drawing of a screen rising out of the bottom. The group changes on its own
 * every nine seconds, and waits only while the pointer is on the names
 * themselves, so nobody has to chase one they are about to click.
 *
 * Drawn, not captured: a real screenshot at this size is a grey smudge. The
 * drawings are in lookart.jsx.
 */
const HOLD = 9000

const GROUPS = [
  {
    key: 'counter',
    name: 'At the counter',
    glyph: 'till',
    cols: [
      {
        tone: 'blue',
        title: 'Billing',
        line: 'Scan or tap, hold a bill while someone fetches one more thing, split the payment, print or send.',
        art: 'billing',
        to: '/billing',
      },
      {
        tone: 'ink',
        title: 'Invoices',
        line: 'Every bill kept with its GST working, its returns and what is still owed on it.',
        art: 'invoices',
        to: '/billing',
      },
      {
        tone: 'teal',
        title: 'Shifts',
        line: 'Who had which counter, what the drawer should hold, and whether the cash counted up.',
        art: 'shifts',
        to: '/team',
      },
    ],
  },
  {
    key: 'back',
    name: 'Behind the counter',
    glyph: 'box',
    cols: [
      {
        tone: 'indigo',
        title: 'Live stock',
        line: 'Quantities that move as you sell, in every shop and warehouse, batch and serial included.',
        art: 'stock',
        to: '/stock',
      },
      {
        tone: 'cyan',
        title: 'Buying',
        line: 'Orders to suppliers, goods received against them, bills matched and paid.',
        art: 'buying',
        to: '/stock',
      },
      {
        tone: 'blue',
        title: 'Transfers',
        line: 'Stock sent between your own shops, with one side dispatching and the other accepting.',
        art: 'transfers',
        to: '/stock',
      },
    ],
  },
  {
    key: 'owner',
    name: 'Across the business',
    glyph: 'chart',
    cols: [
      {
        tone: 'teal',
        title: 'Your day',
        line: 'Takings, bills, average sale and what is owed — every shop at once or one at a time.',
        art: 'day',
        to: '/reports',
      },
      {
        tone: 'indigo',
        title: 'The books',
        line: 'Every sale, purchase and payment posted as double entry. Profit and loss without an evening of typing.',
        art: 'books',
        to: '/accounting',
      },
      {
        tone: 'cyan',
        title: 'Who sees what',
        line: 'Roles you write yourself: this shop only, own records only, no prices, no discounts.',
        art: 'roles',
        to: '/team',
      },
    ],
  },
]

export default function LookTabs() {
  const [at, setAt] = useState(0)
  // Paused only while the pointer is actually on the row of names, where a
  // click is about to happen. Two earlier attempts both left it dead: picking
  // a name used to stop the rotation for good, and pausing while the pointer
  // was anywhere in the section meant a cursor resting on the page — the
  // section fills the screen — held it for ever.
  const [held, setHeld] = useState(false)
  const timer = useRef(0)

  useEffect(() => {
    if (held) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    timer.current = window.setTimeout(() => {
      setAt((was) => (was + 1) % GROUPS.length)
    }, HOLD)
    return () => window.clearTimeout(timer.current)
  }, [at, held])

  // Picking a name shows that group and starts its turn over, rather than
  // ending the rotation.
  const pick = useCallback((i) => {
    window.clearTimeout(timer.current)
    setAt(i)
  }, [])

  const hold = useCallback(() => setHeld(true), [])
  const release = useCallback(() => setHeld(false), [])

  const group = GROUPS[at]

  return (
    <section className="look" aria-labelledby="look-title">
      <div className="look__top">
        <div className="look__head">
          <h2 className="section__title" id="look-title">
            Have a proper look
          </h2>
          <p className="section__sub">
            Nine corners of the app, from the counter to the books.
          </p>
        </div>
        <div
          className="look__tabs"
          role="tablist"
          aria-label="Parts of the business"
          onMouseEnter={hold}
          onMouseLeave={release}
        >
          {GROUPS.map((g, i) => (
            <button
              type="button"
              role="tab"
              key={g.key}
              className={'looktab' + (i === at ? ' is-on' : '')}
              aria-selected={i === at}
              onClick={() => pick(i)}
            >
              <Glyph name={g.glyph} size={20} />
              <span>{g.name}</span>
              <span className="looktab__bar">
                <span
                  className={'looktab__fill' + (i === at && !held ? ' is-running' : '')}
                  key={g.key + at + (held ? 'h' : 'r')}
                />
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="look__cols" key={group.key}>
        {group.cols.map((col, i) => (
          <article
            className={'lookcol lookcol--' + col.tone}
            key={col.title}
            style={{ '--in': i * 90 + 'ms' }}
          >
            <div className="lookcol__words">
              <h3>{col.title}</h3>
              <p>{col.line}</p>
              <Link to={col.to} className="lookcol__go">
                Open &rarr;
              </Link>
            </div>
            <div className="lookcol__shot">
              <LookArt name={col.art} />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
