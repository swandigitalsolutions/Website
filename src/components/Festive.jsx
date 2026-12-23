import { ArrowRight, Check, Clock, Gift } from 'lucide-react'
import { whatsappHref } from '../data/company'
import { OFFER_ENDS, OFFER_TEXT } from '../lib/season'

// The Christmas theme's pieces that live in the page itself. Each carries
// .xmas-only, so it is in every page's HTML but shows only while <html> has
// .is-festive (lib/season.js). The overlay pieces (snow, Santa, the pop-up)
// are in Christmas.jsx. Motion is transform and opacity only, and every loop
// pauses once its part of the page is off screen (Christmas.jsx).
// Styles: index.css, "Christmas theme".

/** String lights hanging under the header. */
export function XmasLights() {
  return (
    <span aria-hidden="true" className="xmas-only xmas-lights">
      <i />
      <i />
      <i />
      <i />
    </span>
  )
}

/** A small Santa hat, worn by the swan in the logo. */
export function XmasHat() {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" className="xmas-only xmas-hat">
      <path d="M6 27 C 9 12, 20 5, 31 8 C 35 10, 37 15, 36 21 L 31 22 C 30 18, 27 15, 23 15 C 18 17, 15 22, 14 27 Z" fill="#d61a24" />
      <path d="M31 8 C 35 10, 37 15, 36 21 L 33.5 21.5 C 33.5 16, 31 12, 27 10 Z" fill="#a50f18" />
      <circle cx="35" cy="23.5" r="4.2" fill="#fff" />
      <rect x="3" y="25" width="16" height="7" rx="3.5" fill="#fff" transform="rotate(-10 11 28)" />
    </svg>
  )
}

const TREE_ICON = (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0">
    <path d="M12 2.5 15 8h-1.6l3.4 5h-1.9l3.6 5.5H5.5L9.1 13H7.2l3.4-5H9z" fill="#2fbf71" />
    <rect x="10.8" y="18.5" width="2.4" height="3" rx="0.6" fill="#a86b3c" />
    <circle cx="12" cy="2.6" r="1.6" fill="#ffd166" />
  </svg>
)

/** Above the hero headline: the greeting and the offer, opening the offer. */
export function XmasHeroPill() {
  return (
    <a href="#christmas" data-xmas-open className="xmas-only xmas-pill">
      {TREE_ICON}
      <span className="font-[620] text-gold">Merry Christmas</span>
      <span aria-hidden="true" className="opacity-40">
        ·
      </span>
      <span>
        <span className="max-sm:hidden">Flat </span>30% off <span className="max-sm:hidden">all </span>services
      </span>
      <ArrowRight size={15} aria-hidden="true" className="shrink-0" />
    </a>
  )
}

// Ornaments hanging into the hero: where (from the left), how far they hang
// on a phone and on wider screens, their size and colour. `wide` ones show
// from 1024px.
const BAUBLES = [
  { x: '4%', len: 64, lenWide: 130, size: 30, sizeWide: 44, color: 'red' },
  { x: '12%', len: 0, lenWide: 220, size: 0, sizeWide: 34, color: 'gold', wide: true },
  { x: '19%', len: 0, lenWide: 96, size: 0, sizeWide: 28, color: 'green', wide: true },
  { x: '81%', len: 0, lenWide: 110, size: 0, sizeWide: 30, color: 'silver', wide: true },
  { x: '88%', len: 0, lenWide: 205, size: 0, sizeWide: 40, color: 'red', wide: true },
  { x: '95%', len: 78, lenWide: 140, size: 26, sizeWide: 34, color: 'gold' },
]
const SHADES = {
  red: ['#ff8a8a', '#d61a24', '#6e0910', '#f5d27a'],
  gold: ['#fff3c4', '#d6aa54', '#74511a', '#ffffff'],
  green: ['#8be8b0', '#1f8a4c', '#0a3a20', '#f5d27a'],
  silver: ['#ffffff', '#b9c3cf', '#56606c', '#d61a24'],
}

function Bauble({ id, color }) {
  const [light, base, dark, band] = SHADES[color]
  return (
    <svg viewBox="0 0 40 50" className="block h-auto w-full">
      <defs>
        <radialGradient id={id} cx="34%" cy="40%" r="72%">
          <stop offset="0" stopColor={light} />
          <stop offset="0.5" stopColor={base} />
          <stop offset="1" stopColor={dark} />
        </radialGradient>
      </defs>
      <circle cx="20" cy="3" r="2.4" fill="none" stroke="#c9a14a" strokeWidth="1.2" />
      <rect x="14.5" y="5" width="11" height="6.5" rx="1.6" fill="#c9a14a" />
      <rect x="14.5" y="9.5" width="11" height="2" fill="#8d6a24" />
      <circle cx="20" cy="30" r="18.5" fill={`url(#${id})`} />
      <path d="M2.6 27 Q 20 34 37.4 27" fill="none" stroke={band} strokeWidth="2" opacity="0.75" />
      <path d="M3.4 34 Q 20 41 36.6 34" fill="none" stroke={band} strokeWidth="1" strokeDasharray="0.1 3.2" strokeLinecap="round" opacity="0.9" />
      <ellipse cx="13" cy="21.5" rx="5" ry="2.8" fill="#fff" opacity="0.5" transform="rotate(-32 13 21.5)" />
    </svg>
  )
}

/** Baubles hanging from the top of the hero, swinging gently. */
export function XmasBaubles() {
  return (
    <div aria-hidden="true" className="xmas-only xmas-baubles">
      {BAUBLES.map((b, i) => (
        <span
          key={i}
          className={`xmas-hang ${b.wide ? 'max-lg:hidden' : ''}`}
          style={{
            left: b.x,
            '--len': `${b.len}px`,
            '--len-wide': `${b.lenWide}px`,
            '--size': `${b.size}px`,
            '--size-wide': `${b.sizeWide}px`,
            '--i': i,
          }}
        >
          <span className="xmas-bauble" style={{ '--sw': `${3.4 + (i % 3) * 0.7}s`, '--sd': `${-i * 0.6}s` }}>
            <span className="xmas-string" />
            <Bauble id={`xmas-ball-${i}`} color={b.color} />
          </span>
        </span>
      ))}
    </div>
  )
}

// Santa's sleigh and his team, as a gold-lit silhouette with a soft glow
// (drawn once; only whole elements move). Faces right, the way it flies.
function SleighArt() {
  return (
    <svg viewBox="-24 26 640 140" className="block h-auto w-full">
      <defs>
        <linearGradient id="xmas-sleigh-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff4cf" />
          <stop offset="1" stopColor="#e2b45c" />
        </linearGradient>
        <filter id="xmas-sleigh-glow" x="-10%" y="-30%" width="120%" height="160%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feColorMatrix in="b" type="matrix" values="1 0 0 0 0  0 0.8 0 0 0  0 0 0.4 0 0  0 0 0 0.8 0" />
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <g id="xmas-deer">
          <path d="M8 36C12 26 30 25 46 26C60 26 68 25 74 30C79 36 76 46 66 50C54 56 30 56 18 52C10 49 6 43 8 36Z" />
          <path d="M64 31C70 22 76 14 82 9L90 13C86 20 80 28 74 38Z" />
          <path d="M80 6C86 3 92 5 95 9L103 15C105 17 103 20 100 20L92 19C88 18 84 15 81 12Z" />
          <path d="M82 7 76 2 81 10Z" />
          <path d="M11 35C6 31 3 30 1 32C4 35 7 37 11 38Z" />
          <g fill="none" stroke="url(#xmas-sleigh-gold)" strokeLinecap="round">
            <path strokeWidth="2.6" d="M84 6C82-2 78-8 72-12M80-2 74-3M77-8 79-15M88 5C90-2 93-8 99-12M91-3 98-4" />
            <path strokeWidth="4.5" d="M66 45C76 48 84 50 96 46M62 48C70 54 78 58 90 60M22 47C12 52 2 54-12 50M18 49C10 56 0 60-10 62" />
          </g>
        </g>
      </defs>
      <g fill="url(#xmas-sleigh-gold)" filter="url(#xmas-sleigh-glow)">
        {/* the reins, from Santa's hands along the team */}
        <path fill="none" stroke="url(#xmas-sleigh-gold)" strokeWidth="1.6" d="M120 104Q192 112 266 106L366 100 466 94 566 88" />
        <g transform="translate(0 80)">
          {/* the sack of gifts */}
          <path d="M26 22C16 6 24-12 42-13C57-13 64 2 58 22Z" />
          <path fill="none" stroke="url(#xmas-sleigh-gold)" strokeWidth="2" d="M36-13C32-21 42-23 46-15" />
          {/* Santa: coat, head, beard, hat and bobble, the arm holding the reins */}
          <path d="M58 26C56 10 64 0 78-1C92-2 100 8 100 26Z" />
          <circle cx="86" cy="-8" r="9" />
          <path d="M92-4C100-2 103 6 98 12C94 8 90 4 88 0Z" />
          <path d="M77-12C78-26 92-32 104-24L108-19C100-24 92-21 94-13Z" />
          <circle cx="109" cy="-18" r="3.6" />
          <path fill="none" stroke="url(#xmas-sleigh-gold)" strokeWidth="4.5" strokeLinecap="round" d="M92 10C104 12 112 16 120 24" />
          {/* the sleigh, its scrollwork and its runner */}
          <path d="M8 50C4 34 4 16 12 6C18 0 28 4 26 12L30 24C60 28 100 30 128 28C146 26 156 14 162 6C168-2 180 2 176 12C172 30 156 50 132 54L30 56C16 56 10 54 8 50Z" />
          <path
            fill="none"
            stroke="#a87a2e"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.8"
            d="M34 44C60 48 100 46 128 40C140 37 148 30 150 24M40 36C44 32 52 32 54 38"
          />
          <path
            fill="none"
            stroke="url(#xmas-sleigh-gold)"
            strokeWidth="3.4"
            strokeLinecap="round"
            d="M14 64C8 66 10 72 18 72L140 72C162 72 178 60 182 44M38 56 36 72M114 54 116 72"
          />
        </g>
        <use href="#xmas-deer" transform="translate(200 74)" />
        <use href="#xmas-deer" transform="translate(300 68)" />
        <use href="#xmas-deer" transform="translate(400 62)" />
        <use href="#xmas-deer" transform="translate(500 56)" />
      </g>
      {/* Rudolph's nose */}
      <circle cx="603" cy="73" r="7" fill="#ff3b3b" opacity="0.35" />
      <circle cx="603" cy="73" r="3.2" fill="#ff5a4a" />
    </svg>
  )
}

// The gifts Santa throws on each pass: box, lid, ribbon, and when in the pass
// (a share of the flight's cycle) each one leaves the sleigh.
const GIFTS = [
  { box: '#d61a24', lid: '#b3121b', ribbon: '#f1cf7a', at: 0.2 },
  { box: '#1f8a4c', lid: '#17713f', ribbon: '#f4f8ff', at: 0.31 },
  { box: '#d6aa54', lid: '#b98a35', ribbon: '#b3121b', at: 0.42 },
]

function GiftBox({ box, lid, ribbon }) {
  return (
    <svg viewBox="0 0 24 24" className="block h-auto w-full">
      <rect x="3.5" y="9" width="17" height="13" rx="1.5" fill={box} />
      <rect x="2" y="6.5" width="20" height="4" rx="1" fill={lid} />
      <rect x="10.5" y="6.5" width="3" height="15.5" fill={ribbon} />
      <path d="M12 6.5C8.5 1.5 4.5 4 8 6.5ZM12 6.5C15.5 1.5 19.5 4 16 6.5Z" fill="none" stroke={ribbon} strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  )
}

/** Santa's sleigh crossing the hero sky, tossing gifts as it goes. */
export function XmasSleigh() {
  return (
    <div aria-hidden="true" className="xmas-only xmas-sky">
      <div className="xmas-flight">
        <span className="xmas-team">
          <span className="xmas-trail">
            {[-8, 4, -3, 7, -6].map((y, i) => (
              <i key={i} style={{ '--i': i, '--y': `${y}px` }} />
            ))}
          </span>
          <SleighArt />
        </span>
        {GIFTS.map((g, i) => (
          <span key={i} className="xmas-gift" style={{ '--at': g.at, '--spin': `${i % 2 ? -1 : 1}` }}>
            <GiftBox {...g} />
          </span>
        ))}
      </div>
    </div>
  )
}

// Snowfall in the hero: soft round flakes, every fifth one a six-armed
// snowflake (fewer on a phone, index.css). Placed by a fixed seed, so every
// build writes the same page.
const FLAKES = (() => {
  let seed = 7
  const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  return Array.from({ length: 30 }, () => ({
    '--x': `${(r() * 100).toFixed(1)}%`,
    '--s': `${(2.5 + r() * 3.5).toFixed(1)}px`,
    '--o': (0.35 + r() * 0.4).toFixed(2),
    '--t': `${(11 + r() * 10).toFixed(1)}s`,
    '--d': `${(-r() * 21).toFixed(1)}s`,
  }))
})()

/** Snow falling through the hero, onto the snowbank. */
export function XmasSnow() {
  return (
    <div aria-hidden="true" className="xmas-only xmas-snow">
      {FLAKES.map((style, i) => (
        <i key={i} style={style} />
      ))}
    </div>
  )
}

/** Snow lying along the bottom of the hero. */
export function XmasSnowbank() {
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 60" preserveAspectRatio="none" className="xmas-only xmas-snowbank">
      <defs>
        <linearGradient id="xmas-snowbank" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#dfe8f5" />
        </linearGradient>
      </defs>
      <path
        d="M0 60V36C80 22 150 40 240 31S400 14 490 27 650 45 735 32 890 13 975 26 1130 44 1215 30 1360 17 1440 31V60Z"
        fill="url(#xmas-snowbank)"
      />
      <path d="M0 60V46C120 38 220 50 340 44S560 36 700 45 940 52 1080 43 1320 38 1440 46V60Z" fill="#c9d6e8" opacity="0.55" />
    </svg>
  )
}

// The tree is a real photograph: "Sparkling Christmas tree at night" by
// Rino Adamo, pexels.com/photo/35061584 (Pexels licence, free to use). The
// 3643px original, its black night made transparent, is cut to 640-1920px
// AVIF and WebP in public/xmas, so each screen downloads only the size it
// shows. Being lazy inside .xmas-only, it
// is never fetched outside the season.
const TREE_WIDTHS = [640, 960, 1280, 1920]
const treeSrcset = (type) => TREE_WIDTHS.map((w) => `/xmas/christmas-tree-${w}.${type} ${w}w`).join(', ')
const TREE_SIZES = '(min-width: 1024px) 30rem, 20rem'

// Glints over the brightest bulbs, as a share of the photo's width and height.
const GLINTS = [
  [52.5, 21.8], [48.8, 36.1], [43.8, 44.8], [62.5, 48.1], [40.4, 54.9], [53.8, 54.3], [77.9, 67.2], [42.9, 70.4],
]

/** The real tree, its star glowing and a few lights catching. */
function XmasScene() {
  return (
    <div aria-hidden="true" className="xmas-scene">
      <picture>
        <source type="image/avif" srcSet={treeSrcset('avif')} sizes={TREE_SIZES} />
        <img
          src="/xmas/christmas-tree-960.webp"
          srcSet={treeSrcset('webp')}
          sizes={TREE_SIZES}
          width="3643"
          height="5082"
          alt=""
          loading="lazy"
          decoding="async"
          className="xmas-tree"
        />
      </picture>
      <span className="xmas-star-glow" />
      {GLINTS.map(([x, y], i) => (
        <span
          key={i}
          className="xmas-glint"
          style={{ left: `${x}%`, top: `${y}%`, '--d': `${-i * 0.7}s`, '--t': `${2.6 + (i % 3) * 0.8}s` }}
        />
      ))}
    </div>
  )
}

const INCLUDED = ['Website development', 'Custom software and ERP', 'AI solutions and automation', 'Digital marketing and SEO']

/** The Christmas offer, as a section of the home page. */
export function ChristmasOffer() {
  return (
    <section id="christmas" data-tone="dark" aria-labelledby="christmas-title" className="xmas-only xmas-band panel band overflow-hidden">
      <div aria-hidden="true" className="xmas-band-glow" />
      <div className="shell relative grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="kicker flex items-center gap-2 text-gold">
            <Gift size={16} aria-hidden="true" />
            Christmas offer
          </p>
          <h2 id="christmas-title" data-split className="mt-4 text-title">
            <span className="block">
              Flat <span className="xmas-30">30% off</span>
            </span>
            <span className="tone-2 block">every service this season</span>
          </h2>
          <p data-in className="mt-5 max-w-[36rem] text-lead text-muted">
            Start the new year with a new website, software, AI tools or a marketing plan. Every service is 30% off when you
            enquire by {OFFER_ENDS}.
          </p>
          <ul data-stagger className="mt-7 grid max-w-[36rem] gap-3 sm:grid-cols-2">
            {INCLUDED.map((s) => (
              <li key={s} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red text-white">
                  <Check size={14} strokeWidth={3} aria-hidden="true" />
                </span>
                <span className="text-[0.9375rem] font-[560]">{s}</span>
              </li>
            ))}
          </ul>
          <div data-in className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#contact" data-xmas-claim className="btn btn-primary">
              Claim 30% off
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href={whatsappHref(OFFER_TEXT)} target="_blank" rel="noreferrer" className="btn btn-quiet">
              Ask on WhatsApp
            </a>
          </div>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-2 text-[0.9375rem] text-ink">
            <Clock size={16} aria-hidden="true" className="text-gold" />
            <span>
              Offer ends {OFFER_ENDS}
              <span data-xmas-days className="text-gold" />
            </span>
          </p>
        </div>
        <div className="lg:col-span-5">
          <XmasScene />
        </div>
      </div>
    </section>
  )
}

/** A line of season's greetings, in the footer. */
export function XmasGreeting() {
  return (
    <p className="xmas-only mt-5 flex max-w-[22rem] items-start gap-2.5 text-[0.9375rem] text-ink">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0">
        <path d="M12 13C8 13 4 10 3 6c3 0 4 1 5 2 0-2 1-4 3-5 0 3 1 6 1 10Z" fill="#1f8a4c" />
        <path d="M12 13c4 0 8-3 9-7-3 0-4 1-5 2 0-2-1-4-3-5 0 3-1 6-1 10Z" fill="#2a9d5c" />
        <circle cx="10" cy="15.5" r="2.6" fill="#d61a24" />
        <circle cx="14.5" cy="15.5" r="2.6" fill="#e8343e" />
        <circle cx="12.2" cy="19.2" r="2.6" fill="#b3121b" />
      </svg>
      <span>
        <span className="font-[620] text-gold">Merry Christmas</span> and a happy New Year from all of us at Swan.
      </span>
    </p>
  )
}
