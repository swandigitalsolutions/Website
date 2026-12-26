import { ArrowRight, Check, Clock, Sparkles } from 'lucide-react'
import { whatsappHref } from '../data/company'
import { OFFER_ENDS, OFFER_TEXT, newYear } from '../lib/season'

// The New Year theme's pieces that live in the page itself. Each carries
// .festive-only, so it is in every page's HTML but shows only while <html> has
// .is-festive (lib/season.js). NewYear.jsx brings them to life (the fireworks,
// the countdown, the days left) and holds the overlay: the corner badge and
// the offer pop-up. Motion is transform and opacity only, and every loop
// pauses once its part of the page is off screen.
// Styles: index.css, "New Year theme".

/** The year being welcomed. Written at build time, kept right by NewYear.jsx. */
function Year() {
  return <span data-ny-year>{newYear()}</span>
}

/** Warm string lights hanging under the header. */
export function FestiveLights() {
  return (
    <span aria-hidden="true" className="festive-only ny-lights">
      <i />
      <i />
      <i />
    </span>
  )
}

/** A glint that catches on the swan's crown in the logo. */
export function CrownGlint() {
  return <span aria-hidden="true" className="festive-only ny-crown" />
}

/** The night sky the fireworks are drawn on (motion/fireworks.js). */
export function FireworksSky() {
  return <canvas aria-hidden="true" data-ny-sky className="festive-only ny-sky" />
}

const UNITS = ['Days', 'Hours', 'Mins', 'Secs']

/** Above the hero headline: the countdown, and the offer under it. At midnight
 *  its four tiles turn over to the four digits of the new year. */
export function HeroNewYear() {
  return (
    <div className="festive-only ny-hero">
      <p className="sr-only">
        Happy New Year <Year /> from Swan Digital Solutions.
      </p>
      <div aria-hidden="true" data-ny-countdown className="ny-count">
        <p className="ny-count-title">
          <span data-ny-title>Counting down to</span> <Year />
        </p>
        <div className="ny-tiles">
          {UNITS.map((unit) => (
            <span key={unit} className="ny-tile">
              <span className="ny-num">
                <b data-ny-part />
              </span>
              <small>{unit}</small>
            </span>
          ))}
        </div>
      </div>
      <a href="#new-year" data-offer-open className="ny-pill">
        <Sparkles size={16} aria-hidden="true" className="shrink-0 text-gold" />
        <span className="font-[620] text-gold">New Year offer</span>
        <span aria-hidden="true" className="opacity-40">
          ·
        </span>
        <span>
          <span className="max-sm:hidden">Flat </span>30% off <span className="max-sm:hidden">all </span>services
        </span>
        <ArrowRight size={15} aria-hidden="true" className="shrink-0" />
      </a>
    </div>
  )
}

// Bengaluru at midnight, along the bottom of the hero: towers either side of a
// Vidhana Soudha-like dome, with some windows lit. Placed by a fixed seed, so
// every build writes the same page.
const CITY = (() => {
  let seed = 11
  const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const W = 1920
  const H = 150
  const layer = (min, max, skipDome) => {
    let walls = ''
    const lit = ['', '']
    for (let x = 0; x < W; ) {
      const w = Math.round(26 + r() * 44)
      const h = Math.round(min + r() * (max - min))
      const clear = skipDome && x + w > 800 && x < 1120
      if (!clear) {
        walls += `M${x} ${H}v-${h}h${w}v${h}z`
        if (r() < 0.3) walls += `M${x + (w >> 1)} ${H - h}v-${Math.round(8 + r() * 14)}h1.5v22z` // a mast
        if (skipDome)
          for (let wy = H - h + 8; wy < H - 8; wy += 9)
            for (let wx = x + 6; wx < x + w - 6; wx += 8) if (r() < 0.26) lit[r() < 0.3 ? 1 : 0] += `M${wx} ${wy}h3v4h-3z`
      }
      x += w + (skipDome ? Math.round(r() * 7) : 0)
    }
    return { walls, lit }
  }
  return { back: layer(48, 112, false).walls, front: layer(26, 88, true) }
})()
// The Vidhana Soudha: its wings, pillared front, four small domes and the big one.
const DOME =
  'M812 150V104h96V94h104v10h96v46zM924 94V80h72v14zM930 80C930 56 944 46 957 43L960 28 963 43C976 46 990 56 990 80zM820 104c0-11 6-16 13-18l1-6 1 6c7 2 13 7 13 18zM872 104c0-11 6-16 13-18l1-6 1 6c7 2 13 7 13 18zM1020 104c0-11 6-16 13-18l1-6 1 6c7 2 13 7 13 18zM1072 104c0-11 6-16 13-18l1-6 1 6c7 2 13 7 13 18z'
const PILLARS = Array.from({ length: 12 }, (_, i) => `M${913 + i * 8.2} 102h3.4v34h-3.4z`).join('')
const ARCHES = Array.from({ length: 9 }, (_, i) => `M${820 + i * 10} 114h4v7h-4zM${820 + i * 10} 130h4v7h-4zM${1016 + i * 10} 114h4v7h-4zM${1016 + i * 10} 130h4v7h-4z`).join('')

/** The city under the fireworks. */
export function Skyline() {
  const frame = { viewBox: '0 0 1920 150', preserveAspectRatio: 'xMidYMax slice' }
  return (
    <div aria-hidden="true" className="festive-only ny-city">
      <span className="ny-horizon" />
      <svg {...frame}>
        <path d={CITY.back} fill="#17120f" />
        <path d={CITY.front.walls} fill="#0a0909" />
        <path d={DOME} fill="#1d1611" />
        <path d={PILLARS + ARCHES} fill="#ffcf7a" opacity="0.75" />
        <path d={CITY.front.lit[0]} fill="#ffc56b" opacity="0.55" />
      </svg>
      {/* a few windows go on and off, on their own layer so nothing repaints */}
      <svg {...frame} className="ny-windows">
        <path d={CITY.front.lit[1]} fill="#ffe2a6" />
      </svg>
    </div>
  )
}

const TICKS = Array.from({ length: 60 }, (_, i) => i)
const RAYS = Array.from({ length: 48 }, (_, i) => i)

/** Midnight: a clock's hands sweep to twelve, light bursts from behind it and
 *  the last digit of the year rolls over. Plays once, as it comes into view. */
function Midnight() {
  const next = newYear()
  const now = [...String(next)]
  const before = [...String(next - 1)]
  return (
    <div aria-hidden="true" data-in="midnight" className="ny-scene">
      <svg viewBox="-200 -200 400 400" className="ny-rays">
        {RAYS.map((i) => {
          const far = [196, 158, 178, 148][i % 4]
          return (
            <g key={i} transform={`rotate(${i * 7.5})`}>
              <path d={`M0 -132V-${far}`} stroke={i % 4 === 2 ? '#ff6a4e' : '#ffd166'} strokeWidth={i % 2 ? 1.4 : 2.4} strokeLinecap="round" opacity={i % 2 ? 0.55 : 0.9} />
              <circle cy={-far} r={i % 4 ? 1.8 : 3} fill="#fff3d6" />
            </g>
          )
        })}
      </svg>
      <span className="ny-halo" />
      <svg viewBox="-130 -130 260 260" className="ny-dial">
        <defs>
          <linearGradient id="ny-rim" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff0c2" />
            <stop offset="0.45" stopColor="#d6aa54" />
            <stop offset="1" stopColor="#7d5a20" />
          </linearGradient>
          <radialGradient id="ny-face" cy="35%">
            <stop offset="0" stopColor="#2a1712" />
            <stop offset="1" stopColor="#0b0909" />
          </radialGradient>
        </defs>
        <circle r="124" fill="url(#ny-face)" stroke="url(#ny-rim)" strokeWidth="5" />
        <circle r="115" fill="none" stroke="#d6aa54" strokeWidth="0.8" opacity="0.5" />
        {TICKS.map((i) => (
          <path
            key={i}
            d={`M0 -${i % 5 ? 108 : 100}V-111`}
            transform={`rotate(${i * 6})`}
            stroke={i === 0 ? '#ff5a4e' : '#f1cf7a'}
            strokeWidth={i % 5 ? 0.9 : 3}
            strokeLinecap="round"
            opacity={i % 5 ? 0.5 : 1}
          />
        ))}
      </svg>
      <span className="ny-hand ny-hour" />
      <span className="ny-hand ny-minute" />
      <span className="ny-pin" />
      <span className="ny-year">
        {now.map((digit, i) => (
          <span key={i} className="ny-roll">
            {/* the old digit sits over the new one and rolls away */}
            <span data-ny-digit={i}>
              <b>{before[i]}</b>
              <b>{digit}</b>
            </span>
          </span>
        ))}
      </span>
      {[
        [12, 20], [86, 14], [94, 62], [5, 66], [72, 96],
      ].map(([x, y], i) => (
        <span key={i} className="ny-glint" style={{ left: `${x}%`, top: `${y}%`, '--d': `${-i * 1.1}s` }} />
      ))}
    </div>
  )
}

const INCLUDED = ['Website development', 'Custom software and ERP', 'AI solutions and automation', 'Digital marketing and SEO']

/** The New Year offer, as a section of the home page. */
export function NewYearOffer() {
  return (
    <section id="new-year" data-tone="dark" aria-labelledby="new-year-title" className="festive-only ny-band panel band overflow-hidden">
      <div className="shell relative grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="kicker flex items-center gap-2">
            <Sparkles size={16} aria-hidden="true" />
            New Year offer
          </p>
          <h2 id="new-year-title" data-split className="mt-4 text-title">
            <span className="block">
              Flat <span className="ny-30">30% off</span>
            </span>
            <span className="tone-2 block">on every service</span>
          </h2>
          <p data-in className="mt-5 max-w-[36rem] text-lead text-muted">
            Start <Year /> with a new website, software, AI tools or a marketing plan. Every service is 30% off when you
            enquire by {OFFER_ENDS}.
          </p>
          <ul data-stagger className="mt-7 grid max-w-[36rem] gap-3 sm:grid-cols-2">
            {INCLUDED.map((s) => (
              <li key={s} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
                <span className="avatar flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold text-night">
                  <Check size={14} strokeWidth={3} aria-hidden="true" />
                </span>
                <span className="text-[0.9375rem] font-[560]">{s}</span>
              </li>
            ))}
          </ul>
          <div data-in className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#contact" data-offer-claim className="btn btn-primary">
              Claim 30% off
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href={whatsappHref(OFFER_TEXT)} target="_blank" rel="noreferrer" className="btn btn-quiet">
              Ask on WhatsApp
            </a>
          </div>
          <p data-in className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-2 text-[0.9375rem] text-ink">
            <Clock size={16} aria-hidden="true" className="text-gold" />
            <span>
              Offer ends {OFFER_ENDS}
              <span data-offer-days className="text-gold" />
            </span>
          </p>
        </div>
        <div className="lg:col-span-5">
          <Midnight />
        </div>
      </div>
    </section>
  )
}

/** A line of New Year greetings, in the footer. */
export function FestiveGreeting() {
  return (
    <p className="festive-only mt-5 flex max-w-[22rem] items-start gap-2.5 text-[0.9375rem] text-ink">
      <Sparkles size={18} aria-hidden="true" className="mt-1 shrink-0 text-gold" />
      <span>
        <span className="font-[620] text-gold">
          Happy New Year <Year />
        </span>{' '}
        from all of us at Swan.
      </span>
    </p>
  )
}
