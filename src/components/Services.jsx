import { ArrowRight, Bot, Code2, LineChart, Megaphone, MonitorSmartphone } from 'lucide-react'
import { SERVICE_AREAS } from '../data/home-services'
import { servicePath } from '../data/service-list'

const ICONS = { websites: MonitorSmartphone, software: Code2, ai: Bot, marketing: Megaphone, growth: LineChart }

/** The five services as cards, each with what it covers and a way in. */
export default function Services() {
  return (
    <section id="services" data-tone="dark" className="panel band overflow-hidden">
      <div aria-hidden="true" className="glow -left-[22rem] top-[30%] opacity-60" />
      <div className="shell relative">
        <div className="mx-auto max-w-[44rem] text-center">
          <p className="kicker">What we do</p>
          <h2 data-split className="mt-4 text-title">
            <span className="block">Website, software and AI services</span>
            <span className="tone-2 block">from one accountable team</span>
          </h2>
          <p data-in className="mt-5 text-lead text-muted">
            Take one or combine them. The people who plan your project also design it, build it and support it after
            launch.
          </p>
        </div>

        <div data-stagger="tilt" className="mt-14 grid gap-5 md:mt-20 md:grid-cols-2 lg:grid-cols-3">
          {SERVICE_AREAS.map((s) => {
            const Icon = ICONS[s.id]
            return (
              <article key={s.id} id={s.id} data-nav="services" className="card spot sheen flex flex-col p-6 md:p-8">
                <span className="spot-icon flex h-12 w-12 items-center justify-center rounded-2xl bg-red/15 text-red">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-subhead">{s.name}</h3>
                <p className="mt-3 text-muted">{s.summary}</p>
                <ul className="chips mt-6 flex flex-wrap gap-2">
                  {s.includes.map((item, c) => (
                    <li key={item.label} style={{ '--c': c }}>
                      {item.slug ? (
                        <a
                          href={servicePath(item.slug)}
                          className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line/15 px-3.5 text-sm font-medium transition-colors hover:border-line/50"
                        >
                          {item.label}
                          <ArrowRight size={14} aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="inline-flex min-h-[2.25rem] items-center rounded-full bg-ash px-3.5 text-sm text-muted">
                          {item.label}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-center gap-x-7 pt-8">
                  <a href={servicePath(s.slug)} className="link">
                    <span>
                      Explore Service<span className="sr-only">: {s.name}</span>
                    </span>
                    <ArrowRight size={18} aria-hidden="true" />
                  </a>
                  <a href="#contact" data-service-enquiry={s.name} className="link !text-muted hover:!text-ink">
                    <span>
                      Discuss a project<span className="sr-only"> about {s.name}</span>
                    </span>
                  </a>
                </div>
              </article>
            )
          })}

          <article className="flex flex-col justify-between rounded-[1.5rem] bg-red p-6 text-white md:p-8">
            <div>
              <h3 className="text-subhead">Not sure which one you need?</h3>
              <p className="mt-3 text-white">
                Tell us what is slowing your business down. Working out what is worth building is part of the job.
              </p>
            </div>
            <a href="#contact" className="btn btn-light mt-8 self-start">
              Talk to us
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </article>
        </div>
      </div>
    </section>
  )
}
