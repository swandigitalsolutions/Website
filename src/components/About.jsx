import { ArrowRight } from 'lucide-react'

const FACTS = [
  { title: 'Devanahalli, Bengaluru', text: 'Our base, near Kempegowda International Airport. We work with businesses across Devanahalli, Bengaluru and Karnataka, and remotely beyond.' },
  { title: 'One team, start to finish', text: 'Websites, software, AI and marketing are planned, built and supported by the same people.' },
  { title: 'We stay after launch', text: 'Maintenance, updates and improvements, so what we build keeps earning its place.' },
]

export default function About() {
  return (
    <section id="about" data-tone="dark" className="panel band overflow-hidden supports-[overflow:clip]:overflow-clip">
      <div aria-hidden="true" className="glow -left-[24rem] -top-[10rem] opacity-50" />
      <div className="shell relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="kicker">About us</p>
            <h2 data-split className="mt-4 text-title">
              <span className="block">We start with how</span>
              <span className="tone-2 block">your business works</span>
            </h2>
          </div>
          <div data-in className="grid gap-5 text-lead lg:col-span-6 lg:pt-12">
            <p data-read>
              Swan Digital Solutions is a website design and software development company based in Devanahalli,
              Bengaluru. We build websites, business software and AI solutions, and help the businesses behind them get found and grow.
            </p>
            <p className="text-muted">
              Our first conversations are about your customers, your team and the work that slows you down. Design and
              engineering follow from those answers, so what we deliver earns its place in your day.
            </p>
            <a href="#team" className="link self-start text-base">
              <span>Meet the team</span>
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        <ul data-stagger="deal" className="mt-14 grid gap-5 md:mt-20 md:grid-cols-3">
          {FACTS.map((f) => (
            <li key={f.title} className="card spot sheen p-6 md:p-8">
              <h3 className="text-subhead">{f.title}</h3>
              <p className="mt-3 text-muted">{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
