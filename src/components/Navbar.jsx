import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { COMPANY, whatsappHref } from '../data/company'
import { CrownGlint, FestiveLights } from './Festive'

const LINKS = [
  { label: 'Home', id: 'top' },
  { label: 'About', id: 'about' },
  { label: 'Services', id: 'services' },
  { label: 'Our Work', id: 'work' },
  { label: 'Our Process', id: 'process' },
  { label: 'Contact', id: 'contact' },
]
const ALL_IDS = LINKS.map((l) => l.id)

/**
 * `localIds`: sections that exist on this page. Other links go to the home
 * page. The bar takes its colours from the `data-tone` of the section beneath
 * it and stays transparent until the page is scrolled. A red line under
 * it shows how far the page has been read.
 */
export default function Navbar({ localIds = ALL_IDS }) {
  const [scrolled, setScrolled] = useState(false)
  const [tone, setTone] = useState('dark')
  const [active, setActive] = useState(localIds === ALL_IDS ? 'top' : '')
  const menu = useRef(null)

  const hrefFor = (id) => {
    if (id === 'top' && !localIds.includes('services')) return '/'
    return localIds.includes(id) ? `#${id}` : `/#${id}`
  }

  useEffect(() => {
    const sections = [...document.querySelectorAll('[data-tone][id]')]
    // One thin line behind the bar decides its colours, one mid-screen line
    // decides the active link.
    const toneWatch = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setTone(e.target.dataset.tone)),
      { rootMargin: '-36px 0px -100% 0px' },
    )
    const activeWatch = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.dataset.nav || e.target.id)),
      { rootMargin: '-45% 0px -55% 0px' },
    )
    sections.forEach((el) => {
      toneWatch.observe(el)
      activeWatch.observe(el)
    })
    const sentinel = document.getElementById('scroll-sentinel')
    const scrollWatch = new IntersectionObserver(([e]) => setScrolled(!e.isIntersecting))
    if (sentinel) scrollWatch.observe(sentinel)
    return () => [toneWatch, activeWatch, scrollWatch].forEach((o) => o.disconnect())
  }, [])

  const closeMenu = () => menu.current?.close()
  const surface = !scrolled
    ? 'border-transparent'
    : tone === 'dark'
      ? 'border-line/10 bg-night/95'
      : 'border-line/10 bg-paper/95'

  return (
    <>
      <span id="scroll-sentinel" aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-6 w-px" />
      <header
        data-tone={tone}
        className={`fixed inset-x-0 top-0 z-50 border-b text-ink transition-[background-color,border-color,color] duration-500 ${surface}`}
      >
        <span aria-hidden="true" className="progress absolute inset-x-0 -bottom-px h-[2px] bg-red" />
        <FestiveLights />
        <div className="shell flex h-[4.25rem] items-center justify-between gap-3 sm:gap-6">
          <Brand href={localIds.includes('services') ? '#top' : '/'} />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-7 xl:gap-9">
              {LINKS.map((l) => {
                const on = active === l.id
                return (
                  <li key={l.id}>
                    <a
                      href={hrefFor(l.id)}
                      aria-current={on ? 'true' : undefined}
                      className="group relative inline-flex min-h-[2.75rem] items-center text-[0.9375rem] font-medium"
                    >
                      {l.label}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 bottom-2 h-px origin-left bg-current transition-transform duration-500 ease-glide ${
                          on ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                      />
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <a href={hrefFor('contact')} className="btn btn-light !min-h-[2.75rem] whitespace-nowrap !px-4 text-[0.9375rem] sm:!px-5">
              Start a project
            </a>
            <button
              type="button"
              onClick={() => menu.current?.showModal()}
              aria-label="Open menu"
              aria-haspopup="dialog"
              className="-mr-2 inline-flex h-11 w-11 items-center justify-center lg:hidden"
            >
              <Menu size={24} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={menu}
        data-tone="dark"
        aria-label="Menu"
        className="menu m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-night text-ink"
      >
        <div className="shell flex min-h-full flex-col pb-8">
          <div className="flex h-[4.25rem] shrink-0 items-center justify-between">
            <Brand href={localIds.includes('services') ? '#top' : '/'} onClick={closeMenu} />
            <button type="button" onClick={closeMenu} aria-label="Close menu" className="-mr-2 inline-flex h-11 w-11 items-center justify-center">
              <X size={26} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Mobile" className="my-auto py-6">
            <ul>
              {LINKS.map((l) => (
                <li key={l.id} className="border-b border-line/15">
                  <a href={hrefFor(l.id)} onClick={closeMenu} className="block py-3.5 text-heading font-medium [font-stretch:112%]">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="grid gap-1 text-muted">
            <a href={COMPANY.phoneHref} className="inline-flex min-h-[2.75rem] items-center">{COMPANY.phone}</a>
            <a href={COMPANY.emailHref} className="inline-flex min-h-[2.75rem] items-center">{COMPANY.email}</a>
            <a href={whatsappHref()} target="_blank" rel="noreferrer" className="inline-flex min-h-[2.75rem] items-center">
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </dialog>
    </>
  )
}

export function Brand({ href = '/', ...rest }) {
  return (
    <a href={href} {...rest} className="brand flex min-h-[2.75rem] shrink-0 items-center gap-2.5 sm:gap-3">
      {/* The Swan wordmark: white on dark surfaces, black on light ones (index.css). */}
      <span className="relative shrink-0">
        <img src="/swan-logo-light.webp" alt="Swan" width="480" height="317" className="brand-on-dark h-11 w-auto sm:h-14" />
        <img src="/swan-logo-dark.webp" alt="" width="480" height="317" className="brand-on-light h-11 w-auto sm:h-14" />
        {/* in season a glint catches on the swan's crown */}
        <CrownGlint />
      </span>
      <span className="border-l border-line/30 pl-2.5 max-[399px]:hidden text-[0.5625rem] font-medium uppercase leading-[1.35] tracking-[0.14em] opacity-80 sm:pl-3 sm:text-[0.625rem] sm:tracking-[0.2em]">
        Digital
        <br />
        Solutions
      </span>
      <span className="sr-only">, home</span>
    </a>
  )
}
