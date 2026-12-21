/*
 * Where the site points, and where it reads the plans from.
 *
 * These are the DEVELOPMENT addresses. Production is its own Catalyst environment (tracker
 * row 60) and gets its own addresses; when it exists, set the two variables in a `.env` file
 * beside this project (see `.env.example`) and nothing else on the site has to change.
 *
 * Neither value is a secret — the browser has to know both to reach the app at all.
 */

const env = import.meta.env

/** The web app itself. It uses hash routing, so every door hangs off index.html. */
export const APP_URL =
  env.VITE_APP_URL || 'https://retail-management-60090982583.development.catalystserverless.in/app/index.html'

/** platform-service, which owns the plans the super admin sets up. */
export const PLATFORM_API =
  env.VITE_PLATFORM_API || 'https://platform-service-50046930624.development.catalystappsail.in'

/** The country whose prices the site shows. India only for now (see the "coming next" section). */
export const COUNTRY = env.VITE_COUNTRY || 'IN'

export const SIGN_UP_URL = APP_URL + '#/signup'
export const SIGN_IN_URL = APP_URL + '#/login'
