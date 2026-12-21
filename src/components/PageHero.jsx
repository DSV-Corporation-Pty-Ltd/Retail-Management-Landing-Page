import HeroArt from './HeroArt.jsx'

/*
 * The hero every page but the home page opens with.
 *
 * Words on the left, left-aligned, in one hierarchy: what this page is, why it
 * matters, what to do about it. The page's own 3-D visual on the right. No
 * screenshots live here — the real screens are the home page's job.
 */
export default function PageHero({ eyebrow, title, blurb, kind, children }) {
  return (
    <header className="phero">
      <div className="phero__inner">
        <div className="phero__say">
          <span className="pill reveal">{eyebrow}</span>
          <h1 className="phero__title reveal">{title}</h1>
          <p className="phero__blurb reveal">{blurb}</p>
          {children ? <div className="phero__actions reveal">{children}</div> : null}
        </div>
        <div className="phero__art reveal">
          <HeroArt kind={kind} />
        </div>
      </div>
    </header>
  )
}
