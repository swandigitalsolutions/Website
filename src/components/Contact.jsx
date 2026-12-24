import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import EnquiryForm from './EnquiryForm'
import { COMPANY, whatsappHref } from '../data/company'

const CHANNELS = [
  { label: 'Call us', value: COMPANY.phone, href: COMPANY.phoneHref, Icon: Phone },
  { label: 'WhatsApp', value: 'Start a chat', href: whatsappHref(), external: true, Icon: MessageCircle },
  { label: 'Email', value: COMPANY.email, href: COMPANY.emailHref, Icon: Mail },
]

export default function Contact() {
  return (
    <section id="contact" data-tone="dark" className="panel band overflow-hidden !py-16 md:!py-24">
      <div aria-hidden="true" className="glow -right-[20rem] -top-[8rem]" />
      <div aria-hidden="true" className="glow -bottom-[26rem] -left-[18rem] opacity-60 [animation-delay:-7s]" />
      <div className="shell relative grid items-center gap-10 lg:grid-cols-[minmax(0,34rem)_minmax(0,30rem)] lg:justify-between lg:gap-16">
        <div className="min-w-0">
          <p className="kicker">Contact</p>
          <h2 data-split className="mt-3 text-[clamp(1.875rem,1.3rem+1.9vw,3rem)] leading-[1.08] tracking-[-0.03em]">
            <span className="block">Tell us what you’re building.</span>
            <span className="tone-2 block">We usually reply within a day.</span>
          </h2>
          <p data-in className="mt-4 max-w-[28rem] text-muted">
            Share a few details about your project, or reach us directly. A person from our team in Devanahalli reads
            every enquiry.
          </p>

          <address className="mt-7 not-italic">
            {/* rows slide in as the line above each draws across (index.css) */}
            <ul data-stagger="rule" className="rule-end [--rule:rgb(255_255_255/0.1)]">
              {CHANNELS.map(({ Icon, ...c }) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    {...(c.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className="group flex min-h-[4rem] items-center gap-4 py-3"
                  >
                    <span
                      aria-hidden="true"
                      className="avatar flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-red/15 text-red transition-colors duration-300 group-hover:bg-red group-hover:text-white"
                    >
                      <Icon size={18} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm text-muted">{c.label}</span>
                      <span className="block text-base font-semibold [overflow-wrap:anywhere] sm:text-[1.125rem]">{c.value}</span>
                    </span>
                    <ArrowUpRight
                      size={20}
                      aria-hidden="true"
                      className="ml-auto shrink-0 text-muted max-sm:hidden transition-transform duration-500 ease-glide group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                    />
                    {c.external && <span className="sr-only"> (opens in a new tab)</span>}
                  </a>
                </li>
              ))}
            </ul>
            <p data-in className="mt-5 flex items-start gap-3 text-[0.9375rem] text-muted">
              <MapPin size={18} aria-hidden="true" className="mt-1 shrink-0" />
              <a
                href={COMPANY.mapHref}
                target="_blank"
                rel="noreferrer"
                className="underline decoration-white/25 underline-offset-4 transition-colors hover:text-ink hover:decoration-current"
              >
                {COMPANY.location}
                <span className="sr-only"> (opens Google Maps in a new tab)</span>
              </a>
            </p>
          </address>
        </div>

        {/* on the home page only the form itself runs React, see islands.js */}
        <div data-in="right" data-island="EnquiryForm" className="w-full max-w-[30rem] min-w-0">
          <EnquiryForm />
        </div>
      </div>
    </section>
  )
}
