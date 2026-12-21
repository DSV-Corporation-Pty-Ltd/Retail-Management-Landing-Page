/*
 * Light or dark, chosen in the header and remembered.
 *
 * The site deliberately does NOT follow the computer's own setting: it opens
 * light for everybody, and stays however the visitor last set it. The choice is
 * written onto <html data-theme> — index.html reads it back before the first
 * paint, so a returning visitor never sees a flash of the wrong one.
 */
const KEY = 'dsv-theme'

export function readTheme() {
  try {
    return localStorage.getItem(KEY) === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light' // private browsing, or storage switched off
  }
}

export function applyTheme(theme) {
  document.documentElement.dataset.theme = theme
  try {
    localStorage.setItem(KEY, theme)
  } catch {
    /* nothing to do: the page still looks right for this visit */
  }
}
