
import { useLayoutEffect, useRef, useId } from 'react'
import { Link } from '../router.jsx'
import { SIGN_UP_URL } from '../config.js'
import AppLink from './AppLink.jsx'
import { GLYPHS } from '../glyphs.jsx'

/* ========================================
   GLOBE DIMENSIONS
   ======================================== */

const W = 1200
const H = 175

const CX = 600
const CY = 865
const R = 850

const DEG = Math.PI / 180

const TILT = 8 * DEG
const SPIN = 0.085

const SIN_T = Math.sin(TILT)
const COS_T = Math.cos(TILT)

const TILE = 43
const MARK = 0.95

const PAD = (TILE - 24 * MARK) / 2

const HUB = {
  x: CX,
  y: 83,
}

const clamp = (value, min, max) =>
  Math.min(Math.max(value, min), max)


/* ========================================
   SPHERICAL PROJECTION
   ======================================== */

function project(latDeg, lon) {
  const lat = latDeg * DEG

  const x = Math.cos(lat) * Math.sin(lon)

  const y = Math.sin(lat)

  const z = Math.cos(lat) * Math.cos(lon)

  return {
    x: CX + R * x,

    y: CY - R * (y * COS_T - z * SIN_T),

    depth: y * SIN_T + z * COS_T,
  }
}


/* ========================================
   SPHERICAL WIREFRAME
   ======================================== */

function trace(points, front) {
  let path = ''
  let active = false

  for (const p of points) {
    const visible = front
      ? p.depth >= 0
      : p.depth < 0

    if (!visible) {
      active = false
      continue
    }

    path +=
      `${active ? 'L' : 'M'}` +
      `${p.x.toFixed(1)},${p.y.toFixed(1)} `

    active = true
  }

  return path
}


/* ========================================
   LATITUDE LINES
   ======================================== */

function createLatitudes() {
  const front = []
  const back = []

  for (let lat = -75; lat <= 75; lat += 15) {
    const points = []

    for (let i = 0; i <= 120; i++) {
      points.push(
        project(lat, (i / 120) * Math.PI * 2)
      )
    }

    front.push(trace(points, true))

    back.push(trace(points, false))
  }

  return {
    front: front.join(' '),
    back: back.join(' '),
  }
}

const LATITUDES = createLatitudes()


/* ========================================
   ROTATING LONGITUDE LINES
   ======================================== */

function createMeridians(spin) {
  const front = []
  const back = []

  for (let i = 0; i < 12; i++) {
    const lon =
      spin + (i / 12) * Math.PI * 2

    const points = []

    for (let lat = -90; lat <= 90; lat += 3) {
      points.push(project(lat, lon))
    }

    front.push(trace(points, true))

    back.push(trace(points, false))
  }

  return {
    front: front.join(' '),
    back: back.join(' '),
  }
}


/* ========================================
   DSV CORP RETAIL ECOSYSTEM
   ======================================== */

const BANDS = [
  {
    lat: 82,
    type: 'software',
    offset: 0,

    items: [
      ['chart', 'Business reports'],
      ['doc', 'GST invoices'],
      ['shop', 'Store management'],
      ['users', 'Staff management'],
    ],
  },

  {
    lat: 74,
    type: 'hardware',
    offset: 0.38,

    items: [
      ['pos', 'POS terminal'],
      ['printer', 'Receipt printer'],
      ['scanner', 'Barcode scanner'],
      ['drawer', 'Cash drawer'],
      ['cardreader', 'Card reader'],
      ['scale', 'Weighing scale'],
      ['phone', 'Mobile devices'],
    ],
  },

  {
    lat: 66,
    type: 'software',
    offset: 0.84,

    items: [
      ['cart', 'Billing'],
      ['barcode', 'Barcode management'],
      ['receipt', 'Invoices'],
      ['tag', 'Promotions'],
      ['box', 'Inventory'],
      ['truck', 'Deliveries'],
      ['warehouse', 'Warehouses'],
      ['person', 'Customers'],
      ['chart', 'Accounting'],
    ],
  },

  {
    lat: 58,
    type: 'hardware',
    offset: 1.5,

    items: [
      ['monitor', 'Desktop computers'],
      ['printer', 'Label printers'],
      ['scanner', 'Barcode scanners'],
      ['drawer', 'Cash drawers'],
      ['phone', 'Smartphones'],
      ['scale', 'Weighing scales'],
      ['cardreader', 'Card readers'],
      ['pos', 'POS systems'],
      ['till', 'Counter terminals'],
    ],
  },
]

const NODES = []

BANDS.forEach((band) => {
  band.items.forEach(([glyph, label], index) => {
    NODES.push({
      lat: band.lat,

      lon:
        band.offset +
        (index / band.items.length) *
          Math.PI * 2,

      glyph,

      label,

      type: band.type,

      solid: NODES.length % 5 === 0,
    })
  })
})


/* ========================================
   BRANCH GLOBE COMPONENT
   ======================================== */

export default function BranchGlobe() {
  const nodes = useRef([])

  const connections = useRef([])

  const frontGrid = useRef(null)

  const backGrid = useRef(null)

  const visualRef = useRef(null)

  const uid = useId().replace(
    /[^a-zA-Z0-9_-]/g,
    ''
  )

  const sphereId = `sphere-${uid}`

  const glowId = `glow-${uid}`

  const mistId = `mist-${uid}`

  const textGradientId = `name-gradient-${uid}`


  useLayoutEffect(() => {
    const motion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    let spun = 0

    let frame = 0

    let last = performance.now()

    let inView = true


    /* Update the rotating globe */

    const paint = () => {
      const grid = createMeridians(spun)

      frontGrid.current?.setAttribute(
        'd',
        grid.front
      )

      backGrid.current?.setAttribute(
        'd',
        grid.back
      )


      /* Update all hardware and software icons */

      NODES.forEach((node, i) => {
        const g = nodes.current[i]

        const connection = connections.current[i]

        if (!g || !connection) return

        const at = project(
          node.lat,
          node.lon + spun
        )

        const front = clamp(
          at.depth / 0.3,
          0,
          1
        )

        const depth = clamp(
          at.depth,
          0,
          1
        )

        const scale = 0.72 + depth * 0.28


        /* Keep the brand text visible */

        const hubClearance = clamp(
          Math.max(
            (Math.abs(at.x - HUB.x) - 158) / 38,

            (Math.abs(at.y - HUB.y) - 23) / 24
          ),
          0,
          1
        )

        const opacity = front * hubClearance


        /* Hide icons outside the visible area */

        if (
          opacity <= 0.005 ||
          at.y > H + TILE
        ) {
          g.setAttribute('opacity', '0')

          connection.setAttribute(
            'opacity',
            '0'
          )

          return
        }


        /* Position icons on the sphere */

        g.setAttribute(
          'transform',
          `
            translate(${at.x} ${at.y})
            scale(${scale})
            translate(
              ${-TILE / 2}
              ${-TILE / 2}
            )
          `
        )

        g.setAttribute(
          'opacity',
          String(opacity)
        )


        /* Curved connections to the brand */

        const bendX =
          HUB.x + (at.x - HUB.x) * 0.45

        const bendY =
          HUB.y + (at.y - HUB.y) * 0.15

        connection.setAttribute(
          'd',
          `
            M ${HUB.x} ${HUB.y}
            Q ${bendX} ${bendY}
              ${at.x} ${at.y}
          `
        )

        connection.setAttribute(
          'opacity',
          String(opacity * 0.25)
        )
      })
    }


    /* Animation loop */

    const animate = (now) => {
      const delta = Math.min(
        (now - last) / 1000,
        0.05
      )

      last = now

      if (inView && !motion.matches) {
        spun += delta * SPIN

        paint()
      }

      frame = requestAnimationFrame(animate)
    }


    /* Handle reduced-motion preferences */

    const updateMotion = () => {
      cancelAnimationFrame(frame)

      last = performance.now()

      paint()

      if (!motion.matches) {
        frame = requestAnimationFrame(animate)
      }
    }


    /* Skip visual updates while outside viewport */

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting
      }
    )

    if (visualRef.current) {
      observer.observe(visualRef.current)
    }

    updateMotion()

    motion.addEventListener(
      'change',
      updateMotion
    )


    /* Cleanup */

    return () => {
      cancelAnimationFrame(frame)

      observer.disconnect()

      motion.removeEventListener(
        'change',
        updateMotion
      )
    }
  }, [])


  return (
    <section className="globe">

      {/* Section content */}

      <div className="globe__words reveal">

        <div className="globe__say">

          <h2>
            One platform. Everything your
            business needs.
          </h2>

          <p className="globe__blurb">
            From billing, inventory and accounting
            to compatible printers, barcode scanners,
            cash drawers and other POS hardware.
            Manage your entire retail operation
            through one connected platform.
          </p>

        </div>

        <div className="globe__actions">

          <AppLink
            href={SIGN_UP_URL}
            className="button button--primary button--lg"
          >
            Start free
          </AppLink>

          <Link
            to="/team"
            className="button button--ghost button--lg"
          >
            Team & branch access
          </Link>

        </div>

      </div>


      {/* Hardware and software indicators */}

      <div className="globe__legend">

        <span>
          <i className="legend-dot legend-dot--hardware" />

          Compatible hardware
        </span>

        <span>
          <i className="legend-dot legend-dot--software" />

          Software features
        </span>

      </div>


      {/* Wide shallow globe */}

      <div
        className="globe__stage"
        ref={visualRef}
      >

        <svg
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="xMidYMax meet"
          aria-hidden="true"
        >

          <defs>

            {/* Glass sphere gradient */}

            <radialGradient
              id={sphereId}
              cx="48%"
              cy="8%"
              r="90%"
            >

              <stop
                offset="0%"
                className="globe__sphere-top"
              />

              <stop
                offset="58%"
                className="globe__sphere-middle"
              />

              <stop
                offset="100%"
                className="globe__sphere-bottom"
              />

            </radialGradient>


            {/* Ambient glow */}

            <radialGradient id={glowId}>

              <stop
                offset="0%"
                className="globe__glow-centre"
              />

              <stop
                offset="100%"
                className="globe__glow-edge"
              />

            </radialGradient>


            {/* Gradient brand text */}

            <linearGradient
              id={textGradientId}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="85%"
            >

              <stop
                offset="0%"
                className="gname__gradient-start"
              />

              <stop
                offset="48%"
                className="gname__gradient-middle"
              />

              <stop
                offset="100%"
                className="gname__gradient-end"
              />

            </linearGradient>


            {/* Transparent smoky gradient */}

            <radialGradient id={mistId}>

              <stop
                offset="0%"
                className="gname__mist-centre"
              />

              <stop
                offset="45%"
                className="gname__mist-middle"
              />

              <stop
                offset="100%"
                className="gname__mist-edge"
              />

            </radialGradient>

          </defs>


          {/* Large atmospheric glow */}

          <circle
            cx={CX}
            cy={CY - 65}
            r={R + 70}
            fill={`url(#${glowId})`}
          />


          {/* Globe surface */}

          <circle
            cx={CX}
            cy={CY}
            r={R}
            fill={`url(#${sphereId})`}
          />


          {/* Smoky atmospheric layers */}

          <g className="globe__atmosphere">

            <ellipse
              cx="390"
              cy="160"
              rx="300"
              ry="80"
              fill={`url(#${mistId})`}
            />

            <ellipse
              cx="805"
              cy="165"
              rx="320"
              ry="70"
              fill={`url(#${mistId})`}
            />

          </g>


          {/* Rear spherical grid */}

          <g className="globe__grid globe__grid--back">

            <path d={LATITUDES.back} />

            <path ref={backGrid} />

          </g>


          {/* Front spherical grid */}

          <g className="globe__grid globe__grid--front">

            <path d={LATITUDES.front} />

            <path ref={frontGrid} />

          </g>


          {/* Globe outline */}

          <circle
            cx={CX}
            cy={CY}
            r={R}
            className="globe__outline"
          />


          {/* Hardware and software connections */}

          <g className="globe__connections">

            {NODES.map((node, i) => (
              <path
                key={i}
                ref={(el) => {
                  connections.current[i] = el
                }}
                className={
                  `connection connection--${node.type}`
                }
                opacity="0"
              />
            ))}

          </g>


          {/* Hardware and software icons */}

          {NODES.map((node, i) => {
            const glyph =
              GLYPHS[node.glyph] ||
              GLYPHS.shop ||
              {}

            return (
              <g
                key={i}
                ref={(el) => {
                  nodes.current[i] = el
                }}
                opacity="0"
                className={
                  `gnode gnode--${node.type}` +
                  (
                    node.solid
                      ? ' gnode--solid'
                      : ''
                  )
                }
              >

                <title>{node.label}</title>

                <rect
                  width={TILE}
                  height={TILE}
                  rx="12"
                  className="gnode__tile"
                />

                <g
                  transform={
                    `translate(${PAD} ${PAD}) ` +
                    `scale(${MARK})`
                  }
                >

                  <path
                    d={glyph.fill}
                    className="gnode__basket"
                  />

                  <path
                    d={glyph.line}
                    className="gnode__cart"
                  />

                  {(glyph.dots || []).map(
                    (dot, k) => (
                      <circle
                        key={k}
                        cx={dot[0]}
                        cy={dot[1]}
                        r="1.35"
                        className="gnode__wheel"
                      />
                    )
                  )}

                </g>

              </g>
            )
          })}


          {/* Central brand text */}

          <g
            className="gname"
            transform={
              `translate(${HUB.x} ${HUB.y})`
            }
          >

            {/* Soft mist behind the text */}

            <ellipse
              cx="0"
              cy="0"
              rx="240"
              ry="48"
              fill={`url(#${mistId})`}
              className="gname__mist"
            />


            {/* No card, background or icon */}

            <text
              x="0"
              y="0"
              textAnchor="middle"
              dominantBaseline="middle"
              style={{
                fill: `url(#${textGradientId})`,
              }}
              className="gname__text"
            >
              DSV Corp Retail
            </text>

          </g>

        </svg>

      </div>

    </section>
  )
}
