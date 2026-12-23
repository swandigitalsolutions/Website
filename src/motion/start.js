// Loads the page's motion and the chat assistant once the browser is idle, so
// neither competes with the first paint.
const idle = (fn, timeout) => (window.requestIdleCallback || ((cb) => setTimeout(cb, 200)))(fn, { timeout })

export function startMotion() {
  let stop
  let cancelled = false
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    idle(() => {
      import('./site-motion').then(({ initMotion }) => {
        if (!cancelled) stop = initMotion()
      })
    }, 1200)
  }
  // Project recordings run with or without motion: they carry their own
  // pause button, and with reduced motion they wait to be played.
  // The device switch goes first, so a phone visitor's first video is the
  // phone recording.
  let stopVideos
  let stopDevices
  Promise.all([import('./devices'), import('./videos')]).then(([{ initDevices }, { initVideos }]) => {
    if (cancelled) return
    stopDevices = initDevices()
    stopVideos = initVideos()
  })
  // The hero headline's effects and shortcuts (home page; small, so not idle).
  let stopHero
  if (document.querySelector('.hero-type')) {
    import('./hero-type').then(({ initHeroType }) => {
      if (!cancelled) stopHero = initHeroType()
    })
  }
  return () => {
    cancelled = true
    stop?.()
    stopHero?.()
    stopDevices?.()
    stopVideos?.()
  }
}

/** Adds the chat assistant to pre-rendered pages. */
export function startChat(render) {
  setTimeout(() => {
    idle(() => {
      import('../components/ChatWidget').then(({ default: ChatWidget }) => {
        const el = document.createElement('div')
        document.body.append(el)
        render(el, ChatWidget)
      })
    }, 2000)
  }, 3500)
}

/** Adds the Christmas layer (snow, Santa, the offer) once the page is idle. */
export function startChristmas(render) {
  idle(() => {
    import('../components/Christmas').then(({ default: Christmas }) => {
      const el = document.createElement('div')
      document.body.append(el)
      render(el, Christmas)
    })
  }, 1500)
}
