import { ClipboardList, Gauge, LifeBuoy, Layers, MessagesSquare, Rocket } from 'lucide-react'

const REASONS = [
  {
    title: 'Built on your requirements',
    text: 'We study how your business runs before we propose anything. The scope comes from what you need.',
  },
  {
    title: 'Custom, never one-size-fits-all',
    text: 'Design and code are made for your project, so you are not working around someone else’s template.',
  },
  {
    title: 'Easy to use, quick to load',
    text: 'We design for the people who will use it, on the phones and connections they actually have.',
  },
  {
    title: 'Modern and ready to scale',
    text: 'Current technologies and sound architecture, so adding the next feature does not mean starting again.',
  },
  {
    title: 'Clear communication',
    text: 'You see the work at every stage, in plain language, and approve it before we move on.',
  },
  {
    title: 'Support that continues',
    text: 'Updates, security and improvements after launch, from the same team that built it.',
  },
]

const ICONS = [ClipboardList, Layers, Gauge, Rocket, MessagesSquare, LifeBuoy]

export default function WhySwan() {
  return (
    <section id="why-us" data-nav="about" data-tone="dark" className="panel band overflow-hidden">
      <div className="shell">
        <div className="mx-auto max-w-[44rem] text-center">
          <p className="kicker">Why Swan</p>
          <h2 data-split className="mt-4 text-title">
            <span className="block">Why businesses</span>
            <span className="tone-2 block">choose to work with us</span>
          </h2>
        </div>

        <ul data-stagger="turn" className="mt-14 grid gap-5 sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
          {REASONS.map((r, i) => {
            const Icon = ICONS[i]
            return (
              <li key={r.title} className="card spot sheen p-6 md:p-8">
                <span className="spot-icon flex h-12 w-12 items-center justify-center rounded-2xl bg-red/15 text-red">
                  <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-subhead">{r.title}</h3>
                <p className="mt-3 text-muted">{r.text}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
