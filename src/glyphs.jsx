/*
 * Our own duotone glyphs, drawn in the app's own style: a soft filled shape with
 * a line drawn over it. Every one is built for a 24x24 box, so they all sit at
 * the same weight beside each other.
 *
 * Nothing here comes from an icon library — the app draws its own, and so does
 * the site.
 */
export const GLYPHS = {
  shop: {
    fill: 'M4 10h16v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1Z',
    line: 'M4 10h16v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1ZM3 6.6 4 4h16l1 2.6a2 2 0 0 1-3.8.9 2 2 0 0 1-3.6 0 2 2 0 0 1-3.6 0A2 2 0 0 1 3 6.6ZM10 20v-4h4v4',
  },
  cart: {
    fill: 'M6.6 7h12.9l-1.3 6.3a1 1 0 0 1-1 .7H8.9a1 1 0 0 1-1-.7Z',
    line: 'M3 4h2l2.2 9.5a1.5 1.5 0 0 0 1.5 1.2h7.6a1.5 1.5 0 0 0 1.5-1.2L19.5 7H6',
    dots: [[9.3, 19.2], [16.8, 19.2]],
  },
  till: {
    fill: 'M3.6 9.4h16.8v9.6a1.4 1.4 0 0 1-1.4 1.4H5a1.4 1.4 0 0 1-1.4-1.4Z',
    line: 'M3.6 9.4h16.8v9.6a1.4 1.4 0 0 1-1.4 1.4H5a1.4 1.4 0 0 1-1.4-1.4ZM7 9.4V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v4.4M7 13.2h4M7 16.4h7',
  },
  box: {
    fill: 'M12 12.2 21 7.6v8.8L12 21Z',
    line: 'M12 3.2 21 7.6v8.8L12 21l-9-4.6V7.6ZM3 7.6l9 4.6 9-4.6M12 12.2V21',
  },
  truck: {
    fill: 'M2.6 8.1a1 1 0 0 1 1-1h9.1v9.3H2.6Z',
    line: 'M2.6 8.1a1 1 0 0 1 1-1h9.1v9.3H2.6ZM12.7 10.4h3.8l2.9 3.4v2.6h-6.7',
    dots: [[6.6, 18.1], [17.1, 18.1]],
  },
  receipt: {
    fill: 'M5 3.4h14V21l-2.3-1.6L14.3 21 12 19.4 9.7 21l-2.4-1.6L5 21Z',
    line: 'M5 3.4h14V21l-2.3-1.6L14.3 21 12 19.4 9.7 21l-2.4-1.6L5 21ZM8.5 8.4h7M8.5 12h7M8.5 15.6h4',
  },
  person: {
    fill: 'M12 4.9a3.3 3.3 0 1 1 0 6.6 3.3 3.3 0 0 1 0-6.6Z',
    line: 'M12 4.9a3.3 3.3 0 1 1 0 6.6 3.3 3.3 0 0 1 0-6.6ZM5.2 20a6.8 6.8 0 0 1 13.6 0',
  },
  users: {
    fill: 'M9.5 4.6a3.1 3.1 0 1 1 0 6.2 3.1 3.1 0 0 1 0-6.2Z',
    line: 'M9.5 4.6a3.1 3.1 0 1 1 0 6.2 3.1 3.1 0 0 1 0-6.2ZM2.8 19.8a6.7 6.7 0 0 1 13.4 0M16.1 5.2a3.1 3.1 0 0 1 0 6.1M17.5 13.9a6.7 6.7 0 0 1 3.7 5.9',
  },
  chart: {
    fill: 'M4 13.2h3.4V20H4zM10.3 8.6h3.4V20h-3.4zM16.6 4.2H20V20h-3.4z',
    line: 'M3 20.4h18M4 13.2h3.4V20H4zM10.3 8.6h3.4V20h-3.4zM16.6 4.2H20V20h-3.4z',
  },
  doc: {
    fill: 'M5.6 3.4h7.7L18.8 9v11.6H5.6Z',
    line: 'M5.6 3.4h7.7L18.8 9v11.6H5.6ZM13.3 3.4V9h5.5M8.7 13.2h6.6M8.7 16.6h4.4',
  },
  card: {
    fill: 'M2.6 5.4h18.8v13.2H2.6Z',
    line: 'M5.1 5.4h13.8a2.5 2.5 0 0 1 2.5 2.5v8.2a2.5 2.5 0 0 1-2.5 2.5H5.1a2.5 2.5 0 0 1-2.5-2.5V7.9a2.5 2.5 0 0 1 2.5-2.5ZM2.6 10.1h18.8M6.2 15.1h4',
  },
  tag: {
    fill: 'M11.4 3.2H20a1 1 0 0 1 1 1v8.6a1 1 0 0 1-.3.7l-7.7 7.7a1 1 0 0 1-1.4 0l-8.6-8.6a1 1 0 0 1 0-1.4l7.7-7.7a1 1 0 0 1 .7-.3Z',
    line: 'M11.4 3.2H20a1 1 0 0 1 1 1v8.6a1 1 0 0 1-.3.7l-7.7 7.7a1 1 0 0 1-1.4 0l-8.6-8.6a1 1 0 0 1 0-1.4l7.7-7.7a1 1 0 0 1 .7-.3Z',
    dots: [[16.4, 7.6]],
  },
  sun: {
    fill: 'M12 7.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Z',
    line: 'M12 7.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9ZM12 2.3v2.2M12 19.5v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.3 12h2.2M19.5 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6',
  },
  moon: {
    fill: 'M20.4 14.5A8.5 8.5 0 0 1 9.5 3.6 8.5 8.5 0 1 0 20.4 14.5Z',
    line: 'M20.4 14.5A8.5 8.5 0 0 1 9.5 3.6 8.5 8.5 0 1 0 20.4 14.5Z',
  },
  /* ---- the counter hardware the app works with ---- */
  pos: {
    fill: 'M5 3.6h14v9.4H5Z',
    line: 'M6.4 3.6h11.2A1.4 1.4 0 0 1 19 5v8H5V5a1.4 1.4 0 0 1 1.4-1.4ZM3.4 16.4h17.2a1 1 0 0 1 1 1.15l-.4 2.4a1 1 0 0 1-1 .85H3.8a1 1 0 0 1-1-.85l-.4-2.4a1 1 0 0 1 1-1.15ZM8 6.6h8M8 9.6h5',
  },
  scanner: {
    fill: 'M3.2 7.6h8.2v5H3.2Z',
    line: 'M4.4 7.6h5.8a1.2 1.2 0 0 1 1.2 1.2v2.6a1.2 1.2 0 0 1-1.2 1.2H8.6l-.9 6.6a1 1 0 0 1-1 .86h-.9a1 1 0 0 1-1-1.14l1-6.32H4.4a1.2 1.2 0 0 1-1.2-1.2V8.8a1.2 1.2 0 0 1 1.2-1.2ZM14.6 6.4v6.4M17.3 6.4v6.4M20 6.4v6.4',
  },
  printer: {
    fill: 'M3.2 9.4h17.6v6H3.2Z',
    line: 'M7 9.4V4.4h10v5M4.6 9.4h14.8a1.4 1.4 0 0 1 1.4 1.4v4.6H3.2v-4.6a1.4 1.4 0 0 1 1.4-1.4ZM7 15.4h10v5.2l-2-1.1-1.7 1.1-1.6-1.1-1.7 1.1L8.6 19.5 7 20.6Z',
  },
  drawer: {
    fill: 'M3 8.6h18v9.4H3Z',
    line: 'M4.4 8.6h15.2A1.4 1.4 0 0 1 21 10v6.6a1.4 1.4 0 0 1-1.4 1.4H4.4A1.4 1.4 0 0 1 3 16.6V10a1.4 1.4 0 0 1 1.4-1.4ZM3 12.8h18M9.6 16.2h4.8M7 8.6V6a1.4 1.4 0 0 1 1.4-1.4h7.2A1.4 1.4 0 0 1 17 6v2.6',
  },
  cardreader: {
    fill: 'M6 3.6h12v16.8H6Z',
    line: 'M7.4 3.6h9.2A1.4 1.4 0 0 1 18 5v14a1.4 1.4 0 0 1-1.4 1.4H7.4A1.4 1.4 0 0 1 6 19V5a1.4 1.4 0 0 1 1.4-1.4ZM8.6 6.6h6.8V10H8.6ZM8.8 13.2h1.6M13.6 13.2h1.6M8.8 16.4h1.6M13.6 16.4h1.6',
  },
  scale: {
    fill: 'M3.6 18.6 4.7 11a1.4 1.4 0 0 1 1.4-1.2h11.8a1.4 1.4 0 0 1 1.4 1.2l1.1 7.6Z',
    line: 'M4 18.6h16a1.4 1.4 0 0 0 1.4-1.6l-1-6.2a1.4 1.4 0 0 0-1.4-1.2H5a1.4 1.4 0 0 0-1.4 1.2l-1 6.2A1.4 1.4 0 0 0 4 18.6ZM9 5.6h6M12 5.6v4.2M9.4 13.4h5.2',
  },
  monitor: {
    fill: 'M3.4 4.6h17.2v10.2H3.4Z',
    line: 'M4.8 4.6h14.4A1.4 1.4 0 0 1 20.6 6v7.4a1.4 1.4 0 0 1-1.4 1.4H4.8a1.4 1.4 0 0 1-1.4-1.4V6a1.4 1.4 0 0 1 1.4-1.4ZM9.4 14.8l-.6 4.6M14.6 14.8l.6 4.6M7.6 19.4h8.8',
  },
  phone: {
    fill: 'M7.6 2.8h8.8v18.4H7.6Z',
    line: 'M9 2.8h6a1.4 1.4 0 0 1 1.4 1.4v15.6a1.4 1.4 0 0 1-1.4 1.4H9a1.4 1.4 0 0 1-1.4-1.4V4.2A1.4 1.4 0 0 1 9 2.8ZM10.6 5.2h2.8',
    dots: [[12, 18.4]],
  },
  barcode: {
    fill: 'M3.2 5.4h17.6v13.2H3.2Z',
    line: 'M5.4 5.4h13.2a2.2 2.2 0 0 1 2.2 2.2v8.8a2.2 2.2 0 0 1-2.2 2.2H5.4a2.2 2.2 0 0 1-2.2-2.2V7.6a2.2 2.2 0 0 1 2.2-2.2ZM7.2 9v6M10 9v6M13.4 9v6M16.6 9v6',
  },
  warehouse: {
    fill: 'M3.2 10.3 12 5.1l8.8 5.2v9.7H3.2Z',
    line: 'M3.2 10.3 12 5.1l8.8 5.2v9.7H3.2ZM8 20v-6.1h8V20',
  },
}

/*
 * The brand's own cart mark, drawn for a 32x32 box like the app's logo: the
 * handle and basket as one stroked path, the basket's tint, and the two wheels.
 */
export const CART_MARK =
  'M5.4 6.6h3.2l3.6 12.2a1.9 1.9 0 0 0 1.8 1.4h9a1.9 1.9 0 0 0 1.8-1.4l2.3-8H9.5'
export const CART_BASKET =
  'M10.2 11.6h15.3l-2 6.9a1.5 1.5 0 0 1-1.4 1.1h-8.7a1.5 1.5 0 0 1-1.4-1.1Z'
export const CART_WHEELS = [
  [15, 24.6],
  [22.6, 24.6],
]

export default function Glyph({ name, size = 24 }) {
  const g = GLYPHS[name]
  if (!g) {
    // A name with no drawing behind it would otherwise leave a blank tile that
    // looks deliberate. Fall back to something, and say so in the console.
    if (import.meta.env.DEV) console.warn('No glyph drawn for "' + name + '"')
    return <Glyph name="shop" size={size} />
  }
  return (
    <svg className="glyph" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d={g.fill} className="glyph__fill" />
      <path d={g.line} className="glyph__line" />
      {(g.dots || []).map((dot, i) => (
        <circle key={i} cx={dot[0]} cy={dot[1]} r="1.35" className="glyph__dot" />
      ))}
    </svg>
  )
}
