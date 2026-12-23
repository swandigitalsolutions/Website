import React, { startTransition } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { EAGER_ISLANDS, ISLANDS } from './islands'
import { startChat, startChristmas, startMotion } from './motion/start'
import { applySeason } from './lib/season'
import './index.css'

// Christmas layer in season, by the visitor's own date (lib/season.js).
if (applySeason()) startChristmas((el, Christmas) => createRoot(el).render(<Christmas />))

// Start one section: load only its code, then make its existing HTML interactive.
function start(el) {
  if (el.dataset.started) return
  el.dataset.started = 'true'
  ISLANDS[el.dataset.island]().then(({ default: Component }) => {
    startTransition(() => {
      hydrateRoot(el, <Component />)
    })
  })
}

function bootIslands() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        observer.unobserve(entry.target)
        start(entry.target.parentElement)
      })
    },
    { rootMargin: '900px 0px' },
  )
  document.querySelectorAll('[data-island]').forEach((el) => {
    // A tap or keypress inside a section starts it immediately.
    el.addEventListener('pointerdown', () => start(el), { once: true, passive: true })
    el.addEventListener('focusin', () => start(el), { once: true })
    if (EAGER_ISLANDS.includes(el.dataset.island)) start(el)
    else if (el.firstElementChild) observer.observe(el.firstElementChild)
  })
}

// Production pages are pre-rendered; `npm run dev` renders the full app.
const root = document.getElementById('root')
if (root.hasChildNodes()) {
  bootIslands()
  startMotion()
  startChat((el, Chat) => createRoot(el).render(<Chat />))
} else {
  import('./App.jsx').then(({ default: App }) => {
    createRoot(root).render(
      <React.StrictMode>
        <App />
      </React.StrictMode>,
    )
  })
}
