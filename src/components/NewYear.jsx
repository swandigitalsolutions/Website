import { useEffect, useRef } from 'react'
import { ArrowRight, Sparkles, X } from 'lucide-react'
import { whatsappHref } from '../data/company'
import { OFFER_ENDS, OFFER_TEXT, claimOffer, countdown, daysLeftLabel, newYear } from '../lib/season'
import { startFireworks } from '../motion/fireworks'

// The New Year layer: the 30% badge in the corner and the offer pop-up. It is
// rendered on top of the page in season only (lib/season.js, motion/start.js
// startFestive) and never changes the page under it. It also runs the theme's
// pieces in the page (Festive.jsx): the fireworks, the countdown, the offer
// buttons, the days left, and pausing their loops off screen.
// Styles: index.css, "New Year theme".

const SEEN = 'sds_ny_offer_seen' // the pop-up opens by itself once a visit
const OPENS_AFTER = 12000 // time to enjoy the fireworks first
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Writes the year wherever the page names it. The HTML was built earlier,
 *  perhaps in another year. */
function writeYear() {
  const year = String(newYear())
  const before = String(newYear() - 1)
  document.querySelectorAll('[data-ny-year]').forEach((el) => {
    if (el.textContent !== year) el.textContent = year
  })
  document.querySelectorAll('[data-ny-digit]').forEach((el, i) => {
    const [old, now] = el.children
    if (now.textContent !== year[i]) now.textContent = year[i]
    if (old.textContent !== before[i]) old.textContent = before[i]
  })
}

/** Runs the hero's countdown, once a second and only while it is in view. At
 *  midnight the tiles turn over to the year and `onMidnight` fires. */
function startCountdown(box, onMidnight) {
  const parts = [...box.querySelectorAll('[data-ny-part]')]
  const title = box.querySelector('[data-ny-title]')
  const still = reduced()
  let timer = 0
  let counting = false // has shown time left, so midnight is a live moment

  const set = (el, text, i) => {
    if (el.textContent === text) return
    el.textContent = text
    if (!still)
      el.animate([{ opacity: 0.45, transform: 'translate3d(0, 22%, 0)' }, { opacity: 1, transform: 'none' }], {
        duration: 420,
        delay: counting ? 0 : i * 90,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        fill: 'backwards',
      })
  }
  const tick = () => {
    clearTimeout(timer)
    const now = new Date()
    const { done, parts: left } = countdown(now)
    if (done) {
      const live = counting
      counting = false
      title.textContent = 'Happy New Year'
      box.classList.add('is-midnight')
      ;[...String(newYear(now))].forEach((d, i) => set(parts[i], d, i))
      if (live) onMidnight()
      return
    }
    left.forEach((n, i) => set(parts[i], String(n).padStart(2, '0'), i))
    counting = true
    timer = setTimeout(tick, 1000 - now.getMilliseconds() + 5)
  }
  const watch = new IntersectionObserver(([e]) => (e.isIntersecting ? tick() : clearTimeout(timer)))
  watch.observe(box)
  return () => {
    clearTimeout(timer)
    watch.disconnect()
  }
}

/** The badge's artwork: a gold seal with a burst behind the figure. */
function Seal() {
  return (
    <svg viewBox="-60 -60 120 120" className="h-full w-full" aria-hidden="true">
      <g stroke="#ffd166" strokeLinecap="round">
        {Array.from({ length: 24 }, (_, i) => (
          <path key={i} d={`M0 -${i % 2 ? 50 : 47}V-56`} transform={`rotate(${i * 15})`} strokeWidth={i % 2 ? 1.6 : 3} opacity={i % 2 ? 0.6 : 1} />
        ))}
      </g>
      <text y="5" textAnchor="middle" fill="#fff3d6" fontSize="31" fontWeight="800" letterSpacing="-1.5">
        30%
      </text>
      <text y="24" textAnchor="middle" fill="#ffd166" fontSize="15" fontWeight="700" letterSpacing="1.5">
        OFF
      </text>
    </svg>
  )
}

// Paper thrown up when the pop-up opens: where each piece flies, its turn and
// its colour. Written out, so it looks the same every time.
const CONFETTI = Array.from({ length: 22 }, (_, i) => {
  const a = (i / 21 - 0.5) * 2.5
  const far = 9 + ((i * 7) % 5) * 1.7
  return {
    '--cx': `${(Math.sin(a) * far).toFixed(1)}rem`,
    '--cy': `${(-Math.cos(a) * far * 0.75).toFixed(1)}rem`,
    '--cr': `${(i % 2 ? 1 : -1) * (180 + ((i * 47) % 240))}deg`,
    '--cd': `${(i * 37) % 160}ms`,
    background: ['#ffd166', '#d61a24', '#fff3d6', '#ff9f43'][i % 4],
  }
})

export default function NewYear() {
  const dialog = useRef(null)
  const card = useRef(null)
  const contactHref = document.getElementById('contact') ? '#contact' : '/#contact'

  const open = () => {
    const d = dialog.current
    if (!d || d.open) return
    d.showModal()
    // Focus the card itself (the dialog is named by its heading), not the
    // close button, so the pop-up opens without a focus ring on show.
    card.current?.focus()
    try {
      sessionStorage.setItem(SEEN, '1')
    } catch {
      // Storage blocked: it may open again on the next page, nothing worse.
    }
  }
  const close = () => dialog.current?.close()

  useEffect(() => {
    let seen = false
    try {
      seen = sessionStorage.getItem(SEEN) === '1'
    } catch {
      // Treated as not seen.
    }
    // Not over a visitor who has just sent an enquiry.
    if (seen || new URLSearchParams(window.location.search).get('sent') === '1') return
    let timer = 0
    const tryOpen = () => {
      // Never over someone typing in the form, or with the menu open.
      if (document.activeElement?.matches('input, textarea, select') || document.querySelector('dialog[open]'))
        timer = setTimeout(tryOpen, 8000)
      else open()
    }
    timer = setTimeout(tryOpen, OPENS_AFTER)
    return () => clearTimeout(timer)
  }, [])

  // The theme's pieces in the page (Festive.jsx). Their links work without
  // this (they go to the offer or the form); here they open the pop-up or
  // fill the offer into the form.
  useEffect(() => {
    writeYear()
    const onClick = (e) => {
      const opener = e.target.closest?.('[data-offer-open]')
      if (opener) {
        e.preventDefault()
        open()
      } else if (e.target.closest?.('[data-offer-claim]')) claimOffer()
    }
    document.addEventListener('click', onClick)
    const days = ` · ${daysLeftLabel()}`
    document.querySelectorAll('[data-offer-days]').forEach((el) => {
      el.textContent = days
    })

    const show = startFireworks(document.querySelector('[data-ny-sky]'))
    const count = document.querySelector('[data-ny-countdown]')
    const stopCount = count && startCountdown(count, () => show?.finale())

    // The clock's glints rest while off screen, and the header's lights hold
    // still once the hero is behind, so nothing loops under a scrolling page.
    const away = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        const target = e.target.id === 'top' ? document.querySelector('.ny-lights') : e.target
        target?.classList.toggle('is-away', !e.isIntersecting)
      }),
    )
    document.querySelectorAll('.ny-scene, #top').forEach((el) => away.observe(el))
    return () => {
      document.removeEventListener('click', onClick)
      away.disconnect()
      stopCount?.()
      show?.stop()
    }
  }, [])

  // Fills the offer into the enquiry form.
  const claim = () => {
    claimOffer()
    close()
  }

  return (
    <>
      <button type="button" onClick={open} className="ny-badge" aria-label="New Year offer: flat 30% off on all services">
        <Seal />
      </button>

      <dialog
        ref={dialog}
        aria-labelledby="ny-offer-title"
        className="ny-offer"
        onClick={(e) => e.target === dialog.current && close()}
      >
        <div ref={card} tabIndex={-1} data-tone="dark" className="ny-card outline-none">
          <span aria-hidden="true" className="ny-confetti">
            {CONFETTI.map((style, i) => (
              <i key={i} style={style} />
            ))}
          </span>
          <button type="button" onClick={close} aria-label="Close the New Year offer" className="ny-close">
            <X size={20} aria-hidden="true" />
          </button>
          <p className="ny-card-year" aria-hidden="true">
            {newYear()}
          </p>
          <p className="mt-3 flex items-center justify-center gap-2 text-[0.9375rem] font-medium text-gold">
            <Sparkles size={16} aria-hidden="true" />
            New Year offer
          </p>
          <h2 id="ny-offer-title" className="mt-2 text-[clamp(2rem,1.6rem+2vw,2.75rem)] font-bold leading-[1.05] tracking-[-0.03em]">
            Flat <span className="ny-30">30% off</span>
            <span className="mt-1 block text-[0.55em] font-[560] tracking-[-0.015em] text-ink/90">on all services</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[22rem] text-[0.9375rem] text-muted">
            Websites, custom software, AI and automation, and digital marketing: this New Year, every service is 30% off.
          </p>
          <p className="mx-auto mt-3 text-[0.875rem] font-medium text-gold">
            Ends {OFFER_ENDS} · {daysLeftLabel()}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a href={contactHref} onClick={claim} className="btn btn-primary">
              Claim 30% off
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href={whatsappHref(OFFER_TEXT)} target="_blank" rel="noreferrer" onClick={close} className="btn btn-quiet">
              Ask on WhatsApp
            </a>
          </div>
          <p className="mx-auto mt-5 max-w-[19rem] text-[0.8125rem] text-muted">Happy New Year from the Swan team.</p>
        </div>
      </dialog>
    </>
  )
}
