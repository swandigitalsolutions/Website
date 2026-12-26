// The hero's fireworks, drawn in a worker on an OffscreenCanvas: the physics
// and the drawing never touch the page's main thread, so scrolling, typing and
// the headline's own motion are not held up by them. Started by fireworks.js.
//
// Messages in: { type: 'init', canvas, width, height, dpr, small, still }
//              { type: 'size', width, height }
//              { type: 'run', on }   pause while the hero is off screen
//              { type: 'ease', on }  half the frames while the page scrolls
//              { type: 'finale' }    the big one, at midnight

const COLOURS = [
  [255, 209, 102], // gold
  [255, 243, 214], // champagne
  [255, 82, 70], // Swan red, lit
  [255, 159, 67], // amber
  [255, 176, 190], // rose
]
const GOLD = 0
const SHADES = 4 // brightness steps: sparks of one step are drawn in one go
const GRAVITY = 62

let ctx
let width = 0
let height = 0
let scale = 1
let small = false
let quality = 1 // falls if the device cannot keep up
let running = false
let easing = false
let frame = 0
let last = 0
let clock = 0
let nextLaunch = 0
let queue = [] // rockets due at a set time: [when, options]
let rockets = []
let sparks = []
let flashes = []
let glitter = []
let halos = []
const buckets = Array.from({ length: COLOURS.length * SHADES }, () => [])

const rand = (a, b) => a + Math.random() * (b - a)
const pick = (list) => list[(Math.random() * list.length) | 0]

function resize(w, h, dpr) {
  width = w
  height = h
  // Sparks are soft: past about a million pixels, more only costs.
  scale = Math.min(dpr, small ? 1.4 : 1.25, Math.sqrt(1.1e6 / (w * h)))
  ctx.canvas.width = Math.round(w * scale)
  ctx.canvas.height = Math.round(h * scale)
  blank = false
}

/** A soft round light per colour, drawn once and stamped where a shell opens. */
function makeHalos() {
  halos = COLOURS.map(([r, g, b]) => {
    const c = new OffscreenCanvas(128, 128)
    const x = c.getContext('2d')
    const grad = x.createRadialGradient(64, 64, 0, 64, 64, 64)
    grad.addColorStop(0, `rgba(${r},${g},${b},0.9)`)
    grad.addColorStop(0.25, `rgba(${r},${g},${b},0.35)`)
    grad.addColorStop(1, `rgba(${r},${g},${b},0)`)
    x.fillStyle = grad
    x.fillRect(0, 0, 128, 128)
    return c
  })
}

/** Where a shell opens. The headline is in the middle: wide screens keep to
 *  the sky either side of it, phones to the top. */
function place(side) {
  if (small) return [width * rand(0.12, 0.88), height * rand(0.13, 0.42)]
  const left = side ? side === 'left' : Math.random() < 0.5
  return [width * (left ? rand(0.07, 0.23) : rand(0.77, 0.93)), Math.min(height, 1000) * rand(0.17, 0.46)]
}

function launch({ side, at, kind, colour, size = 1 } = {}) {
  const [x, y] = at ? [width * at[0], Math.min(height, 1000) * at[1]] : place(side)
  const from = Math.min(height, 1000) * (small ? 0.98 : 0.94)
  rockets.push({
    x0: x + rand(-40, 40),
    y0: from,
    x,
    y,
    t: 0,
    ttl: small ? 0.75 : 0.95,
    kind: kind || pick(['peony', 'peony', 'willow', 'ring', 'double']),
    colour: colour ?? ((Math.random() * COLOURS.length) | 0),
    size,
  })
}

function spark(x, y, vx, vy, colour, ttl, drag, tail, twinkle, gravity = GRAVITY) {
  sparks.push({ x, y, vx, vy, colour, t: 0, ttl, drag, tail, twinkle, gravity })
}

function burst({ x, y, kind, colour, size }) {
  const reach = Math.min(width, 1300) * (small ? 0.27 : 0.125) * size * rand(0.85, 1.15)
  const count = Math.round((small ? 74 : 150) * quality * size)
  flashes.push({ x, y, colour, t: 0, r: reach * 1.9 })
  const shell = (n, r, c, { drag = 2, ttl = 1.7, tail = 0.12, twinkle = false, gravity } = {}) => {
    for (let i = 0; i < n; i++) {
      // An even sphere of directions, seen from the side.
      const z = rand(-1, 1)
      const a = rand(0, Math.PI * 2)
      const flat = Math.sqrt(1 - z * z)
      const v = r * drag * rand(0.86, 1)
      spark(x, y, Math.cos(a) * flat * v, Math.sin(a) * flat * v, c, ttl * rand(0.7, 1.1), drag, tail, twinkle, gravity)
    }
  }
  if (kind === 'willow') {
    shell(count, reach * 1.1, GOLD, { drag: 1.5, ttl: 2.8, tail: 0.3, twinkle: true, gravity: 78 })
  } else if (kind === 'ring') {
    const n = Math.round(count * 0.5)
    const tilt = rand(0.35, 0.8)
    const turn = rand(-0.6, 0.6)
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2
      const cx = Math.cos(a) * reach * 2.1
      const cy = Math.sin(a) * reach * 2.1 * tilt
      spark(x, y, cx * Math.cos(turn) - cy * Math.sin(turn), cx * Math.sin(turn) + cy * Math.cos(turn), colour, rand(1.3, 1.7), 2, 0.12, false)
    }
    shell(Math.round(count * 0.4), reach * 0.5, 1, { ttl: 1.4, twinkle: true })
  } else if (kind === 'double') {
    shell(Math.round(count * 0.65), reach, colour)
    shell(Math.round(count * 0.35), reach * 0.5, colour === GOLD ? 2 : GOLD, { ttl: 1.5, twinkle: true })
  } else {
    shell(count, reach, colour, { twinkle: Math.random() < 0.4 })
  }
}

function step(dt) {
  clock += dt
  if (easing) nextLaunch = Math.max(nextLaunch, clock + 0.4)
  while (!easing && queue.length && queue[0][0] <= clock) launch(queue.shift()[1])
  if (!queue.length && clock >= nextLaunch) {
    launch()
    // Lively at first; calmer for a visitor who stays on the hero.
    nextLaunch = clock + (clock < (small ? 12 : 30) ? rand(1.1, 2) : rand(2.6, 4.4))
  }

  rockets = rockets.filter((r) => {
    r.t += dt
    if (r.t < r.ttl) return true
    burst(r)
    return false
  })

  let n = 0
  for (const s of sparks) {
    s.t += dt
    if (s.t >= s.ttl) continue
    const slow = Math.exp(-s.drag * dt)
    s.vx *= slow
    s.vy = s.vy * slow + s.gravity * dt
    s.x += s.vx * dt
    s.y += s.vy * dt
    sparks[n++] = s
  }
  sparks.length = n

  flashes = flashes.filter((f) => (f.t += dt) < 0.55)
  for (const g of glitter) {
    g.t += dt
    g.y += g.vy * dt
    g.x += Math.sin(g.t * 0.7 + g.p) * 7 * dt
    if (g.y > height + 4) g.y = -4
  }
}

let blank = false
function draw() {
  // Between shells a phone's sky is empty (no gold dust there): nothing to redraw.
  const empty = !sparks.length && !rockets.length && !flashes.length && !glitter.length
  if (empty && blank) return
  blank = empty
  ctx.setTransform(scale, 0, 0, scale, 0, 0)
  ctx.globalCompositeOperation = 'source-over'
  ctx.clearRect(0, 0, width, height)
  ctx.globalCompositeOperation = 'lighter'

  for (const f of flashes) {
    ctx.globalAlpha = (1 - f.t / 0.55) ** 2 * 0.85
    ctx.drawImage(halos[f.colour], f.x - f.r, f.y - f.r, f.r * 2, f.r * 2)
  }

  // Gold dust settling through the sky.
  ctx.fillStyle = 'rgb(255,226,160)'
  for (const g of glitter) {
    ctx.globalAlpha = Math.max(0.06, Math.sin(g.t * g.f + g.p)) * 0.7
    ctx.fillRect(g.x, g.y, g.s, g.s)
  }

  // Sparks: one path per colour and brightness, so few calls draw them all.
  ctx.lineCap = 'round'
  ctx.globalAlpha = 1
  for (const b of buckets) b.length = 0
  for (const s of sparks) {
    const k = s.t / s.ttl
    let light = 1 - k * k
    if (s.twinkle && k > 0.45 && Math.random() < 0.45) light *= 0.2
    buckets[s.colour * SHADES + Math.min(SHADES - 1, (light * SHADES) | 0)].push(s)
  }
  for (let i = 0; i < buckets.length; i++) {
    const list = buckets[i]
    if (!list.length) continue
    const [r, g, b] = COLOURS[(i / SHADES) | 0]
    const light = ((i % SHADES) + 1) / SHADES
    // Twice over: the whole tail faint and thin, then the bright head of it.
    for (const [length, alpha, size] of [[1, 0.34, 0.7], [0.32, 0.95, 1.1]]) {
      ctx.strokeStyle = `rgba(${r},${g},${b},${light * alpha * (small ? 0.85 : 1)})`
      ctx.lineWidth = (0.9 + light * 1.2) * size
      ctx.beginPath()
      for (const s of list) {
        ctx.moveTo(s.x - s.vx * s.tail * length, s.y - s.vy * s.tail * length)
        ctx.lineTo(s.x + 0.1, s.y)
      }
      ctx.stroke()
    }
  }

  // Rockets climbing, each on a thinning gold tail.
  const at = (r, t) => {
    const e = 1 - (1 - Math.max(0, t)) ** 2.4
    return [r.x0 + (r.x - r.x0) * e, r.y0 + (r.y - r.y0) * e]
  }
  for (const r of rockets) {
    const t = r.t / r.ttl
    for (let i = 0; i < 5; i++) {
      const [ax, ay] = at(r, t - i * 0.035)
      const [bx, by] = at(r, t - (i + 1) * 0.035)
      ctx.strokeStyle = `rgba(255,226,160,${(0.75 - i * 0.14) * (1 - t * 0.5)})`
      ctx.lineWidth = 2 - i * 0.3
      ctx.beginPath()
      ctx.moveTo(ax, ay)
      ctx.lineTo(bx, by)
      ctx.stroke()
    }
  }
}

// If frames keep arriving late, ask for less: fewer sparks at a lower
// resolution first, then no more shells at all (the dust stays).
let slow = 0
let seen = 0
function watchPace(ms) {
  if (ms > 200) return // the tab was away
  seen++
  if (ms > 24) slow++
  if (seen < 90) return
  if (slow > 40) {
    quality = quality === 1 ? 0.5 : 0
    if (quality) resize(width, height, 0.8)
    else {
      queue = []
      nextLaunch = Infinity
    }
  }
  seen = slow = 0
}

function tick(now) {
  frame = requestAnimationFrame(tick)
  const ms = now - last
  if (ms < (easing ? 28 : 12)) return // a 120Hz screen gets 60
  last = now
  if (!easing) watchPace(ms)
  step(Math.min(ms, 50) / 1000)
  draw()
}

function run(on) {
  if (on === running) return
  running = on
  if (on) {
    last = performance.now()
    seen = slow = 0
    frame = requestAnimationFrame(tick)
  } else cancelAnimationFrame(frame)
}

self.onmessage = ({ data }) => {
  if (data.type === 'init') {
    small = data.small
    ctx = data.canvas.getContext('2d')
    resize(data.width, data.height, data.dpr)
    makeHalos()
    glitter = Array.from({ length: small ? 0 : 34 }, () => ({
      x: rand(0, width),
      y: rand(0, height),
      vy: rand(9, 24),
      s: rand(1.2, 2.4),
      f: rand(1.2, 3),
      p: rand(0, 6.3),
      t: rand(0, 9),
    }))
    if (data.still) {
      // Reduced motion: one quiet frame of an open sky, then nothing moves.
      nextLaunch = Infinity
      for (const [x, y, kind, colour] of small
        ? [[0.2, 0.16, 'double', 0], [0.82, 0.24, 'willow', 0]]
        : [[0.14, 0.3, 'double', 2], [0.86, 0.24, 'willow', 0], [0.9, 0.5, 'peony', 1]])
        burst({ x: width * x, y: Math.min(height, 1000) * y, kind, colour, size: 1 })
      for (let i = 0; i < 38; i++) step(1 / 60)
      draw()
      return
    }
    // The opening salvo: side to side as the headline lands, then the big one.
    queue = small
      ? [
          [0, { at: [0.2, 0.24], kind: 'double', colour: 0 }],
          [0.35, { at: [0.82, 0.3], kind: 'peony', colour: 2 }],
          [0.95, { at: [0.5, 0.18], kind: 'willow', size: 1.2 }],
        ]
      : [
          [0, { at: [0.13, 0.34], kind: 'double', colour: 0 }],
          [0.25, { at: [0.87, 0.3], kind: 'double', colour: 2 }],
          [0.7, { at: [0.22, 0.2], kind: 'ring', colour: 1 }],
          [0.95, { at: [0.79, 0.19], kind: 'peony', colour: 3 }],
          [1.5, { at: [0.1, 0.24], kind: 'willow', size: 1.35 }],
          [1.6, { at: [0.9, 0.26], kind: 'willow', size: 1.35 }],
        ]
    nextLaunch = 4
    run(true)
  } else if (data.type === 'size') {
    resize(data.width, data.height, quality < 1 ? 0.8 : data.dpr)
    if (!running) draw()
  } else if (data.type === 'run') run(data.on)
  else if (data.type === 'ease') easing = data.on
  else if (data.type === 'finale' && quality) {
    queue = Array.from({ length: small ? 12 : 22 }, (_, i) => [clock + i * 0.24, { side: i % 2 ? 'right' : 'left', size: rand(0.9, 1.3) }])
    nextLaunch = clock + 8
  }
}
