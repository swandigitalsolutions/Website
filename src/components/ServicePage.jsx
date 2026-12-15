import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react'
import Contact from './Contact'
import Footer from './Footer'
import Navbar from './Navbar'
import Process from './Process'
import WorkVideo from './WorkVideo'
import { ProjectLink } from './Works'
import { COMPANY } from '../data/company'
import { PROJECTS } from '../data/projects'
import { PUBLISHED_SERVICES } from '../data/services'

// Sections on this page that the main navigation can scroll to.
const LOCAL_IDS = ['process', 'contact']

/** One page per published service: /services/<slug>/. */
export default function ServicePage({ service }) {
  const related = service.related.map((title) => PROJECTS.find((p) => p.title === title)).filter(Boolean)
  const others = PUBLISHED_SERVICES.filter((s) => s.slug !== service.slug)

  return (
    <>
      <Navbar localIds={LOCAL_IDS} />
      <main>
        <section id="top" data-nav="services" data-tone="dark" className="relative overflow-hidden bg-night text-center">
          <div aria-hidden="true" className="glow -right-[16rem] top-0" />
          <div aria-hidden="true" className="glow -bottom-[24rem] -left-[16rem] opacity-70 [animation-delay:-9s]" />
          <div className="shell relative flex min-h-[min(88svh,52rem)] flex-col items-center justify-center pb-20 pt-32">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap justify-center gap-2 text-[0.9375rem] text-muted">
                <li>
                  <a href="/" className="underline-offset-4 hover:text-ink hover:underline">
                    Home
                  </a>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-ink">
                  {service.name}
                </li>
              </ol>
            </nav>
            <h1 className="hero-rise mt-6 max-w-[14em] text-display">{service.h1}</h1>
            <p className="hero-rise mt-7 max-w-[42rem] text-lead text-muted" style={{ '--i': 1 }}>
              {service.intro}
            </p>
            <div className="hero-rise mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row" style={{ '--i': 2 }}>
              <a href="#contact" className="btn btn-primary">
                Start a Project
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a href={COMPANY.phoneHref} className="btn btn-quiet">
                Call {COMPANY.phone}
              </a>
            </div>
          </div>
        </section>

        <section id="features" data-nav="services" data-tone="dark" className="panel band">
          <div className="shell">
            <h2 data-split className="mx-auto max-w-[16em] text-center text-title">
              {service.featuresHeading}
            </h2>
            <ul className="mt-14 grid gap-5 sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
              {service.features.map((f) => (
                <li key={f.title} className="card spot p-6 md:p-8">
                  <h3 className="text-subhead">{f.title}</h3>
                  <p className="mt-3 text-muted">{f.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {related.length > 0 && (
          <section id="related-work" data-nav="work" data-tone="dark" className="panel band">
            <div className="shell">
              <h2 data-split className="text-center text-title">
                Related work
              </h2>
              <div className="mt-12 grid gap-5 md:mt-16 lg:grid-cols-2">
                {related.map((p) => (
                  <article key={p.title} className="group card relative overflow-hidden lg:[&:first-child:nth-last-child(odd)]:col-span-2">
                    <div className="relative aspect-[16/10]">
                      <WorkVideo name={p.video} format="desk" title={p.title} />
                    </div>
                    <div className="flex items-start justify-between gap-4 p-6">
                      <div>
                        <p className="text-sm text-muted">{p.category}</p>
                        <h3 className="mt-1 text-subhead">
                          <ProjectLink project={p} />
                        </h3>
                        <p className="mt-2 max-w-[36rem] text-muted">{p.description}</p>
                      </div>
                      <ArrowUpRight size={22} aria-hidden="true" className="mt-1 shrink-0 text-muted group-hover:text-ink" />
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        <Process />

        <section id="faq" data-nav="services" data-tone="dark" className="panel band">
          <div className="shell grid gap-12 lg:grid-cols-12">
            <h2 data-split className="text-title lg:col-span-4">
              Common questions
            </h2>
            <div className="lg:col-span-7 lg:col-start-6">
              <div className="border-b border-line/20">
                {service.faqs.map((f) => (
                  <details key={f.q} className="group border-t border-line/20">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                      <h3 className="text-subhead">{f.q}</h3>
                      <Plus size={20} aria-hidden="true" className="shrink-0 transition-transform duration-500 ease-glide group-open:rotate-45" />
                    </summary>
                    <p className="max-w-[40rem] pb-7 text-muted">{f.a}</p>
                  </details>
                ))}
              </div>
              <nav aria-label="Other services" className="mt-14">
                <h2 className="text-subhead">Other services</h2>
                <ul className="mt-3 flex flex-wrap gap-x-8">
                  {others.map((s) => (
                    <li key={s.slug}>
                      <a href={`/services/${s.slug}/`} className="link !font-medium">
                        <span>{s.name}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
    </>
  )
}
