import { CART_MARK, CART_BASKET, CART_WHEELS } from '../glyphs.jsx'

/*
 * The app's own mark: a shopping cart on a rounded square, the same one that sits
 * in the top-left corner of every screen of the app itself.
 */
export default function Logo({ size = 30 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="var(--color-accent)" />
      <path d={CART_BASKET} fill="rgba(255,255,255,0.24)" />
      <path
        d={CART_MARK}
        fill="none"
        stroke="var(--color-on-accent)"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {CART_WHEELS.map((w, i) => (
        <circle key={i} cx={w[0]} cy={w[1]} r="1.9" fill="var(--color-on-accent)" />
      ))}
    </svg>
  )
}
