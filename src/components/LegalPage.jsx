import Footer from './Footer'
import Navbar from './Navbar'
import { COMPANY } from '../data/company'
import { LAST_UPDATED, LEGAL_PAGES } from '../data/legal'

// No home-page sections live here, so every nav link points back to /#id.
const NO_LOCAL_IDS = []

function Block({ block }) {
  if (typeof block === 'string') return <p>{block}</p>
  if (block.list)
    return (
      <ul className="list-disc space-y-2.5 pl-5 marker:text-muted">
        {block.list.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    )
  if (block.contact)
    return (
      <address className="not-italic">
        <a href={COMPANY.emailHref} className="link !font-medium [overflow-wrap:anywhere]">
          <span>{COMPANY.email}</span>
        </a>
        <br />
        <a href={COMPANY.phoneHref} className="link !font-medium">
          <span>{COMPANY.phone}</span>
        </a>
        <p className="mt-2">{COMPANY.location}</p>
      </address>
    )
  return null
}

/** /privacy-policy/ and /terms-and-conditions/ */
export default function LegalPage({ page }) {
  const other = LEGAL_PAGES.find((p) => p.slug !== page.slug)

  return (
    <>
      <Navbar localIds={NO_LOCAL_IDS} />
      <main>
        <section id="top" data-nav="none" data-tone="dark" className="bg-night pb-16 pt-36 text-ink md:pb-24 md:pt-48">
          <div className="shell">
            <nav aria-label="Breadcrumb">
              <ol className="flex gap-2 text-[0.9375rem] text-muted">
                <li>
                  <a href="/" className="underline-offset-4 hover:text-ink hover:underline">
                    Home
                  </a>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-ink">
                  {page.title}
                </li>
              </ol>
            </nav>
            <h1 className="mt-6 text-display">{page.title}</h1>
            <p className="mt-7 max-w-[42rem] text-lead text-muted">{page.intro}</p>
            <p className="mt-6 text-[0.9375rem] text-muted">Last updated {LAST_UPDATED}</p>
          </div>
        </section>

        <section id="legal-text" data-nav="none" data-tone="dark" className="panel band">
          <div className="shell grid gap-12 lg:grid-cols-12">
            <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
              <h2 className="text-subhead font-[560]">On this page</h2>
              <ol className="mt-3 list-decimal pl-5 text-[0.9375rem] text-muted">
                {page.sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="inline-flex min-h-[2.25rem] items-center underline-offset-4 hover:text-ink hover:underline">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <article className="max-w-[44rem] lg:col-span-7 lg:col-start-6">
              {page.sections.map((s) => (
                <section key={s.id} id={s.id} className="mb-12 border-t border-line/20 pt-8">
                  <h2 className="text-[1.625rem] leading-tight tracking-[-0.02em]">{s.title}</h2>
                  <div className="mt-4 space-y-4 text-ink/85">
                    {s.body.map((b, i) => (
                      <Block key={i} block={b} />
                    ))}
                  </div>
                </section>
              ))}
              <p className="border-t border-line/20 pt-8">
                Also read our{' '}
                <a href={`/${other.slug}/`} className="font-[560] underline underline-offset-4">
                  {other.title}
                </a>
                .
              </p>
            </article>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
