export default function Logo({ size = 30 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="var(--color-accent)" />
      <g
        fill="none"
        stroke="var(--color-on-accent)"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M8 14.5V24a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 24 24v-9.5" />
        <path
          d="M6.5 11.2 8.4 7A1.5 1.5 0 0 1 9.8 6h12.4a1.5 1.5 0 0 1 1.4 1l1.9 4.2a2.6 2.6 0 0 1-2.5 3.3 2.7 2.7 0 0 1-2.3-1.3 2.7 2.7 0 0 1-4.7 0 2.7 2.7 0 0 1-4.7 0 2.7 2.7 0 0 1-2.3 1.3 2.6 2.6 0 0 1-2.5-3.3Z"
          fill="rgba(255,255,255,0.22)"
        />
        <path d="M13 25v-5.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1V25" />
      </g>
    </svg>
  )
}
