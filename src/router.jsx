import { useEffect, useState } from 'react'

/*
 * Tiny history-API router: three pages don't need a routing library.
 * useRoute() gives { path, hash } and re-renders on navigation;
 * <Link> pushes history without a full page load.
 */

function current() {
  return { path: window.location.pathname, hash: window.location.hash }
}

/*
 * An address that leaves this site (the app itself, an email, a phone number).
 * The browser handles those; our little router must keep its hands off them, or a
 * "Start free" button would push the app's URL into this page's history and show
 * nothing at all.
 */
export function isExternal(to) {
  return typeof to === 'string' && (/^[a-z][a-z0-9+.-]*:/i.test(to) || to.startsWith('//'))
}

export function navigate(to) {
  if (isExternal(to)) {
    window.location.href = to
    return
  }
  window.history.pushState({}, '', to)
  window.dispatchEvent(new PopStateEvent('popstate'))
}

export function replace(to) {
  window.history.replaceState({}, '', to)
  window.dispatchEvent(new PopStateEvent('popstate'))
}

export function useRoute() {
  const [route, setRoute] = useState(current)

  useEffect(() => {
    const onChange = () => setRoute(current())
    window.addEventListener('popstate', onChange)
    return () => window.removeEventListener('popstate', onChange)
  }, [])

  return route
}

export function Link({ to, children, ...rest }) {
  const onClick = (event) => {
    // Let new-tab / download clicks behave like a normal link.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    if (isExternal(to)) return // the app, an email, a phone number: the browser knows what to do
    event.preventDefault()
    navigate(to)
  }
  return (
    <a href={to} onClick={onClick} {...rest}>
      {children}
    </a>
  )
}

/* After a route change: jump to the hash target if there is one, else to the top. */
export function useScrollOnRoute(route) {
  useEffect(() => {
    if (route.hash) {
      const el = document.querySelector(route.hash)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [route.path, route.hash])
}
