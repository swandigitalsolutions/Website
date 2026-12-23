import { useEffect, useRef } from 'react'
import { ArrowRight, Gift, X } from 'lucide-react'
import { whatsappHref } from '../data/company'
import { OFFER_ENDS, OFFER_TEXT, claimOffer, daysLeftLabel } from '../lib/season'

// The Christmas layer: a small Santa in the corner and the 30% offer pop-up.
// It is rendered on top of the page in season only (lib/season.js,
// motion/start.js startChristmas) and never changes the page under it:
// nothing moves but by transform. (The snow falls in the hero only, see
// Festive.jsx: over the whole site it kept every frame redrawing.) It also runs the theme's pieces in the page (Festive.jsx): the
// offer buttons, the days left, and pausing their loops off screen.
// Styles: index.css, "Christmas layer" and "Christmas theme".

const OFFER = OFFER_TEXT
const SEEN = 'sds_xmas_offer_seen' // the pop-up opens by itself once a visit

/** A flat, friendly Santa: hat, face, beard. */
function Santa({ className = '' }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      {/* hat */}
      <path d="M30 47 Q 36 14 70 12 Q 98 13 106 42 L 97 45 Q 92 31 80 28 Q 89 37 90 47 Z" fill="#d61a24" />
      <path d="M70 12 Q 98 13 106 42 L 101 43 Q 95 22 70 16 Z" fill="#b3121b" />
      <circle cx="104" cy="46" r="7.5" fill="#fff" />
      {/* face */}
      <circle cx="60" cy="62" r="25" fill="#f7c9a6" />
      <circle cx="45" cy="66" r="5" fill="#f29486" opacity="0.6" />
      <circle cx="75" cy="66" r="5" fill="#f29486" opacity="0.6" />
      <path d="M46 58 q4 -4.5 8 0 M66 58 q4 -4.5 8 0" fill="none" stroke="#3a2418" strokeWidth="2.6" strokeLinecap="round" />
      {/* beard and moustache */}
      <path
        d="M33 62 C 30 92, 46 110, 60 110 C 74 110, 90 92, 87 62 C 80 76, 70 79, 60 78 C 50 79, 40 76, 33 62 Z"
        fill="#fff"
      />
      <path d="M60 74 C 52 66, 40 70, 41 77 C 48 80, 55 78, 60 74 C 65 78, 72 80, 79 77 C 80 70, 68 66, 60 74 Z" fill="#eeeae6" />
      <circle cx="60" cy="69" r="5" fill="#e8897a" />
      {/* fur brim */}
      <rect x="27" y="41" width="66" height="14" rx="7" fill="#fff" />
    </svg>
  )
}

export default function Christmas() {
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
    const timer = setTimeout(open, 5000)
    return () => clearTimeout(timer)
  }, [])

  // The theme's pieces in the page (Festive.jsx). Their links work without
  // this (they go to the offer or the form); here they open the pop-up or
  // fill the offer into the form.
  useEffect(() => {
    const onClick = (e) => {
      const opener = e.target.closest?.('[data-xmas-open]')
      if (opener) {
        e.preventDefault()
        open()
      } else if (e.target.closest?.('[data-xmas-claim]')) claimOffer()
    }
    document.addEventListener('click', onClick)
    const days = ` · ${daysLeftLabel()}`
    document.querySelectorAll('[data-xmas-days]').forEach((el) => {
      el.textContent = days
    })
    // Ornaments, lights and the tree stop moving while off screen.
    const away = new IntersectionObserver((entries) =>
      entries.forEach((e) => e.target.classList.toggle('is-away', !e.isIntersecting)),
    )
    document.querySelectorAll('.xmas-baubles, .xmas-scene').forEach((el) => away.observe(el))
    return () => {
      document.removeEventListener('click', onClick)
      away.disconnect()
    }
  }, [])

  // Fills the offer into the enquiry form.
  const claim = () => {
    claimOffer()
    close()
  }

  return (
    <>
      <button type="button" onClick={open} className="xmas-santa" aria-label="Christmas offer: flat 30% off on all services">
        <Santa className="h-full w-full" />
        <span aria-hidden="true" className="xmas-tag">
          30% off
        </span>
      </button>

      <dialog
        ref={dialog}
        aria-labelledby="xmas-title"
        className="xmas-offer"
        onClick={(e) => e.target === dialog.current && close()}
      >
        <div ref={card} tabIndex={-1} data-tone="dark" className="xmas-card outline-none">
          <button type="button" onClick={close} aria-label="Close the Christmas offer" className="xmas-close">
            <X size={20} aria-hidden="true" />
          </button>
          <Santa className="xmas-card-santa" />
          <p className="flex items-center justify-center gap-2 text-[0.875rem] font-medium uppercase tracking-[0.18em] text-gold">
            <Gift size={16} aria-hidden="true" />
            Christmas offer
          </p>
          <h2 id="xmas-title" className="mt-3 text-[clamp(2rem,1.6rem+2vw,2.75rem)] font-bold leading-[1.05] tracking-[-0.03em]">
            Flat <span className="xmas-30">30% off</span>
            <span className="mt-1 block text-[0.55em] font-[560] tracking-[-0.015em] text-ink/90">on all services</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[22rem] text-[0.9375rem] text-muted">
            Websites, custom software, AI and automation, and digital marketing: this Christmas, every service is 30% off.
          </p>
          <p className="mx-auto mt-3 text-[0.875rem] font-medium text-gold">
            Ends {OFFER_ENDS} · {daysLeftLabel()}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a href={contactHref} onClick={claim} className="btn btn-primary">
              Claim 30% off
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href={whatsappHref(OFFER)} target="_blank" rel="noreferrer" onClick={close} className="btn btn-quiet">
              Ask on WhatsApp
            </a>
          </div>
          <p className="mx-auto mt-5 max-w-[19rem] text-[0.8125rem] text-muted">Merry Christmas and a happy New Year from the Swan team.</p>
        </div>
      </dialog>
    </>
  )
}
