// The hero headline's live effects (see Hero.jsx and the .ht-* styles):
// pixels in "experiences" that settle into a gradient, and the 3D "forward"
// whose depth turns away from the pointer. Also the "What do you need?"
// shortcuts, which open the enquiry form with that service chosen.
const STOPS = [
  [0, [255, 90, 78]],
  [0.4, [255, 159, 67]],
  [0.7, [255, 209, 102]],
  [1, [255, 227, 230]],
]

function colourAt(t) {
  for (let i = 1; i < STOPS.length; i++) {
    const [b, cb] = STOPS[i]
    const [a, ca] = STOPS[i - 1]
    if (t <= b) {
      const k = (t - a) / (b - a)
      return ca.map((v, j) => v + (cb[j] - v) * k)
    }
  }
  return STOPS[STOPS.length - 1][1]
}

/**
 * A low-resolution mosaic of the gradient, as an SVG image; `noise` shuffles
 * the colours. (A string, not a canvas: reading a canvas back is slow on
 * GPU-backed browsers.)
 */
function mosaic(cols, rows, noise) {
  let cells = ''
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const t = Math.min(1, Math.max(0, x / (cols - 1) + (Math.random() - 0.5) * noise))
      const lift = (Math.random() - 0.5) * noise * 90
      const [r, g, b] = colourAt(t).map((v) => Math.round(Math.min(255, Math.max(0, v + lift))))
      cells += `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="rgb(${r},${g},${b})"/>`
    }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${cols} ${rows}" preserveAspectRatio="none" shape-rendering="crispEdges">${cells}</svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

function initPixels(el, still) {
  // Coarse and scrambled, then finer and calmer: the word "renders".
  const steps = [
    [6, 2, 1.2],
    [10, 2, 0.9],
    [16, 4, 0.6],
    [30, 6, 0.3],
  ]
  const show = ([c, r, n]) => el.style.setProperty('--px', `url("${mosaic(c, r, n)}")`)
  let timer = 0
  const play = () => {
    clearTimeout(timer)
    let i = 0
    const next = () => {
      show(steps[i])
      if (++i < steps.length) timer = setTimeout(next, 160)
    }
    timer = setTimeout(next, 650) // as the word arrives
  }
  if (still) {
    show(steps[steps.length - 1])
    return () => {}
  }
  play()
  el.addEventListener('pointerenter', play)
  return () => {
    clearTimeout(timer)
    el.removeEventListener('pointerenter', play)
  }
}

function initDepth(el) {
  if (!window.matchMedia('(hover: hover)').matches) return () => {}
  const target = { dx: 0.55, dy: 1, tx: 0, ty: 0 }
  const now = { ...target }
  let frame = 0
  const step = () => {
    frame = 0
    let moving = false
    for (const k of Object.keys(now)) {
      now[k] += (target[k] - now[k]) * 0.12
      if (Math.abs(target[k] - now[k]) > 0.002) moving = true
    }
    el.style.setProperty('--dx', now.dx.toFixed(3))
    el.style.setProperty('--dy', now.dy.toFixed(3))
    el.style.setProperty('--tx', now.tx.toFixed(2))
    el.style.setProperty('--ty', now.ty.toFixed(2))
    if (moving) frame = requestAnimationFrame(step)
  }
  const onMove = (e) => {
    const r = el.getBoundingClientRect()
    // Direction from the word to the pointer, about -1 to 1 on each axis.
    const nx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2)))
    const ny = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2)))
    // The depth falls away from the light (the pointer); the word leans in.
    target.dx = -nx * 1.1
    target.dy = Math.max(0.35, -ny * 1.1 + 0.4)
    target.tx = nx * 14
    target.ty = -ny * 10
    if (!frame) frame = requestAnimationFrame(step)
  }
  window.addEventListener('pointermove', onMove, { passive: true })
  return () => {
    cancelAnimationFrame(frame)
    window.removeEventListener('pointermove', onMove)
  }
}

function initNeeds() {
  const onClick = (e) => {
    const link = e.target.closest?.('[data-hero-need]')
    if (!link) return
    const brief = { service: link.dataset.heroNeed }
    // EnquiryForm reads this when it starts, or takes the event if running.
    try {
      sessionStorage.setItem('sds_enquiry_brief', JSON.stringify(brief))
    } catch {
      // Storage unavailable: the event below still reaches a running form.
    }
    window.dispatchEvent(new CustomEvent('sds:enquiry-brief', { detail: brief }))
  }
  document.addEventListener('click', onClick)
  return () => document.removeEventListener('click', onClick)
}

export function initHeroType() {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const stops = [initNeeds()]
  const pixels = document.querySelector('[data-pixels]')
  if (pixels) stops.push(initPixels(pixels, still))
  const depth = document.querySelector('[data-depth]')
  if (depth && !still) stops.push(initDepth(depth))
  return () => stops.forEach((s) => s())
}
