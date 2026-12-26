// Loads the page's motion and the chat assistant once the browser is idle, so
// neither competes with the first paint.
const idle = (fn, timeout) => (window.requestIdleCallback || ((cb) => setTimeout(cb, 200)))(fn, { timeout })

/** The blocks of every section below the first start unrendered (html.is-lazy, set by
 *  the script in scripts/prerender.mjs): laying the whole page out at once
 *  held a phone up for most of a second. Lays them out one per idle moment;
 *  resolves when all are done. */
function layOutPage() {
  const html = document.documentElement
  const queue = html.classList.contains('is-lazy')
    ? [...document.querySelectorAll('main > :not(:first-child) .shell > *, main ~ footer > .shell > *')]
    : []
  return new Promise((resolve) => {
    const finish = () => {
      // is-lazy stays on: nothing matches it any more, and taking a class off
      // <html> restyles the whole page at once.
      queue.length = 0
      resolve()
    }
    const next = () => {
      const block = queue.shift()
      // The same script removes is-lazy when a link to a section is tapped.
      if (!block || !html.classList.contains('is-lazy')) return finish()
      block.classList.add('is-laid-out')
      idle(next, 120)
    }
    idle(next, 250)
  })
}

export function startMotion() {
  let stop
  let cancelled = false
  // The copyright year in the HTML is the build's: show the visitor's.
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear()
  })
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    idle(() => {
      import('./site-motion').then(({ initMotion }) => {
        if (!cancelled) stop = initMotion(layOutPage())
      })
    }, 1200)
  } else layOutPage()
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

/** Adds the New Year layer (fireworks, countdown, the offer) once the page is idle. */
export function startFestive(render) {
  idle(() => {
    import('../components/NewYear').then(({ default: NewYear }) => {
      const el = document.createElement('div')
      document.body.append(el)
      render(el, NewYear)
    })
  }, 1500)
}
