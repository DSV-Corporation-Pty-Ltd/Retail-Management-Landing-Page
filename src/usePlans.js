import { useEffect, useState } from 'react'
import { COUNTRY, PLATFORM_API } from './config.js'

/*
 * The plans, read from the app itself.
 *
 * There is deliberately no price written into this site. The super admin sets the plans
 * and prices up in the admin area, and `GET /v1/public/plans` gives back exactly what a
 * business will be charged — so the site and the bill can never disagree.
 *
 * If the call fails (the service is down, or the browser is offline) the section falls
 * back to pointing at the app rather than showing a price that might be wrong.
 */
export function usePlans() {
  const [state, setState] = useState({ loading: true, failed: false, plans: [], currencyCode: null })

  useEffect(() => {
    let alive = true
    const stop = new AbortController()
    const timer = setTimeout(() => stop.abort(), 8000)

    fetch(PLATFORM_API + '/v1/public/plans?country=' + encodeURIComponent(COUNTRY), {
      headers: { Accept: 'application/json' },
      signal: stop.signal,
    })
      .then((reply) => (reply.ok ? reply.json() : Promise.reject(new Error(String(reply.status)))))
      .then((body) => {
        if (!alive) return
        const data = (body && body.data) || {}
        const plans = Array.isArray(data.plans) ? data.plans : []
        setState({ loading: false, failed: plans.length === 0, plans, currencyCode: data.currencyCode || null })
      })
      .catch(() => {
        if (alive) setState({ loading: false, failed: true, plans: [], currencyCode: null })
      })

    return () => {
      alive = false
      clearTimeout(timer)
      stop.abort()
    }
  }, [])

  return state
}

/** Minor units to money, the way the country writes it. 99900 paise -> ₹999. */
export function money(amountMinor, currencyCode) {
  const amount = (Number(amountMinor) || 0) / 100
  try {
    return new Intl.NumberFormat(COUNTRY === 'IN' ? 'en-IN' : undefined, {
      style: 'currency',
      currency: currencyCode || 'INR',
      maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
    }).format(amount)
  } catch {
    return String(amount)
  }
}
