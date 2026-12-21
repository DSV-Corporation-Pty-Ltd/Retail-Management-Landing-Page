
import { useLayoutEffect, useRef } from 'react'
import { WALL_ROWS } from '../cards.js'

const clamp = (value, min, max) =>
  Math.min(Math.max(value, min), max)

const mod = (value, divisor) =>
  ((value % divisor) + divisor) % divisor

export default function CardWall() {
  const wallRef = useRef(null)
  const stageRef = useRef(null)
  const cardRefs = useRef([])

  useLayoutEffect(() => {
    const wall = wallRef.current
    const stage = stageRef.current

    if (!wall || !stage) return

    const motion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    const offsets = WALL_ROWS.map(() => 0)

    let animationFrame = 0
    let lastTime = performance.now()
    let layout = null

    /*
     * Position every card on a shared 3D cylindrical
     * surface rather than rotating a flat track.
     */
    const paint = () => {
      if (!layout) return

      const {
        width,
        cardWidth,
        step,
        rowStep,
        radius,
        perspective,
      } = layout

      for (let r = 0; r < WALL_ROWS.length; r++) {
        const cards = cardRefs.current[r] || []

        const loop = cards.length * step

        if (!loop) continue

        // Top, middle and bottom rows.
        const y =
          (r - (WALL_ROWS.length - 1) / 2) * rowStep

        for (let c = 0; c < cards.length; c++) {
          const card = cards[c]

          if (!card) continue

          // Endless horizontal movement.
          const distance =
            mod(
              c * step - offsets[r] + loop / 2,
              loop
            ) -
            loop / 2

          // Position on the virtual cylinder.
          const angle = distance / radius

          const x = radius * Math.sin(angle)

          // Outer cards move closer to the viewer.
          const z = radius * (1 - Math.cos(angle))

          // Hide cards outside the usable curve.
          if (
            Math.abs(angle) > 0.9 ||
            z >= perspective * 0.65
          ) {
            card.style.visibility = 'hidden'
            continue
          }

          const scale =
            perspective / (perspective - z)

          const projectedX = x * scale

          // Hide cards outside the visible area.
          if (
            Math.abs(projectedX) >
            width / 2 + cardWidth * 1.3
          ) {
            card.style.visibility = 'hidden'
            continue
          }

          card.style.visibility = 'visible'

          // Actual cylindrical 3D transformation.
          card.style.transform = `
            translate3d(
              ${x}px,
              ${y}px,
              ${z}px
            )
            rotateY(${-angle}rad)
          `
        }
      }
    }

    /*
     * Calculate responsive card dimensions,
     * spacing and perspective.
     */
    const measure = () => {
      const width = wall.clientWidth

      if (!width || layout?.width === width) return

      const previousStep = layout?.step

      // Card dimensions.
      const cardWidth = clamp(
        width * 0.134,
        180,
        300
      )

      const cardHeight = cardWidth * 0.68

      // Spacing between cards.
      const horizontalGap = cardWidth * 0.07
      const verticalGap = cardWidth * 0.04

      const step = cardWidth + horizontalGap
      const rowStep = cardHeight + verticalGap

      // Curve and camera perspective.
      const radius = Math.max(
        width * 1.05,
        700
      )

      const perspective = Math.max(
        width * 0.45,
        520
      )

      const totalHeight =
        WALL_ROWS.length * cardHeight +
        (WALL_ROWS.length - 1) * verticalGap

      // Additional space for perspective expansion.
      const stageHeight = totalHeight * 1.31 + 24

      layout = {
        width,
        cardWidth,
        cardHeight,
        step,
        rowStep,
        radius,
        perspective,
      }

      // Stagger the cards between rows.
      const stagger = [0, 0.48, 0.16]

      offsets.forEach((offset, r) => {
        offsets[r] = previousStep
          ? (offset / previousStep) * step
          : (stagger[r] || 0) * step
      })

      stage.style.setProperty(
        '--card-width',
        `${cardWidth}px`
      )

      stage.style.setProperty(
        '--card-height',
        `${cardHeight}px`
      )

      stage.style.setProperty(
        '--wall-perspective',
        `${perspective}px`
      )

      stage.style.height = `${stageHeight}px`

      paint()
    }

    /*
     * Continuous right-to-left animation.
     */
    const animate = (now) => {
      const delta = Math.min(
        (now - lastTime) / 1000,
        0.05
      )

      lastTime = now

      if (layout) {
        WALL_ROWS.forEach((row, r) => {
          const count =
            cardRefs.current[r]?.length || 0

          if (!count) return

          const loop = count * layout.step

          offsets[r] =
            (offsets[r] + row.speed * delta) % loop
        })

        paint()
      }

      animationFrame =
        requestAnimationFrame(animate)
    }

    const updateMotion = () => {
      cancelAnimationFrame(animationFrame)

      lastTime = performance.now()

      if (!motion.matches) {
        animationFrame =
          requestAnimationFrame(animate)
      } else {
        paint()
      }
    }

    // Recalculate on container resize.
    const observer = new ResizeObserver(measure)

    observer.observe(wall)

    measure()

    updateMotion()

    motion.addEventListener(
      'change',
      updateMotion
    )

    // Clean up when the component unmounts.
    return () => {
      cancelAnimationFrame(animationFrame)

      observer.disconnect()

      motion.removeEventListener(
        'change',
        updateMotion
      )
    }
  }, [])

  return (
    <div
      className="wall"
      ref={wallRef}
      aria-hidden="true"
    >
      <div
        className="wall__stage"
        ref={stageRef}
      >
        {WALL_ROWS.map((row, r) => {
          const repeatedCards = [
            ...row.cards,
            ...row.cards,
            ...row.cards,
          ]

          return (
            <div
              className="wall__row"
              key={r}
            >
              {repeatedCards.map((card, i) => (
                <figure
                  className={
                    `wall__card wall__card--${card.tone}`
                  }
                  key={`${card.shot}-${i}`}
                  ref={(el) => {
                    if (!cardRefs.current[r]) {
                      cardRefs.current[r] = []
                    }

                    cardRefs.current[r][i] = el
                  }}
                >
                  <figcaption>
                    {card.title}
                  </figcaption>

                  <div className="wall__shot">
                    <img
                      src={`/shots/${card.shot}`}
                      alt={card.alt}
                      width="1600"
                      height="1000"
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                    />
                  </div>
                </figure>
              ))}
            </div>
          )
        })}
      </div>
    </div>
  )
}
