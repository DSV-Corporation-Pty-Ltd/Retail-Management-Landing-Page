import Glyph, { GLYPHS } from '../glyphs.jsx'

/*
 * The visual that sits on the right of every page's hero.
 *
 * Not a stock illustration and not a screenshot: a scene drawn here, in the
 * app's own palette — the deep navy, the royal blue, the sky, the cyan and the
 * one amber accent off the home page's trolley. Each page gets its own scene.
 *
 * Pages without a scene of their own yet fall back to the glyph cluster at the
 * bottom of this file, so nothing is ever blank.
 */

const NAVY = '#16307d'
const ROYAL = '#2f6fe0'
const SKY = '#9cc6fa'
const PALE = '#dbe8fc'
const CYAN = '#25b6d3'
const AMBER = '#e8a92f'
const AMBER_LIGHT = '#f8cd72'
const PAPER = '#ffffff'
const GREEN_DOT = '#3fbf8a'

/* ------------------------------------------------------------------ *
 *  Shared bits
 * ------------------------------------------------------------------ */

/* The soft shapes every scene sits on, so no scene floats on bare white. */
function Backdrop() {
  return (
    <g className="hart__back">
      <path
        d="M128 44C214 2 330 14 406 68c76 54 98 170 48 248-50 78-178 112-266 88C100 380 36 318 30 232 24 146 42 86 128 44Z"
        fill="#eff4fd"
      />
      <path
        d="M96 300c-26-78 6-172 74-214-18 92-6 168 36 228-40 18-84 8-110-14Z"
        fill="#e0ebfb"
      />
      <path
        d="M402 118c44 62 44 158-4 216-20-86-56-146-108-182 34-30 78-40 112-34Z"
        fill="#e6effc"
      />
    </g>
  )
}

/* ------------------------------------------------------------------ *
 *  Billing — the card machine, the card, the money, the trolley
 * ------------------------------------------------------------------ */

function Coin({ x, y, r, delay }) {
  return (
    <g className="hart__float" style={{ animationDelay: delay }}>
      <circle cx={x} cy={y} r={r} fill={AMBER_LIGHT} />
      <circle cx={x} cy={y} r={r - 4} fill="none" stroke={AMBER} strokeWidth="2" />
      <text
        x={x}
        y={y + r * 0.36}
        fontSize={r * 1.05}
        fontWeight="700"
        fill="#a36a0d"
        textAnchor="middle"
      >
        ₹
      </text>
    </g>
  )
}

function BillingScene() {
  const keys = []
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 3; c++) {
      keys.push(
        <rect
          key={r + '-' + c}
          x={176 + c * 50}
          y={222 + r * 32}
          width="38"
          height="20"
          rx="6"
          fill={r === 3 && c === 1 ? SKY : ROYAL}
          opacity={r === 3 && c === 1 ? 1 : 0.92}
        />,
      )
    }
  }
  return (
    <svg viewBox="0 0 520 440" className="hart" role="img" aria-hidden="true">
      <defs>
        <linearGradient id="haBody" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor="#223074" />
          <stop offset="100%" stopColor="#101743" />
        </linearGradient>
        <linearGradient id="haCard" gradientUnits="userSpaceOnUse" x1="340" y1="190" x2="480" y2="300">
          <stop offset="0%" stopColor="#4a84e8" />
          <stop offset="100%" stopColor="#1c43a4" />
        </linearGradient>
      </defs>

      <Backdrop />

      {/* The receipt, coming up out of the slot. */}
      <g className="hart__creep">
        <rect x="206" y="26" width="112" height="104" rx="5" fill={PAPER} />
        <path d="M206 26h112v6H206Z" fill="#eef2fa" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect
            key={i}
            x={218}
            y={46 + i * 13}
            width={i % 3 === 2 ? 48 : 88}
            height="5"
            rx="2.5"
            fill="#dde5f3"
          />
        ))}
      </g>

      {/* The machine. */}
      <rect x="196" y="110" width="132" height="16" rx="8" fill="#0d1335" />
      <rect x="156" y="120" width="212" height="286" rx="30" fill="url(#haBody)" />
      <rect x="176" y="146" width="172" height="62" rx="14" fill={AMBER_LIGHT} />
      <text x="262" y="188" fontSize="27" fontWeight="800" fill="#8a5a0b" textAnchor="middle">
        APPROVED
      </text>
      {keys}
      <rect x="176" y="356" width="48" height="24" rx="12" fill={AMBER} />
      <rect x="236" y="356" width="48" height="24" rx="12" fill={SKY} />
      <rect x="296" y="356" width="48" height="24" rx="12" fill={ROYAL} />

      {/* The card going in. */}
      <g className="hart__float" style={{ animationDelay: '0.7s' }}>
        <g transform="rotate(-13 410 246)">
          <rect x="344" y="200" width="152" height="94" rx="13" fill="url(#haCard)" />
          <rect x="360" y="222" width="26" height="20" rx="5" fill={AMBER_LIGHT} />
          <path d="M366 222v20M360 229h26" stroke="#c98f1c" strokeWidth="1.6" />
          <rect x="360" y="258" width="62" height="7" rx="3.5" fill="#ffffff" opacity="0.8" />
          <rect x="432" y="258" width="44" height="7" rx="3.5" fill="#ffffff" opacity="0.5" />
        </g>
      </g>

      {/* The money it comes to. */}
      <Coin x={432} y={120} r={30} delay="0s" />
      <Coin x={372} y={86} r={20} delay="0.5s" />
      <Coin x={480} y={176} r={17} delay="1.1s" />

      {/* Round it goes: pay, and the goods are yours. */}
      <path
        d="M356 150c22-22 56-26 80-12"
        fill="none"
        stroke={CYAN}
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path d="M430 126l14 12-18 7Z" fill={CYAN} opacity="0.55" />
      <path
        d="M470 300c8 34-14 66-48 74"
        fill="none"
        stroke={CYAN}
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path d="M428 364l-6 18 20-4Z" fill={CYAN} opacity="0.55" />

      {/* The trolley at the end of it. Pushed clear of the machine: at its old
          size and place it rode straight over the keypad. */}
      <g className="hart__roll" transform="translate(-94 22) scale(0.9)">
        <path d="M118 318h4l12 54" fill="none" stroke={NAVY} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M134 330h82l-10 42h-62Z" fill={SKY} />
        <path d="M130 330h90l-12 46h-66Z" fill="none" stroke={NAVY} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="152" cy="392" r="8" fill={AMBER} />
        <circle cx="198" cy="392" r="8" fill={AMBER} />
        <path d="M158 330v-10a18 18 0 0 1 36 0v10" fill="none" stroke={AMBER} strokeWidth="6" strokeLinecap="round" />
        <path d="M152 314h48l-6 18h-36Z" fill={AMBER_LIGHT} />
      </g>
    </svg>
  )
}

/* ------------------------------------------------------------------ *
 *  Features — everything wired back to one place
 * ------------------------------------------------------------------ */

/* An orthogonal run with rounded corners, from a handful of points. */
function wire(points, bend) {
  const r = bend === undefined ? 18 : bend
  const near = (cx, cy, tx, ty) => {
    const dx = tx - cx
    const dy = ty - cy
    const len = Math.sqrt(dx * dx + dy * dy) || 1
    const step = Math.min(r, len / 2)
    return [cx + (dx / len) * step, cy + (dy / len) * step]
  }
  let d = 'M' + points[0][0] + ' ' + points[0][1]
  for (let i = 1; i < points.length - 1; i++) {
    const a = near(points[i][0], points[i][1], points[i - 1][0], points[i - 1][1])
    const b = near(points[i][0], points[i][1], points[i + 1][0], points[i + 1][1])
    d +=
      ' L' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) +
      ' Q' + points[i][0] + ' ' + points[i][1] + ' ' + b[0].toFixed(1) + ' ' + b[1].toFixed(1)
  }
  const last = points[points.length - 1]
  return d + ' L' + last[0] + ' ' + last[1]
}

const SPOKES = [
  { glyph: 'till', x: 76, y: 100, run: [[206, 171], [76, 171], [76, 138]] },
  { glyph: 'box', x: 446, y: 92, run: [[294, 171], [446, 171], [446, 130]] },
  { glyph: 'chart', x: 462, y: 254, run: [[312, 215], [382, 215], [382, 254], [424, 254]] },
  { glyph: 'users', x: 298, y: 384, run: [[250, 277], [250, 322], [298, 322], [298, 346]] },
  { glyph: 'doc', x: 84, y: 316, run: [[206, 259], [158, 259], [158, 316], [122, 316]] },
]

/* A glyph from our set, drawn into a scene at any size. */
function Mark({ name, x, y, size, stroke, fill }) {
  const g = GLYPHS[name] || GLYPHS.shop
  const s = size / 24
  return (
    <g transform={'translate(' + (x - size / 2) + ' ' + (y - size / 2) + ') scale(' + s + ')'}>
      <path d={g.fill} fill={fill} />
      <path
        d={g.line}
        fill="none"
        stroke={stroke}
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {(g.dots || []).map((dot, i) => (
        <circle key={i} cx={dot[0]} cy={dot[1]} r="1.35" fill={stroke} />
      ))}
    </g>
  )
}

function FeaturesScene() {
  const dots = []
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 11; c++) {
      dots.push(<circle key={r + '-' + c} cx={30 + c * 46} cy={36 + r * 46} r="1.6" fill="#cfdcf3" />)
    }
  }
  return (
    <svg viewBox="0 0 520 440" className="hart" role="img" aria-hidden="true">
      <defs>
        <radialGradient id="haGlow">
          <stop offset="0%" stopColor="#4a84e8" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#4a84e8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="haHub" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#3f7fe0" />
          <stop offset="100%" stopColor="#14307e" />
        </linearGradient>
      </defs>

      <g opacity="0.75">{dots}</g>

      {/* The board. Every run carries a pulse back to the middle. */}
      {SPOKES.map((s, i) => (
        <g key={s.glyph}>
          <path d={wire(s.run)} fill="none" stroke={PALE} strokeWidth="4" strokeLinecap="round" />
          <path
            className="hart__pulse"
            style={{ animationDelay: i * 0.46 + 's' }}
            d={wire(s.run)}
            fill="none"
            stroke={CYAN}
            strokeWidth="4"
            strokeLinecap="round"
          />
          {s.run.slice(1, -1).map((p, j) => (
            <rect key={j} x={p[0] - 4} y={p[1] - 4} width="8" height="8" rx="2" fill={SKY} />
          ))}
        </g>
      ))}

      {/* Stubs, so the board does not stop dead where the runs do. */}
      {[
        [[40, 206], [96, 206]],
        [[478, 350], [420, 350]],
        [[260, 42], [260, 92]],
        [[150, 396], [210, 396]],
      ].map((run, i) => (
        <g key={i}>
          <path d={wire(run)} fill="none" stroke={PALE} strokeWidth="4" strokeLinecap="round" />
          <circle cx={run[0][0]} cy={run[0][1]} r="6" fill="none" stroke={SKY} strokeWidth="3" />
        </g>
      ))}

      {/* The middle: everything the shop does, in one place. */}
      <circle cx="250" cy="215" r="128" fill="url(#haGlow)" />
      <circle cx="250" cy="215" r="80" fill="none" stroke={SKY} strokeWidth="2" opacity="0.8" />
      <circle className="hart__pulsering" cx="250" cy="215" r="80" fill="none" stroke={CYAN} strokeWidth="2" />
      <circle cx="250" cy="215" r="62" fill="url(#haHub)" />
      <Mark name="cart" x={250} y={215} size={62} stroke="#ffffff" fill="rgba(255,255,255,0.26)" />

      {/* What hangs off it. */}
      {SPOKES.map((s, i) => (
        <g key={s.glyph} className="hart__float" style={{ animationDelay: i * 0.4 + 's' }}>
          <circle cx={s.x} cy={s.y} r="34" fill="#ffffff" />
          <circle cx={s.x} cy={s.y} r="34" fill="none" stroke={SKY} strokeWidth="2.5" />
          <Mark name={s.glyph} x={s.x} y={s.y} size={32} stroke={ROYAL} fill={PALE} />
        </g>
      ))}
    </svg>
  )
}

/* ------------------------------------------------------------------ *
 *  Stock — the aisle, the racks, what is on them
 * ------------------------------------------------------------------ */

function StockScene() {
  const racks = []
  for (let r = 0; r < 3; r++) {
    const x = 60 + r * 142
    racks.push(
      <g key={r}>
        <rect x={x} y="150" width="122" height="176" rx="8" fill="#e3ecfb" />
        {[0, 1, 2].map((shelf) => (
          <g key={shelf}>
            <rect x={x + 8} y={166 + shelf * 54} width="106" height="38" rx="4" fill="#ffffff" />
            {[0, 1, 2, 3].map((n) => (
              <rect
                key={n}
                x={x + 14 + n * 26}
                y={172 + shelf * 54}
                width={18}
                height={26}
                rx={3}
                fill={[SKY, ROYAL, PALE, CYAN][(r + shelf + n) % 4]}
                opacity={0.9}
              />
            ))}
            <rect x={x + 8} y={204 + shelf * 54} width="106" height="5" rx="2.5" fill={NAVY} opacity="0.22" />
          </g>
        ))}
      </g>,
    )
  }
  return (
    <svg viewBox="0 0 520 440" className="hart" role="img" aria-hidden="true">
      <Backdrop />

      {/* What the aisle sells, called out above it. */}
      {[0, 1, 2].map((i) => (
        <g key={i} className="hart__float" style={{ animationDelay: i * 0.6 + 's' }}>
          <rect x={64 + i * 142} y="58" width="114" height="66" rx="12" fill="#d6e5fa" />
          <Mark
            name={['box', 'tag', 'barcode'][i]}
            x={121 + i * 142}
            y={91}
            size={38}
            stroke={NAVY}
            fill="#ffffff"
          />
        </g>
      ))}

      {racks}

      {/* The floor, and the pallet waiting on it. */}
      <ellipse cx="260" cy="344" rx="214" ry="20" fill="#dbe8fc" />
      <g className="hart__roll">
        <rect x="318" y="282" width="46" height="34" rx="4" fill={AMBER_LIGHT} />
        <rect x="332" y="282" width="18" height="34" fill={AMBER} opacity="0.55" />
        <rect x="306" y="316" width="70" height="12" rx="3" fill={NAVY} opacity="0.75" />
      </g>

      {/* And the trolley going down it. */}
      <g className="hart__roll" style={{ animationDelay: '0.8s' }}>
        <path d="M108 300h4l10 44" fill="none" stroke={NAVY} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M122 310h70l-8 34h-54Z" fill={SKY} />
        <path d="M118 310h78l-10 38h-58Z" fill="none" stroke={NAVY} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="138" cy="360" r="7" fill={AMBER} />
        <circle cx="176" cy="360" r="7" fill={AMBER} />
      </g>

      {/* A count that is running low. */}
      <g className="hart__float" style={{ animationDelay: '1.3s' }}>
        <rect x="372" y="146" width="112" height="56" rx="12" fill="#ffffff" />
        <rect x="372" y="146" width="112" height="56" rx="12" fill="none" stroke={PALE} strokeWidth="2" />
        <text x="388" y="170" fontSize="11" fill="#8f98b0" fontWeight="600">IN STOCK</text>
        <text x="388" y="191" fontSize="19" fill={NAVY} fontWeight="700">1,284</text>
        <circle cx="466" cy="182" r="8" fill={GREEN_DOT} />
      </g>
    </svg>
  )
}

/* ------------------------------------------------------------------ *
 *  Accounting — the paperwork, done
 * ------------------------------------------------------------------ */

function AccountingScene() {
  return (
    <svg viewBox="0 0 520 440" className="hart" role="img" aria-hidden="true">
      <Backdrop />

      {/* The statement. */}
      <g className="hart__float">
        <g transform="rotate(-6 250 160)">
          <rect x="166" y="52" width="168" height="216" rx="8" fill="#ffffff" />
          <rect x="186" y="76" width="74" height="12" rx="4" fill={ROYAL} />
          <rect x="186" y="98" width="128" height="5" rx="2.5" fill="#e3e8f3" />
          <rect x="186" y="110" width="96" height="5" rx="2.5" fill="#e3e8f3" />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <rect x={186} y={136 + i * 22} width={74} height={6} rx={3} fill="#e7ecf6" />
              <rect x={276} y={136 + i * 22} width={38} height={6} rx={3} fill={i === 4 ? CYAN : '#dfe6f3'} />
            </g>
          ))}
          <line x1="186" y1="242" x2="314" y2="242" stroke="#e3e8f3" strokeWidth="2" />
          <rect x="186" y="250" width="46" height="8" rx="4" fill={NAVY} />
          <rect x="266" y="248" width="48" height="10" rx="5" fill={ROYAL} />
        </g>
      </g>

      {/* The calculator that checked it. */}
      <g className="hart__float" style={{ animationDelay: '0.9s' }}>
        <g transform="rotate(10 128 282)">
          <rect x="76" y="212" width="104" height="140" rx="14" fill={ROYAL} />
          <rect x="88" y="226" width="80" height="30" rx="6" fill="#dff0ff" />
          <rect x="96" y="236" width="48" height="8" rx="4" fill={NAVY} opacity="0.5" />
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2].map((c) => (
              <rect
                key={r + '-' + c}
                x={90 + c * 28}
                y={268 + r * 20}
                width="20"
                height="13"
                rx="3.5"
                fill={r === 3 && c === 2 ? AMBER_LIGHT : '#ffffff'}
                opacity={r === 3 && c === 2 ? 1 : 0.85}
              />
            )),
          )}
        </g>
      </g>

      {/* The laptop it was all typed into — once. */}
      <g>
        <path d="M196 322h148v62H196Z" fill="#dbe8fc" />
        <path d="M206 330h128v46H206Z" fill="#ffffff" />
        <rect x="216" y="340" width="56" height="6" rx="3" fill={PALE} />
        <rect x="216" y="352" width="86" height="6" rx="3" fill="#eaf0fa" />
        <rect x="216" y="364" width="40" height="6" rx="3" fill="#eaf0fa" />
        <path d="M176 384h188l10 16H166Z" fill={NAVY} />
      </g>

      {/* What it all came to. */}
      <g className="hart__float" style={{ animationDelay: '0.4s' }}>
        <circle cx="398" cy="118" r="30" fill={AMBER_LIGHT} />
        <circle cx="398" cy="118" r="25" fill="none" stroke={AMBER} strokeWidth="2.5" />
        <text x="398" y="129" fontSize="30" fontWeight="700" fill="#a36a0d" textAnchor="middle">₹</text>
      </g>
      <g className="hart__float" style={{ animationDelay: '1.4s' }}>
        <circle cx="452" cy="186" r="20" fill={AMBER_LIGHT} />
        <circle cx="452" cy="186" r="16" fill="none" stroke={AMBER} strokeWidth="2" />
        <text x="452" y="194" fontSize="20" fontWeight="700" fill="#a36a0d" textAnchor="middle">₹</text>
      </g>

      {/* Looked over, line by line. */}
      <g className="hart__float" style={{ animationDelay: '0.6s' }}>
        <circle cx="416" cy="268" r="34" fill="none" stroke={CYAN} strokeWidth="7" />
        <circle cx="416" cy="268" r="28" fill="#ffffff" opacity="0.5" />
        <path d="M440 294l26 26" stroke={CYAN} strokeWidth="9" strokeLinecap="round" />
      </g>
    </svg>
  )
}

/* ------------------------------------------------------------------ *
 *  Reports — the figures, standing up off the page
 * ------------------------------------------------------------------ */

/* One isometric block, standing on its own base point. A rhombus on top and
   the two faces under it; the first attempt placed the tops and the plate from
   separate sums and they did not meet. */
function IsoBox({ cx, baseY, hw, h, top, left, right }) {
  const hh = hw * 0.5
  const ty = baseY - h
  const pts = (a) => a.map((q) => q[0] + ',' + q[1]).join(' ')
  return (
    <g>
      <polygon points={pts([[cx, ty - hh], [cx + hw, ty], [cx, ty + hh], [cx - hw, ty]])} fill={top} />
      <polygon points={pts([[cx - hw, ty], [cx, ty + hh], [cx, baseY + hh], [cx - hw, baseY]])} fill={left} />
      <polygon points={pts([[cx, ty + hh], [cx + hw, ty], [cx + hw, baseY], [cx, baseY + hh]])} fill={right} />
    </g>
  )
}

function ReportsScene() {
  const bars = [34, 58, 46, 82, 62]
  return (
    <svg viewBox="0 0 520 440" className="hart" role="img" aria-hidden="true">
      <Backdrop />

      {/* The board, lifted off the plate. */}
      <g className="hart__float">
        <rect x="246" y="56" width="216" height="158" rx="14" fill="#ffffff" />
        <rect x="246" y="56" width="216" height="158" rx="14" fill="none" stroke={PALE} strokeWidth="2" />
        <rect x="266" y="78" width="86" height="10" rx="5" fill={NAVY} />
        <rect x="266" y="96" width="56" height="6" rx="3" fill="#e3e9f5" />
        <rect x="266" y="118" width="92" height="58" rx="8" fill={ROYAL} />
        <rect x="280" y="134" width="48" height="9" rx="4.5" fill="#ffffff" opacity="0.9" />
        <rect x="280" y="152" width="30" height="9" rx="4.5" fill="#ffffff" opacity="0.55" />
        <rect x="372" y="118" width="70" height="26" rx="7" fill={PALE} />
        <rect x="372" y="150" width="70" height="26" rx="7" fill="#eef3fc" />
        <path
          className="hart__draw"
          d="M266 196c22-16 34 6 54-8 20-14 34 4 58-12 24-16 44 2 64-12"
          fill="none"
          stroke={CYAN}
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      </g>

      {/* The plate it all stands on. */}
      <polygon points="250,250 436,343 250,436 64,343" fill="#e4edfb" />
      <polygon points="64,343 250,436 250,450 64,357" fill="#c8dbf6" />
      <polygon points="250,436 436,343 436,357 250,450" fill="#b3cdf2" />

      {/* A week, standing on it. */}
      {bars.map((h, i) => (
        <IsoBox
          key={i}
          cx={130 + i * 46}
          baseY={322 + i * 23}
          hw={21}
          h={h}
          top={i === 3 ? '#7fb6f8' : '#cfe0f8'}
          left={i === 3 ? ROYAL : '#9cc6fa'}
          right={i === 3 ? '#1c43a4' : '#7fb0f2'}
        />
      ))}

      {/* And the one figure everybody asks for. */}
      <g className="hart__float" style={{ animationDelay: '0.8s' }}>
        <rect x="330" y="246" width="128" height="58" rx="14" fill="#ffffff" />
        <rect x="330" y="246" width="128" height="58" rx="14" fill="none" stroke={PALE} strokeWidth="2" />
        <text x="348" y="270" fontSize="11" fontWeight="600" fill="#8f98b0">THIS MONTH</text>
        <text x="348" y="292" fontSize="20" fontWeight="700" fill={NAVY}>₹52,567</text>
      </g>
    </svg>
  )
}

/* ------------------------------------------------------------------ *
 *  Pricing — one tag, and everything that goes into setting it
 * ------------------------------------------------------------------ */

function PaperNote({ x, y, rot, w, h, accent }) {
  return (
    <g transform={'rotate(' + rot + ' ' + (x + w / 2) + ' ' + (y + h / 2) + ')'}>
      <rect x={x} y={y} width={w} height={h} rx="6" fill="#ffffff" />
      <rect x={x} y={y} width={w} height={h} rx="6" fill="none" stroke="#e6ebf6" strokeWidth="1.5" />
      <rect x={x + 12} y={y + 14} width={w - 42} height="6" rx="3" fill="#e3e9f5" />
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={x + 12 + i * 16}
          y={y + h - 16 - (i % 3) * 9 - 10}
          width="10"
          height={16 + (i % 3) * 9}
          rx="2.5"
          fill={i === 2 ? accent : '#d7e2f5'}
        />
      ))}
    </g>
  )
}

function PricingScene() {
  return (
    <svg viewBox="0 0 520 440" className="hart" role="img" aria-hidden="true">
      <Backdrop />

      <PaperNote x={44} y={70} rot={-12} w={124} h={92} accent={CYAN} />
      <PaperNote x={352} y={62} rot={9} w={124} h={92} accent={ROYAL} />
      <PaperNote x={366} y={282} rot={-7} w={124} h={92} accent={AMBER} />

      {/* The calculator that got you there. */}
      <g transform="rotate(-8 108 324)">
        <rect x="56" y="258" width="104" height="132" rx="14" fill={NAVY} />
        <rect x="68" y="272" width="80" height="28" rx="6" fill="#dff0ff" />
        <rect x="76" y="282" width="44" height="8" rx="4" fill={NAVY} opacity="0.45" />
        {[0, 1, 2, 3].map((r) =>
          [0, 1, 2].map((c) => (
            <rect
              key={r + '-' + c}
              x={70 + c * 28}
              y={312 + r * 19}
              width="20"
              height="12"
              rx="3"
              fill={r === 0 && c === 2 ? AMBER_LIGHT : '#6f93dd'}
              opacity={r === 0 && c === 2 ? 1 : 0.8}
            />
          )),
        )}
      </g>

      {/* The tag itself. */}
      <g className="hart__swing">
        <path
          d="M200 150h86a16 16 0 0 1 11 5l78 78a16 16 0 0 1 0 22l-78 78a16 16 0 0 1-22 0l-78-78a16 16 0 0 1-5-11v-78a16 16 0 0 1 8-16Z"
          fill={AMBER_LIGHT}
        />
        <path
          d="M194 166a16 16 0 0 1 16-16h76a16 16 0 0 1 11 5l78 78a16 16 0 0 1 0 22l-76 76a16 16 0 0 1-22 0l-78-78a16 16 0 0 1-5-11Z"
          fill={AMBER}
        />
        <circle cx="232" cy="188" r="17" fill="#ffffff" />
        <circle cx="232" cy="188" r="8" fill={AMBER} opacity="0.5" />
        <path d="M232 171c-6-22 10-36 26-30" fill="none" stroke={NAVY} strokeWidth="6" strokeLinecap="round" />
        <text x="292" y="296" fontSize="92" fontWeight="800" fill="#ffffff" textAnchor="middle">₹</text>
      </g>
    </svg>
  )
}

/* ------------------------------------------------------------------ *
 *  The rest, until each gets a scene of its own
 * ------------------------------------------------------------------ */

const ART = {
  stock: { main: 'box', around: ['warehouse', 'truck', 'barcode', 'scale', 'tag'] },
  accounting: { main: 'receipt', around: ['chart', 'card', 'doc', 'drawer', 'till'] },
  customers: { main: 'tag', around: ['person', 'card', 'cart', 'phone', 'users'] },
  team: { main: 'users', around: ['person', 'shop', 'monitor', 'doc', 'till'] },
  reports: { main: 'chart', around: ['doc', 'monitor', 'receipt', 'box', 'card'] },
  tax: { main: 'doc', around: ['receipt', 'chart', 'printer', 'card', 'box'] },
  pricing: { main: 'card', around: ['chart', 'shop', 'users', 'cart', 'tag'] },
}

/* ------------------------------------------------------------------ *
 *  Contact — a message sent, and an answer on the way back
 * ------------------------------------------------------------------ */

function ContactScene() {
  return (
    <svg viewBox="0 0 520 440" className="hart" role="img" aria-hidden="true">
      {/* Its own copies: the other scenes keep these in their own defs, and a
          gradient only paints inside the SVG that declares it. */}
      <defs>
        <linearGradient id="hcoBody" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor="#223074" />
          <stop offset="100%" stopColor="#101743" />
        </linearGradient>
        <linearGradient id="hcoBubble" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#3f7fe0" />
          <stop offset="100%" stopColor="#14307e" />
        </linearGradient>
      </defs>

      <Backdrop />

      {/* The envelope the message goes in. Its flap is open, because the
          letter is already out of it and up in the air. */}
      <g className="hart__float" style={{ animationDelay: '0.3s' }}>
        <rect x="128" y="236" width="230" height="150" rx="16" fill="url(#hcoBody)" />
        {/* The inside of the open flap, then the two side folds meeting at one
            point. Drawn longer they crossed each other and the whole thing read
            as an X laid over a box. */}
        <path d="M134 250l96 68a22 22 0 0 0 26 0l96 -68" fill="none" stroke={SKY} strokeWidth="7" strokeLinecap="round" />
        <path d="M136 376l96 -58" fill="none" stroke={ROYAL} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M350 376l-96 -58" fill="none" stroke={ROYAL} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* The letter itself, lifting out. */}
      <g className="hart__creep">
        <g transform="rotate(-5 243 186)">
          <rect x="158" y="104" width="170" height="150" rx="10" fill={PAPER} />
          <rect x="158" y="104" width="170" height="150" rx="10" fill="none" stroke={PALE} strokeWidth="2" />
          <rect x="178" y="128" width="66" height="10" rx="5" fill={ROYAL} />
          <rect x="178" y="152" width="130" height="6" rx="3" fill="#e4eaf6" />
          <rect x="178" y="168" width="112" height="6" rx="3" fill="#e4eaf6" />
          <rect x="178" y="184" width="124" height="6" rx="3" fill="#e4eaf6" />
          <rect x="178" y="200" width="78" height="6" rx="3" fill="#e4eaf6" />
          <rect x="178" y="224" width="54" height="12" rx="6" fill={CYAN} />
        </g>
      </g>

      {/* Their question. */}
      <g className="hart__float" style={{ animationDelay: '0.9s' }}>
        <path d="M40 86h132a16 16 0 0 1 16 16v54a16 16 0 0 1-16 16H84l-24 22v-22h-20a16 16 0 0 1-16-16v-54a16 16 0 0 1 16-16Z" fill={PAPER} />
        <path d="M40 86h132a16 16 0 0 1 16 16v54a16 16 0 0 1-16 16H84l-24 22v-22h-20a16 16 0 0 1-16-16v-54a16 16 0 0 1 16-16Z" fill="none" stroke={PALE} strokeWidth="2.5" />
        <rect x="58" y="110" width="88" height="7" rx="3.5" fill="#dde5f4" />
        <rect x="58" y="126" width="68" height="7" rx="3.5" fill="#dde5f4" />
        <rect x="58" y="142" width="46" height="7" rx="3.5" fill="#dde5f4" />
      </g>

      {/* Our answer: filled, because it is the one that matters. */}
      <g className="hart__float" style={{ animationDelay: '1.5s' }}>
        <path d="M348 44h126a16 16 0 0 1 16 16v50a16 16 0 0 1-16 16h-16v20l-22-20h-88a16 16 0 0 1-16-16V60a16 16 0 0 1 16-16Z" fill="url(#hcoBubble)" />
        <rect x="368" y="66" width="86" height="7" rx="3.5" fill="#ffffff" opacity="0.92" />
        <rect x="368" y="82" width="62" height="7" rx="3.5" fill="#ffffff" opacity="0.6" />
      </g>

      {/* On its way: a paper plane, and the short dotted hop it has just made
          from the letter. It used to arc right across the envelope, and it used
          the hart__draw class, whose own dash pattern overrode the dotted one. */}
      <path
        d="M344 296c30 6 54 -4 70 -26"
        fill="none"
        stroke={CYAN}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeDasharray="2 11"
        opacity="0.8"
      />
      <g className="hart__float" style={{ animationDelay: '0.6s' }}>
        <path d="M398 252l76-32-30 76-14-30Z" fill={CYAN} />
        <path d="M430 266l44-46" fill="none" stroke="#0d7a90" strokeWidth="3.5" strokeLinecap="round" />
      </g>

      {/* And the other way to reach us. */}
      <g className="hart__float" style={{ animationDelay: '1.2s' }}>
        <circle cx="94" cy="316" r="42" fill={PAPER} />
        <circle cx="94" cy="316" r="42" fill="none" stroke={PALE} strokeWidth="2.5" />
        <path
          d="M78 296c-4 6-2 16 8 27s21 14 27 10l-6-11c-4 2-9 0-15-6s-8-11-6-15Z"
          fill={ROYAL}
        />
        <circle cx="94" cy="316" r="52" fill="none" stroke={SKY} strokeWidth="2" opacity="0.5" className="hart__pulsering" />
      </g>

      {/* A couple of ticks, the way a message shows it arrived. */}
      <g className="hart__float" style={{ animationDelay: '1.8s' }}>
        <circle cx="414" cy="346" r="26" fill={AMBER_LIGHT} />
        <path d="M402 346l8 9 16-19" fill="none" stroke="#a36a0d" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  )
}

const SCENES = {
  billing: BillingScene,
  features: FeaturesScene,
  stock: StockScene,
  accounting: AccountingScene,
  reports: ReportsScene,
  pricing: PricingScene,
  contact: ContactScene,
}

export default function HeroArt({ kind }) {
  const Scene = SCENES[kind]
  if (Scene) {
    return (
      <div className={'art art--scene art--' + kind}>
        <Scene />
      </div>
    )
  }
  const art = ART[kind] || ART.reports
  const name = ART[kind] ? kind : 'reports'
  return (
    <div className={'art art--' + name} aria-hidden="true">
      <span className="art__glow" />
      <span className="art__ring art__ring--a" />
      <span className="art__ring art__ring--b" />
      <div className="art__stage">
        <div className="art__main">
          <Glyph name={art.main} size={52} />
        </div>
        {art.around.map((g, i) => (
          <div className={'art__sat art__sat--' + (i + 1)} key={g + i}>
            <Glyph name={g} size={25} />
          </div>
        ))}
      </div>
    </div>
  )
}
