import { ArrowUpRight, Laptop, Smartphone, Tablet } from 'lucide-react'
import WorkVideo from './WorkVideo'
import { PROJECTS } from '../data/projects'

const [LEAD, ...REST] = PROJECTS

const DEVICES = [
  { id: 'laptop', label: 'Laptop', Icon: Laptop, format: 'desk' },
  { id: 'tablet', label: 'Tablet', Icon: Tablet, format: 'tab' },
  { id: 'phone', label: 'Mobile', Icon: Smartphone, format: 'phone' },
]

/**
 * A live project shown in a device frame, with a switch to see the same site
 * on a laptop, a tablet or a phone. src/motion/devices.js runs the switch;
 * without JavaScript the laptop view shows and the switch stays hidden.
 */
function Project({ project, large = false }) {
  return (
    <article className="card overflow-hidden" data-devices>
      <div
        data-device="laptop"
        className={`device-stage relative ${large ? 'aspect-[4/5] sm:aspect-[16/9]' : 'aspect-[4/5] sm:aspect-[4/3] lg:aspect-[16/11]'}`}
      >
        {DEVICES.map((d) => (
          <div key={d.id} data-frame={d.id} className={`device device-${d.id}`}>
            <div className="device-screen">
              <WorkVideo name={project.video} format={d.format} title={`${project.title} (${d.label.toLowerCase()})`} />
            </div>
          </div>
        ))}
      </div>

      <div
        className={`flex gap-x-6 gap-y-4 border-t border-line/10 p-5 md:p-7 ${large ? 'flex-wrap items-end justify-between' : 'flex-col items-start'}`}
      >
        <div className="min-w-0">
          <p className="text-[0.875rem] text-muted">{project.category}</p>
          <h3 className={`mt-1 ${large ? 'text-heading' : 'text-subhead'}`}>{project.title}</h3>
          {large && <p className="mt-3 max-w-[40rem] text-muted">{project.description}</p>}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label={`View ${project.title} on`}
            data-device-switch
            hidden
            className="flex rounded-full border border-line/15 bg-night/40 p-1 [&[hidden]]:hidden"
          >
            {DEVICES.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                data-show={id}
                aria-pressed={id === 'laptop'}
                className="flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full px-3 text-sm font-medium text-muted transition-colors hover:text-ink aria-pressed:bg-paper aria-pressed:text-night"
              >
                <Icon size={17} aria-hidden="true" />
                <span className={large ? 'max-sm:sr-only' : 'sr-only'}>{label}</span>
              </button>
            ))}
          </div>
          <a
            href={project.href}
            target="_blank"
            rel="noreferrer"
            className="btn btn-quiet !min-h-11 !px-4 text-[0.9375rem]"
          >
            Visit site
            <ArrowUpRight size={17} aria-hidden="true" />
            <span className="sr-only"> {project.title} (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </article>
  )
}

export default function Works() {
  return (
    <section id="work" data-tone="dark" className="panel band">
      <div className="shell">
        <div className="mx-auto max-w-[44rem] text-center">
          <p className="kicker">Our work</p>
          <h2 data-split className="mt-4 text-title">
            Websites we built, live today
          </h2>
          <p data-in className="mt-5 text-lead text-muted">
            Every one is live. See each site the way its visitors do, on a laptop, a tablet or a phone, then open it and judge
            the work for yourself.
          </p>
        </div>

        <div data-grow className="mt-14 md:mt-20">
          <Project project={LEAD} large />
        </div>
        <div data-stagger className="mt-5 grid gap-5 md:grid-cols-2">
          {REST.map((p) => (
            <Project key={p.title} project={p} />
          ))}
        </div>
      </div>
    </section>
  )
}

/** Stretches over its positioned parent, so the whole project is clickable. */
export function ProjectLink({ project }) {
  return (
    <a href={project.href} target="_blank" rel="noreferrer" className="pointer-events-auto after:absolute after:inset-0">
      {project.title}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}
