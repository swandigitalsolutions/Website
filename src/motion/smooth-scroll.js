// Eased mouse-wheel scrolling. A wheel notch on Windows jumps the page about
// 100px in a single frame, which makes everything that moves with the scroll
// step instead of glide. Here each notch eases over a few frames instead.
// Only for a mouse wheel (line or large pixel steps): trackpads and touch
// already scroll smoothly and keep their native feel, as do the keyboard,
// links, and any inner scroll area (the chat log, the mobile menu).
const EASE = 0.14 // share of the remaining distance covered each frame

function scrollsInside(el, dy) {
  for (; el && el !== document.body; el = el.parentElement) {
    const { overflowY } = getComputedStyle(el)
    if ((overflowY === 'auto' || overflowY === 'scroll') && el.scrollHeight > el.clientHeight) {
      if (dy < 0 ? el.scrollTop > 0 : el.scrollTop + el.clientHeight < el.scrollHeight - 1) return true
    }
  }
  return false
}

export function initSmoothScroll() {
  if (!window.matchMedia('(pointer: fine)').matches) return () => {}
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}

  let target = window.scrollY
  let frame = 0
  const root = document.documentElement

  const step = () => {
    const now = window.scrollY
    const d = target - now
    if (Math.abs(d) < 0.5) {
      window.scrollTo(0, target)
      frame = 0
      root.style.scrollBehavior = ''
      return
    }
    window.scrollTo(0, now + d * EASE)
    frame = requestAnimationFrame(step)
  }

  const onWheel = (e) => {
    if (e.ctrlKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return
    // Trackpads send small pixel deltas many times a second: leave them native.
    const lines = e.deltaMode === 1
    if (!lines && e.deltaMode !== 0) return
    if (!lines && Math.abs(e.deltaY) < 50) return
    if (document.querySelector('dialog[open]') || scrollsInside(e.target, e.deltaY)) return
    e.preventDefault()
    const max = root.scrollHeight - window.innerHeight
    if (!frame) target = window.scrollY
    target = Math.max(0, Math.min(max, target + (lines ? e.deltaY * 40 : e.deltaY)))
    // The page's CSS smooth scrolling would fight each eased step.
    root.style.scrollBehavior = 'auto'
    if (!frame) frame = requestAnimationFrame(step)
  }
  // Anything else that scrolls the page (keys, links, the scrollbar) wins.
  const resync = () => {
    if (!frame) target = window.scrollY
  }
  const stop = () => {
    cancelAnimationFrame(frame)
    frame = 0
    root.style.scrollBehavior = ''
    target = window.scrollY
  }

  window.addEventListener('wheel', onWheel, { passive: false })
  window.addEventListener('scroll', resync, { passive: true })
  window.addEventListener('keydown', stop)
  window.addEventListener('pointerdown', stop)
  return () => {
    stop()
    window.removeEventListener('wheel', onWheel)
    window.removeEventListener('scroll', resync)
    window.removeEventListener('keydown', stop)
    window.removeEventListener('pointerdown', stop)
  }
}
