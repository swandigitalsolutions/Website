import { useState } from 'react'
import { ArrowRight, Plus } from 'lucide-react'
import { COMPANY } from '../data/company'
import {
  AUDIENCES, COMPANY_BENEFITS, CREDENTIALS, DIFFERENTIATORS, DOMAINS, JOURNEY, PILOT_STEPS, RESPONSIBILITIES,
} from '../data/internship'

// Hands the enquiry to the contact form, which may not be running yet: the
// event reaches it if it is, sessionStorage if it starts later.
function sendBrief(message) {
  const brief = { service: 'Internship programme', message }
  try {
    sessionStorage.setItem('sds_enquiry_brief', JSON.stringify(brief))
  } catch {
    // Storage can be blocked; the event below still works.
  }
  window.dispatchEvent(new CustomEvent('sds:enquiry-brief', { detail: brief }))
}

export default function Internships() {
  const [audience, setAudience] = useState('student')
  const a = AUDIENCES[audience]

  return (
    <section id="internships" data-tone="dark" className="panel band">
      <div className="shell">
        <p data-in className="text-lead text-muted">Swan Industry Internship Programme, our industry-academia initiative</p>

        <div data-in className="mt-8 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <div role="group" aria-label="Show the programme for" className="flex gap-8 border-b border-line/25">
              {Object.entries(AUDIENCES).map(([key, v]) => {
                const on = key === audience
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setAudience(key)}
                    className={`relative -mb-px min-h-[3rem] text-subhead font-medium transition-colors duration-300 ${on ? '' : 'text-muted hover:text-ink'}`}
                  >
                    {v.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 bottom-0 h-[2px] origin-left bg-current transition-transform duration-500 ease-glide ${on ? 'scale-x-100' : 'scale-x-0'}`}
                    />
                  </button>
                )
              })}
            </div>
            <div aria-live="polite">
              <h2 className="mt-9 text-heading lg:text-[clamp(2.25rem,3.3vw,3.25rem)] lg:leading-[1.08]">{a.headline}</h2>
              <p className="mt-5 max-w-[36rem] text-lead text-muted">{a.sub}</p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-7">
              <a href="#contact" onClick={() => sendBrief(a.brief)} className="btn btn-light">
                {a.cta}
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a href={COMPANY.phoneHref} className="link whitespace-nowrap !font-medium">
                <span>Call {COMPANY.phone}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            {audience === 'student' ? (
              <>
                <h3 className="text-subhead font-[560]">From registration to a role</h3>
                {/* each stage slides in as the line above it draws (index.css) */}
                <ol data-stagger="rule" className="mt-5">
                  {JOURNEY.map((s, i) => (
                    <li key={s.title} className="grid grid-cols-[2.5rem_1fr] py-3.5">
                      <span className="avatar justify-self-start text-muted tabular-nums">{i + 1}</span>
                      <p>
                        <span className="font-medium">{s.title}</span>
                        <span className="block text-[0.9375rem] text-muted">{s.desc}</span>
                      </p>
                    </li>
                  ))}
                </ol>
              </>
            ) : (
              <>
                <h3 className="text-subhead font-[560]">What your company gains</h3>
                <ul data-stagger="rule" className="mt-5">
                  {COMPANY_BENEFITS.map((b) => (
                    <li key={b.title} className="py-3.5">
                      <span className="font-medium">{b.title}</span>
                      <span className="block text-[0.9375rem] text-muted">{b.desc}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>

        <ul data-stagger className="mt-16 grid gap-x-10 gap-y-8 border-t border-line/25 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {DIFFERENTIATORS.map((d) => (
            <li key={d.title}>
              <h3 className="font-[560]">{d.title}</h3>
              <p className="mt-2 text-[0.9375rem] text-muted">{d.desc}</p>
              {d.footnote && <p className="mt-2 text-[0.875rem] text-muted">{d.footnote}</p>}
            </li>
          ))}
        </ul>

        <div data-in className="mt-12 border-b border-line/25">
          <Disclosure title="Where interns work">
            <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
              {DOMAINS.map((d) => (
                <li key={d.title}>
                  <p className="font-medium">{d.title}</p>
                  <p className="mt-1 text-[0.9375rem] text-muted">{d.desc}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[0.9375rem] text-muted">
              Matched to each student’s branch and skills. Indicative, subject to partner availability.
            </p>
          </Disclosure>
          <Disclosure title="Who does what">
            <div className="grid gap-8 sm:grid-cols-2">
              {Object.values(RESPONSIBILITIES).map((g) => (
                <div key={g.label}>
                  <p className="font-medium">{g.label}</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-[0.9375rem] text-muted">
                    {g.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Disclosure>
          <Disclosure title="Start with a small pilot: one intern and one real task">
            <ol className="grid gap-6 sm:grid-cols-3">
              {PILOT_STEPS.map((s) => (
                <li key={s.title}>
                  <p className="font-medium">{s.title}</p>
                  <p className="text-[0.9375rem] text-muted">{s.desc}</p>
                </li>
              ))}
            </ol>
            <a
              href="#contact"
              onClick={() => sendBrief('Internship pilot enquiry\nWe would like to start a small pilot with one intern and one real task.')}
              className="link mt-5"
            >
              <span>Start a pilot</span>
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </Disclosure>
          <Disclosure title="Registration and certificates">
            <ul className="grid gap-x-10 gap-y-6 lg:grid-cols-3">
              {CREDENTIALS.map((c) => (
                <li key={c.title}>
                  <p className="font-medium">
                    {c.title} <span className="font-normal text-muted">({c.status.toLowerCase()})</span>
                  </p>
                  <p className="mt-1 text-[0.9375rem] text-muted">{c.desc}</p>
                </li>
              ))}
            </ul>
          </Disclosure>
        </div>
      </div>
    </section>
  )
}

function Disclosure({ title, children }) {
  return (
    <details className="group border-t border-line/25">
      <summary className="flex min-h-[4rem] cursor-pointer list-none items-center justify-between gap-6 py-3 font-[560] [&::-webkit-details-marker]:hidden">
        {title}
        <Plus size={20} aria-hidden="true" className="shrink-0 transition-transform duration-500 ease-glide group-open:rotate-45" />
      </summary>
      <div className="pb-8 pt-2">{children}</div>
    </details>
  )
}
