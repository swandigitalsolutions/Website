// Starts the hero's fireworks (fireworks.worker.js) on the canvas in the page.
// All the work happens in the worker; this side only hands over the canvas and
// says when to rest: once most of the hero has scrolled away or the tab is
// hidden. While the page is moving the sky gives way to it: half the frames
// and no new shells (not a freeze, which would look like a stutter). A
// browser without OffscreenCanvas keeps the still night sky.

export function startFireworks(canvas) {
  if (!canvas?.transferControlToOffscreen || typeof Worker === 'undefined') return null
  const box = canvas.getBoundingClientRect()
  if (!box.width || !box.height) return null

  let worker
  let offscreen
  try {
    worker = new Worker(new URL('./fireworks.worker.js', import.meta.url), { type: 'module' })
    offscreen = canvas.transferControlToOffscreen()
  } catch {
    worker?.terminate()
    return null // decoration only: the page is complete without it
  }
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const dpr = window.devicePixelRatio || 1
  worker.postMessage(
    { type: 'init', canvas: offscreen, width: box.width, height: box.height, dpr, small: box.width < 768, still },
    [offscreen],
  )

  // A phone's address bar changes the height as it slides away: only a new
  // width (a turned phone, a resized window) redraws the sky.
  let width = box.width
  const sizes = new ResizeObserver(([e]) => {
    const { width: w, height: h } = e.contentRect
    if (!w || !h || Math.abs(w - width) < 2) return
    width = w
    worker.postMessage({ type: 'size', width: w, height: h, dpr })
  })
  sizes.observe(canvas)

  let near = true
  const tell = () => !still && worker.postMessage({ type: 'run', on: near && !document.hidden })
  const watch = new IntersectionObserver(([e]) => {
    near = e.intersectionRatio > 0.4
    tell()
  }, { threshold: 0.4 })
  watch.observe(canvas)
  document.addEventListener('visibilitychange', tell)

  let resting = 0
  const onScroll = () => {
    if (still || !near) return
    if (!resting) worker.postMessage({ type: 'ease', on: true })
    clearTimeout(resting)
    resting = setTimeout(() => {
      resting = 0
      worker.postMessage({ type: 'ease', on: false })
    }, 160)
  }
  window.addEventListener('scroll', onScroll, { passive: true })

  return {
    finale: () => !still && worker.postMessage({ type: 'finale' }),
    stop: () => {
      sizes.disconnect()
      watch.disconnect()
      document.removeEventListener('visibilitychange', tell)
      window.removeEventListener('scroll', onScroll)
      clearTimeout(resting)
      worker.terminate()
    },
  }
}
