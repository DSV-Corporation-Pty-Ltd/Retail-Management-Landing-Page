/*
 * The hero's picture: a trolley with the day's goods tumbling into it.
 *
 * Drawn here rather than bought in — the one we were handed was a watermarked
 * stock comp, and the house rule is our own artwork anyway. Same composition:
 * an outlined cart in the app's blue, blocks and discs falling in behind it,
 * price tags swinging on their strings, sitting straight on the hero with no
 * frame around it. Warm colour is rationed: the three tags and the two wheels,
 * and nothing else — everything that carries weight is blue.
 *
 * Everything drifts on its own clock so the group never pulses as one.
 */
export default function HeroCart() {
  return (
    <div className="hcart" aria-hidden="true">
      <div className="hcart__panel">
        <svg viewBox="0 0 480 480" className="hcart__svg">
          <defs>
            <linearGradient id="hcBlue" gradientUnits="userSpaceOnUse" x1="60" y1="228" x2="384" y2="446">
              <stop offset="0%" stopColor="#4a84e8" />
              <stop offset="55%" stopColor="#2250b8" />
              <stop offset="100%" stopColor="#16307d" />
            </linearGradient>
            <linearGradient id="hcGold" gradientUnits="userSpaceOnUse" x1="170" y1="100" x2="400" y2="452">
              <stop offset="0%" stopColor="#fbc85c" />
              <stop offset="100%" stopColor="#e39a21" />
            </linearGradient>
            <linearGradient id="hcSky" gradientUnits="userSpaceOnUse" x1="170" y1="100" x2="400" y2="240">
              <stop offset="0%" stopColor="#9cc6fa" />
              <stop offset="100%" stopColor="#4a8de6" />
            </linearGradient>
            <linearGradient id="hcSlab" x1="0" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor="#3f7fe0" />
              <stop offset="100%" stopColor="#1b47b4" />
            </linearGradient>
            <linearGradient id="hcDisc" x1="0.2" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor="#3aa0f0" />
              <stop offset="100%" stopColor="#25d3cd" />
            </linearGradient>
            <linearGradient id="hcTag" x1="0" y1="0" x2="0.4" y2="1">
              <stop offset="0%" stopColor="#ffd578" />
              <stop offset="100%" stopColor="#efa534" />
            </linearGradient>
            <linearGradient id="hcGoodsA" x1="0" y1="0" x2="0.4" y2="1">
              <stop offset="0%" stopColor="#bcd6f8" />
              <stop offset="100%" stopColor="#8ab4ee" />
            </linearGradient>
            <linearGradient id="hcGoodsB" x1="0" y1="0" x2="0.4" y2="1">
              <stop offset="0%" stopColor="#6fa8ef" />
              <stop offset="100%" stopColor="#3f7fe0" />
            </linearGradient>
            {/* Only what falls inside the basket is painted. */}
            <clipPath id="hcBasket">
              <path d="M112 266 L372 266 L338 374 L150 374 Z" />
            </clipPath>
          </defs>

          <g transform="translate(26 14) scale(0.89)">

          {/* Price tags, each swinging from its own thread. */}
          <g className="hcart__tag hcart__tag--one">
            <path d="M262 36 L300 28 L318 62 L290 84 L260 68 Z" fill="url(#hcTag)" />
            <circle cx="276" cy="52" r="5" className="hcart__hole" />
            <path d="M268 72 C 262 104, 256 120, 252 134" className="hcart__string" />
          </g>
          <g className="hcart__tag hcart__tag--two">
            <path d="M58 150 L96 142 L114 176 L86 198 L56 182 Z" fill="url(#hcTag)" />
            <circle cx="72" cy="166" r="5" className="hcart__hole" />
            <path d="M92 192 C 112 214, 126 228, 140 240" className="hcart__string" />
          </g>
          <g className="hcart__tag hcart__tag--three">
            <path d="M392 148 L430 140 L448 174 L420 196 L390 180 Z" fill="url(#hcTag)" />
            <circle cx="406" cy="164" r="5" className="hcart__hole" />
            <path d="M396 186 C 382 208, 372 220, 362 232" className="hcart__string" />
          </g>

          {/* The goods, falling in. */}
          <g className="hcart__drift hcart__drift--bar">
            <rect
              x="176" y="112" width="214" height="56" rx="28"
              fill="url(#hcSky)" transform="rotate(-11 283 140)"
            />
          </g>
          <g className="hcart__drift hcart__drift--disc">
            <circle cx="196" cy="178" r="36" fill="url(#hcDisc)" />
          </g>
          <g className="hcart__drift hcart__drift--slab">
            <rect
              x="118" y="188" width="226" height="64" rx="6"
              fill="url(#hcSlab)" transform="rotate(14 231 220)"
            />
          </g>
          <g className="hcart__drift hcart__drift--ball">
            <circle cx="334" cy="258" r="66" fill="url(#hcDisc)" />
          </g>

          {/* What is already in the basket, cropped by it. */}
          <g clipPath="url(#hcBasket)">
            {/* Wide enough to reach the basket's far side: short of it, the
                clip left a white notch in the bottom corner. */}
            <rect x="106" y="258" width="274" height="58" fill="url(#hcGoodsA)" />
            <rect x="112" y="312" width="258" height="72" fill="url(#hcGoodsB)" />
          </g>

          {/* The trolley itself. */}
          <g className="hcart__cart">
            <path d="M54 234 L92 234 L112 266" className="hcart__line" />
            <path d="M112 266 L372 266 L338 374 L150 374 Z" className="hcart__line" />
            <g className="hcart__mesh">
              <path d="M177 266 L197 374" />
              <path d="M242 266 L244 374" />
              <path d="M307 266 L291 374" />
              <path d="M131 320 L355 320" />
            </g>
            <path d="M150 398 L348 398" className="hcart__line hcart__line--rail" />
            <circle cx="186" cy="428" r="19" className="hcart__wheel" />
            <circle cx="308" cy="428" r="19" className="hcart__wheel" />
          </g>
          </g>
        </svg>
      </div>
    </div>
  )
}
