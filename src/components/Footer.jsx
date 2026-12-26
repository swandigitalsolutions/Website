import { COMPANY, whatsappHref } from '../data/company'
import { PUBLISHED_LIST } from '../data/service-list'
import { Brand } from './Navbar'
import { FestiveGreeting } from './Festive'
import QuickContact from './QuickContact'

const COLUMNS = [
  { title: 'Services', links: PUBLISHED_LIST.map((s) => ({ label: s.name, href: `/services/${s.slug}/` })) },
  {
    title: 'Company',
    links: [
      { label: 'Our work', href: '/#work' },
      { label: 'About', href: '/#about' },
      { label: 'Our process', href: '/#process' },
      { label: 'Team', href: '/#team' },
      { label: 'Internships', href: '/#internships' },
    ],
  },
  {
    title: 'Contact',
    links: [
      { label: COMPANY.phone, href: COMPANY.phoneHref },
      { label: COMPANY.email, href: COMPANY.emailHref },
      { label: 'WhatsApp', href: whatsappHref() },
      { label: 'Devanahalli, Bengaluru', href: COMPANY.mapHref },
    ],
  },
]

const LEGAL = [
  { label: 'Privacy Policy', href: '/privacy-policy/' },
  { label: 'Terms & Conditions', href: '/terms-and-conditions/' },
]

export default function Footer() {
  return (
    <footer data-tone="dark" className="border-t border-line/15 bg-night text-ink">
      <div className="shell">
        <div className="grid gap-x-8 gap-y-12 py-14 sm:grid-cols-[1fr_0.7fr_1.1fr] md:py-20 lg:grid-cols-[1.5fr_repeat(3,1fr)]">
          <div className="sm:col-span-3 lg:col-span-1">
            <Brand />
            <p className="mt-5 max-w-[22rem] text-[0.9375rem] text-muted">
              Website design and software development company in Devanahalli, Bengaluru, working with businesses across Karnataka
              and beyond.
            </p>
            <FestiveGreeting />
          </div>
          {COLUMNS.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2 className="text-[0.9375rem] font-[560]">{c.title}</h2>
              <ul className="mt-3 text-[0.9375rem] text-muted">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      {...(/^https/.test(l.href) ? { target: '_blank', rel: 'noreferrer' } : {})}
                      className="inline-flex min-h-[2.75rem] items-center transition-colors duration-300 [overflow-wrap:anywhere] hover:text-ink"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="flex flex-col gap-x-8 gap-y-2 border-t border-line/15 py-6 text-[0.875rem] max-sm:pb-24 text-muted sm:flex-row sm:pr-20 sm:items-center sm:justify-between">
          <p>
            © <span data-year suppressHydrationWarning>{new Date().getFullYear()}</span> Swan Digital Solutions. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-7">
            {LEGAL.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="inline-flex min-h-[2.75rem] items-center transition-colors duration-300 hover:text-ink">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <QuickContact />
    </footer>
  )
}
