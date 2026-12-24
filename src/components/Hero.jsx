import { ArrowRight, Bot, Code2, Megaphone, MonitorSmartphone } from 'lucide-react'
import { PROJECTS } from '../data/projects'
import { XmasBaubles, XmasHeroPill, XmasSleigh, XmasSnow, XmasSnowbank } from './Festive'

// One tap from the hero to the enquiry form with the service already chosen
// (src/motion/hero-type.js hands the choice to EnquiryForm).
const NEEDS = [
  { label: 'A new website', service: 'Website Development', Icon: MonitorSmartphone },
  { label: 'Custom software', service: 'Software Development', Icon: Code2 },
  { label: 'AI and automation', service: 'AI Solutions & Automation', Icon: Bot },
  { label: 'More customers online', service: 'Digital Marketing', Icon: Megaphone },
]

/** One word of the headline, rising into place in turn (`n` is its order). */
function W({ n, children }) {
  return (
    <span className="rw" style={{ '--w': n }}>
      {children}
    </span>
  )
}

/** "digital", being selected in a design tool: a frame drags itself around it. */
function Selected({ children }) {
  return (
    <span className="ht-select">
      {children}
      <span aria-hidden="true" className="ht-frame">
        <span className="ht-box">
          <i />
          <i />
          <i />
          <i />
        </span>
        <span className="ht-track">
          <svg className="ht-cursor" viewBox="0 0 24 24" fill="#fff" stroke="#000" strokeWidth="1.4" strokeLinejoin="round">
            <path d="M4 2.5 19.5 12l-7 1.6L9 20.5 4 2.5Z" />
          </svg>
        </span>
      </span>
    </span>
  )
}

/** "experiences", filled with pixels that settle into a gradient (hero-type.js). */
function Pixels({ children }) {
  return (
    <span className="ht-pixels rw" style={{ '--w': 2 }} data-pixels>
      {children}
    </span>
  )
}

/** "forward", in 3D: its depth turns away from the pointer (hero-type.js). */
function Depth({ children }) {
  return (
    <span className="ht-depth" data-depth>
      {/* The depth is drawn from data-text by CSS, so the word is in the page once. */}
      <span className="ht-depth-in" data-text={children}>
        <span className="ht-depth-face">{children}</span>
      </span>
    </span>
  )
}

/** Opening screen: the headline is the show, then the quickest way to start. */
export default function Hero() {
  return (
    <section id="top" data-tone="dark" className="relative flex min-h-svh flex-col overflow-hidden bg-night text-center">
      <div aria-hidden="true" className="glow -right-[14rem] top-[6%] md:-right-[10rem]" />
      <div aria-hidden="true" className="glow -bottom-[20rem] -left-[14rem] [animation-delay:-9s]" />
      <XmasSleigh />
      <XmasBaubles />

      <div className="shell relative flex flex-1 flex-col items-center justify-center pb-16 pt-32 md:pb-20">
        <XmasHeroPill />
        <p className="hero-rise kicker" style={{ '--i': 0 }}>
          Website design & software company in Devanahalli, Bengaluru
        </p>
        {/* Word by word: each rises in turn, and the three special words play
            their effect as they land (timings in index.css, .rw and .ht-*). */}
        <h1 className="hero-type mt-6 text-display">
          <span className="md:block">
            <W n={0}>Engineering</W>{' '}
            <W n={1}>
              <Selected>digital</Selected>
            </W>
          </span>{' '}
          <span className="md:block">
            <Pixels>experiences</Pixels> <W n={3}>that</W> <W n={4}>move</W>
          </span>{' '}
          <span className="md:block">
            <W n={5}>businesses</W> <Depth>forward</Depth>
          </span>
        </h1>
        <p className="hero-rise mt-7 max-w-[38rem] text-lead text-muted" style={{ '--i': 2 }}>
          We design and develop exceptional websites, custom software and intelligent digital solutions that help
          businesses operate smarter, grow faster and stand apart.
        </p>
        <div className="hero-rise mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row" style={{ '--i': 3 }}>
          <a href="#contact" className="btn btn-primary">
            Start a Project
            <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a href="#services" className="btn btn-quiet">
            Explore Our Capabilities
          </a>
        </div>

        <nav aria-label="What do you need?" className="hero-rise mt-10 w-full" style={{ '--i': 4 }}>
          <p className="text-[0.9375rem] font-medium text-muted">What do you need?</p>
          <ul className="mx-auto mt-3 flex max-w-[60rem] flex-wrap justify-center gap-2">
            {NEEDS.map(({ label, service, Icon }) => (
              <li key={service}>
                <a href="#contact" data-hero-need={service} className="need-chip">
                  <Icon size={17} aria-hidden="true" className="text-red" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hero-rise mt-12 w-full" style={{ '--i': 5 }}>
          <p className="text-[0.9375rem] font-medium text-muted">Trusted by growing businesses</p>
          <ul className="mx-auto mt-4 flex max-w-[52rem] flex-wrap items-center justify-center gap-x-8 gap-y-2 sm:gap-x-12">
            {PROJECTS.map((p) => (
              <li key={p.title} className="text-[1.0625rem] font-bold tracking-[-0.01em] text-ink/80 sm:text-xl">
                {p.title.replace(' Dance Club', '').replace(' Family Restaurant', '')}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <XmasSnow />
      <XmasSnowbank />
    </section>
  )
}
