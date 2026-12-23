import { ArrowUpRight, Laptop, Smartphone, Tablet } from 'lucide-react'
import WorkVideo from './WorkVideo'
import { PROJECTS } from '../data/projects'

const DEVICES = [
  { id: 'laptop', label: 'Laptop', Icon: Laptop, format: 'desk' },
  { id: 'tablet', label: 'Tablet', Icon: Tablet, format: 'tab' },
  { id: 'phone', label: 'Mobile', Icon: Smartphone, format: 'phone' },
]

/**
 * A live project as a compact card: its recording in a device frame, with a
 * switch to see the same site on a laptop, a tablet or a phone.
 * src/motion/devices.js runs the switch; without JavaScript the laptop view
 * shows and the switch stays hidden. On a mouse the recording plays while the
 * card is hovered or focused (src/motion/videos.js), so five never play at once.
 */
function Project({ project }) {
  return (
    <article className="work-card card relative flex h-full flex-col overflow-hidden" data-devices>
      <div data-device="laptop" className="device-stage relative aspect-[4/5] lg:aspect-[6/5]">
        {DEVICES.map((d) => (
          <div key={d.id} data-frame={d.id} className={`device device-${d.id}`}>
            <div className="device-screen">
              <WorkVideo name={project.video} format={d.format} title={`${project.title} (${d.label.toLowerCase()})`} />
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-1 flex-col gap-4 border-t border-line/10 p-4 xl:p-5">
        <div className="min-w-0">
          <p className="text-[0.8125rem] text-muted">{project.category}</p>
          <h3 className="mt-1 text-[1.0625rem] font-semibold leading-snug">
            <a href={project.href} target="_blank" rel="noreferrer" className="work-link inline-flex items-start gap-1.5">
              <span>{project.title}</span>
              <ArrowUpRight size={17} aria-hidden="true" className="mt-[0.2em] shrink-0" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </h3>
        </div>
        <div
          role="group"
          aria-label={`View ${project.title} on`}
          data-device-switch
          hidden
          className="mt-auto flex self-start rounded-full border border-line/15 bg-night/40 p-1 [&[hidden]]:hidden"
        >
          {DEVICES.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              data-show={id}
              aria-pressed={id === 'laptop'}
              className="flex min-h-11 min-w-11 items-center justify-center rounded-full text-muted transition-colors hover:text-ink aria-pressed:bg-paper aria-pressed:text-night"
            >
              <Icon size={17} aria-hidden="true" />
              <span className="sr-only">{label}</span>
            </button>
          ))}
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

        {/* One line: five cards across from 1024px; below that the row swipes. */}
        <ul data-stagger="fan" aria-label="Projects" className="work-row mt-12 md:mt-16">
          {PROJECTS.map((p) => (
            <li key={p.title}>
              <Project project={p} />
            </li>
          ))}
        </ul>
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
