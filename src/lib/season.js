// The New Year theme. Its pieces are part of every page's HTML
// (components/Festive.jsx) but stay hidden unless <html> has .is-festive. A
// tiny inline script in each pre-rendered page (scripts/prerender.mjs) adds
// that class before the first paint during the season, by the visitor's own
// date, so the theme comes and goes by itself with no rebuild and nothing
// shifts as it appears. ?festive=1 or ?festive=0 previews it either way.

// 26 December to 6 January, both inclusive (months count from 0).
export const STARTS = { month: 11, day: 26 }
export const ENDS = { month: 0, day: 6 }
export const OFFER_ENDS = '6 January'

export const OFFER_TEXT = 'New Year offer: I would like the flat 30% off on your services.'

/** The year being welcomed: next year until 31 December, then this one. */
export function newYear(date = new Date()) {
  return date.getMonth() >= 6 ? date.getFullYear() + 1 : date.getFullYear()
}

/** Days, hours, minutes and seconds to midnight on 1 January. */
export function countdown(now = new Date()) {
  const left = Math.ceil((new Date(newYear(now), 0, 1) - now) / 1000)
  if (left <= 0) return { done: true, parts: [0, 0, 0, 0] }
  return {
    done: false,
    parts: [Math.floor(left / 86400), Math.floor(left / 3600) % 24, Math.floor(left / 60) % 60, left % 60],
  }
}

/** Whether `date` falls in the festive season. */
export function isFestive(date = new Date()) {
  const m = date.getMonth()
  const d = date.getDate()
  if (m === STARTS.month) return d >= STARTS.day
  if (m === ENDS.month) return d <= ENDS.day
  return false
}

/** Turns the theme on for this page view when it is the season. */
export function applySeason(win = window) {
  const forced = new URLSearchParams(win.location.search).get('festive')
  const on = forced === '1' ? true : forced === '0' ? false : isFestive()
  win.document.documentElement.classList.toggle('is-festive', on)
  return on
}

/** Whole days the offer has left, counting today (1 on its last day). */
export function daysLeft(now = new Date()) {
  const year = now.getMonth() === ENDS.month ? now.getFullYear() : now.getFullYear() + 1
  const end = new Date(year, ENDS.month, ENDS.day + 1) // midnight after the last day
  return Math.max(1, Math.ceil((end - now) / 86400000))
}

/** "14 days left", or "Last day today". */
export function daysLeftLabel(now = new Date()) {
  const n = daysLeft(now)
  return n === 1 ? 'Last day today' : `${n} days left`
}

/** Puts the offer into the enquiry form. The form may not be running yet:
 *  the event reaches it if it is, sessionStorage when it starts. */
export function claimOffer() {
  const typed = document.getElementById('message')?.value?.trim() || ''
  const message = typed.includes('30%') ? typed : [OFFER_TEXT, typed].filter(Boolean).join('\n\n')
  try {
    sessionStorage.setItem('sds_enquiry_brief', JSON.stringify({ message }))
  } catch {
    // The event below still reaches a running form.
  }
  window.dispatchEvent(new CustomEvent('sds:enquiry-brief', { detail: { message } }))
}
