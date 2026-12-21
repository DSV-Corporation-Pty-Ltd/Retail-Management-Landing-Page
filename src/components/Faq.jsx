import { useState } from 'react'

/* One answer open at a time, and every question reachable by keyboard. */
export default function Faq({ items }) {
  const [open, setOpen] = useState(-1)
  return (
    <ul className="faq">
      {items.map((item, i) => (
        <li key={item.q} className={'faq__row' + (i === open ? ' is-open' : '')}>
          <button
            type="button"
            className="faq__q"
            aria-expanded={i === open}
            onClick={() => setOpen(i === open ? -1 : i)}
          >
            <span>{item.q}</span>
            <span className="faq__mark" aria-hidden="true" />
          </button>
          <div className="faq__a" hidden={i !== open}>
            <p>{item.a}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
