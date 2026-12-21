import { useCallback, useEffect, useRef, useState } from 'react'
import { COUNTRY, PLATFORM_API, SIGN_UP_URL } from '../config.js'
import AppLink from '../components/AppLink.jsx'
import PageHero from '../components/PageHero.jsx'
import Glyph from '../glyphs.jsx'

/* The ways to reach us, beside the form, for people who would rather not fill one in. */
const WAYS = [
  {
    glyph: 'receipt',
    title: 'Write to us',
    text: 'We read every message and answer within one working day.',
    action: 'hello@dsvcorp.com.au',
    href: 'mailto:hello@dsvcorp.com.au',
  },
  {
    glyph: 'shop',
    title: 'Come and see us',
    text: 'DSV Corporation Pty Ltd, 37 Vanburn Rd, Truganina VIC 3029, Australia.',
  },
  {
    glyph: 'cart',
    title: 'Or just start',
    text: 'You do not have to speak to anyone first. Open a shop and look around.',
    action: 'Start free',
    href: SIGN_UP_URL,
    toApp: true,
  },
]

function useReveal(key) {
  const root = useRef(null)
  useEffect(() => {
    const blocks = root.current.querySelectorAll('.reveal:not(.revealed)')
    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('revealed')
            seen.unobserve(e.target)
          }
        }
      },
      { threshold: 0.08 },
    )
    blocks.forEach((el) => seen.observe(el))
    return () => seen.disconnect()
  }, [key])
  return root
}

const EMPTY = { name: '', email: '', phone: '', shopName: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(EMPTY)
  /* 'typing' | 'sending' | 'sent' | 'failed' — one state, so the button, the
     message and whether the fields are usable can never disagree. */
  const [stage, setStage] = useState('typing')
  const [problem, setProblem] = useState(null)
  const root = useReveal(stage)

  const set = useCallback((field) => (event) => {
    const value = event.target.value
    setForm((was) => ({ ...was, [field]: value }))
  }, [])

  const send = useCallback(
    (event) => {
      event.preventDefault()
      if (stage === 'sending') return

      /* Checked here as well as on the server, so a mistake is caught before a
         request goes out — but the server is the one that decides. */
      if (!form.name.trim()) return setProblem('Please tell us your name.')
      if (!form.email.trim() && !form.phone.trim()) {
        return setProblem('Please leave an email address or a phone number so we can reply.')
      }
      if (!form.message.trim()) return setProblem('Please tell us what you need.')

      setProblem(null)
      setStage('sending')

      const stop = new AbortController()
      const timer = setTimeout(() => stop.abort(), 12000)

      fetch(PLATFORM_API + '/v1/public/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          shopName: form.shopName,
          message: form.message,
          country: COUNTRY,
          page: window.location.pathname,
        }),
        signal: stop.signal,
      })
        .then((reply) => {
          clearTimeout(timer)
          if (reply.ok) return reply.json()
          // The server's own words are better than ours: it knows what it refused.
          return reply.json().then(
            (body) => Promise.reject(new Error((body && body.error && body.error.message) || 'failed')),
            () => Promise.reject(new Error('failed')),
          )
        })
        .then(() => {
          setStage('sent')
          setForm(EMPTY)
        })
        .catch((why) => {
          clearTimeout(timer)
          setStage('failed')
          setProblem(
            why && why.message && why.message !== 'failed'
              ? why.message
              : 'We could not send that just now. Please try again, or write to hello@dsvcorp.com.au.',
          )
        })
    },
    [form, stage],
  )

  const busy = stage === 'sending'

  return (
    <main ref={root} className="page">
      <PageHero
        eyebrow="Contact"
        title="Any questions? Talk to us"
        blurb={
          'Tell us about your shop and what you are trying to sort out \u2014 how many counters, how ' +
          'many branches, what you use today. We will come back with a straight answer, not a sales pitch.'
        }
        kind="contact"
      >
        <a href="#form" className="button button--primary button--lg">
          Send a message
        </a>
        <AppLink href={SIGN_UP_URL} className="button button--ghost button--lg">
          Start free
        </AppLink>
      </PageHero>

      <section className="section section--tight" id="form">
        <div className="contact">
          <form className="contact__form reveal" onSubmit={send} noValidate>
            {stage === 'sent' ? (
              <div className="contact__done" role="status">
                <span className="contact__donemark" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="30" height="30">
                    <path
                      d="M20 6 9 17l-5-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <h2>Thank you — we have it</h2>
                <p>
                  Somebody will read this today and write back on what you left us. If it is urgent,
                  mail <a href="mailto:hello@dsvcorp.com.au">hello@dsvcorp.com.au</a> directly.
                </p>
                <button type="button" className="button button--ghost" onClick={() => setStage('typing')}>
                  Send another
                </button>
              </div>
            ) : (
              <>
                <h2 className="contact__title">Send us a message</h2>
                <p className="contact__hint">
                  Leave an email address or a phone number — whichever you would rather we used.
                </p>

                <div className="field">
                  <label htmlFor="c-name">Your name</label>
                  <input
                    id="c-name"
                    className="input"
                    value={form.name}
                    onChange={set('name')}
                    disabled={busy}
                    autoComplete="name"
                  />
                </div>

                <div className="field-row">
                  <div className="field">
                    <label htmlFor="c-email">Email</label>
                    <input
                      id="c-email"
                      type="email"
                      className="input"
                      value={form.email}
                      onChange={set('email')}
                      disabled={busy}
                      autoComplete="email"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="c-phone">Phone</label>
                    <input
                      id="c-phone"
                      type="tel"
                      className="input"
                      value={form.phone}
                      onChange={set('phone')}
                      disabled={busy}
                      autoComplete="tel"
                    />
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="c-shop">
                    Your shop <span className="field__opt">optional</span>
                  </label>
                  <input
                    id="c-shop"
                    className="input"
                    value={form.shopName}
                    onChange={set('shopName')}
                    disabled={busy}
                    autoComplete="organization"
                  />
                </div>

                <div className="field">
                  <label htmlFor="c-message">What can we help with?</label>
                  <textarea
                    id="c-message"
                    className="input input--area"
                    rows={5}
                    value={form.message}
                    onChange={set('message')}
                    disabled={busy}
                  />
                </div>

                {problem && (
                  <p className="contact__problem" role="alert">
                    {problem}
                  </p>
                )}

                <button type="submit" className="button button--primary button--lg" disabled={busy}>
                  {busy ? 'Sending…' : 'Send message'}
                </button>
                <p className="contact__small">
                  We use what you write here only to answer you. Nothing else, and never passed on.
                </p>
              </>
            )}
          </form>

          <aside className="contact__ways">
            {WAYS.map((way) => (
              <div className="contact__way reveal" key={way.title}>
                <span className="contact__wayicon" aria-hidden="true">
                  <Glyph name={way.glyph} size={22} />
                </span>
                <div>
                  <h3>{way.title}</h3>
                  <p>{way.text}</p>
                  {way.href &&
                    /* The app opens in a tab of its own; a mailto must not, or
                       the browser leaves an empty tab behind after handing
                       over to the mail program. */
                    (way.toApp ? (
                      <AppLink className="contact__waylink" href={way.href}>
                        {way.action} <span aria-hidden="true">&rarr;</span>
                      </AppLink>
                    ) : (
                      <a className="contact__waylink" href={way.href}>
                        {way.action} <span aria-hidden="true">&rarr;</span>
                      </a>
                    ))}
                </div>
              </div>
            ))}
          </aside>
        </div>
      </section>
    </main>
  )
}
