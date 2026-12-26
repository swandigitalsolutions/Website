import { Megaphone, MonitorSmartphone, PenTool, Search, Server, Share2, ShieldCheck, Smartphone } from 'lucide-react'

const FOUNDER = {
  name: 'Karna',
  role: 'Founder & Managing Director',
  about: 'Sets the direction and stays accountable for every project, from the first call to launch.',
  image: '/work/team-founder.webp',
  size: [750, 1000],
  position: '50% 34%',
}

// Each lead and the specialists who report to them. A specialist with a
// `name` gets the lead's look: initials, name, then role. A seat without one
// shows its role and icon instead.
const BRANCHES = [
  {
    id: 'software',
    team: 'Software development',
    lead: { name: 'Yaswanth Kumar', initials: 'YK', role: 'Software Development Lead' },
    members: [
      { name: 'Karthik', role: 'Frontend Developer', about: 'Fast, responsive websites and web apps.', Icon: MonitorSmartphone },
      { name: 'Darshan', role: 'Backend Developer', about: 'APIs, databases and the logic behind your software.', Icon: Server },
      { name: 'Chethan', role: 'Mobile App Developer', about: 'Android and iOS apps for customers and staff.', Icon: Smartphone },
      { name: 'Nandini', role: 'QA & Testing Engineer', about: 'Tests every release on real devices before it goes live.', Icon: ShieldCheck },
    ],
  },
  {
    id: 'marketing',
    team: 'Digital marketing',
    lead: { name: 'Harshith', initials: 'H', role: 'Digital Marketing Lead' },
    members: [
      { name: 'Vandhana', role: 'SEO Specialist', about: 'Gets you found on Google Search and Maps.', Icon: Search },
      { name: 'Ramya', role: 'Performance Marketer', about: 'Plans and runs Meta and Google ad campaigns.', Icon: Megaphone },
      { name: 'Shreyas', role: 'Social Media Manager', about: 'Plans, posts and grows your social pages.', Icon: Share2 },
      { name: 'Bhoomika', role: 'Content Designer', about: 'Writes the copy and designs the creatives.', Icon: PenTool },
    ],
  },
]

// Connector lines of the tree.
const line = 'bg-white/15'
// Phones: the rail down the left of the leads, stopping at the last lead's tick.
const rail =
  'before:absolute before:-left-5 before:top-0 before:-bottom-10 before:w-px before:bg-white/15 before:content-[""] last:before:bottom-auto last:before:h-9'

/**
 * The team as an organisation chart: the founder, the two leads under him,
 * and each lead's specialists. Nested lists, so the hierarchy is read out as
 * it is drawn. Phones get a left-hand rail (like a file tree); wider screens
 * a centred chart with the leads side by side.
 */
export default function Team() {
  return (
    <section id="team" data-nav="about" data-tone="dark" className="panel band">
      <div className="shell">
        <div className="mx-auto max-w-[44rem] text-center">
          <p className="kicker">Team</p>
          <h2 data-split className="mt-4 text-title">
            <span className="block">The people</span>
            <span className="tone-2 block">you will work with</span>
          </h2>
          <p data-in className="mt-5 text-lead text-muted">
            A founder-led team with a lead for software and a lead for marketing, each with specialists who do the
            work. You deal directly with them.
          </p>
        </div>

        {/* The chart draws itself as it comes in: each connector (data-draw)
            grows once the card before it has arrived (index.css, team-chart). */}
        <ol aria-label="How the Swan team is organised" className="team-chart mt-14 md:mt-20">
          <li>
            <Founder />

            {/* stem from the founder down to the leads */}
            <span aria-hidden="true" data-draw className={`ml-6 block h-8 w-px [--d:400ms] md:mx-auto md:h-12 ${line}`} />

            <ul className="relative ml-6 grid gap-10 pl-5 md:ml-0 md:grid-cols-2 md:gap-8 md:pl-0">
              {/* the bar the two branches hang from (wider screens) */}
              <span
                aria-hidden="true"
                data-draw="bar"
                className={`absolute left-1/4 right-1/4 top-0 hidden h-px [--d:850ms] md:block ${line}`}
              />
              {BRANCHES.map((b) => (
                <Branch key={b.id} branch={b} />
              ))}
            </ul>
          </li>
        </ol>
      </div>
    </section>
  )
}

function Founder() {
  const p = FOUNDER
  return (
    <article data-in="scale" className="group card sheen mx-auto flex max-w-[36rem] items-center gap-4 p-3 sm:gap-6">
      <div data-reveal="image" className="aspect-[4/5] w-28 shrink-0 overflow-hidden rounded-[1.1rem] sm:w-40">
        <img
          src={p.image}
          alt={`${p.name}, ${p.role} at Swan Digital Solutions`}
          width={p.size[0]}
          height={p.size[1]}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-[filter,transform] [@media(hover:hover)]:grayscale duration-700 ease-glide group-hover:scale-[1.03] group-hover:grayscale-0"
          style={{ objectPosition: p.position }}
        />
      </div>
      <div className="min-w-0 py-2 pr-2">
        <p className="text-[0.8125rem] font-[560] uppercase tracking-[0.12em] text-red">Founder</p>
        <h3 className="mt-1 text-heading">{p.name}</h3>
        <p className="mt-1 text-muted">{p.role}</p>
        <p className="mt-3 hidden text-[0.9375rem] text-muted sm:block">{p.about}</p>
      </div>
    </article>
  )
}

function Branch({ branch }) {
  const { lead, members, team } = branch
  return (
    <li className={`team-branch relative md:pt-10 md:before:hidden ${rail}`}>
      <div data-in className="card spot relative mx-auto flex max-w-[26rem] items-center gap-4 p-4 md:p-5">
        <span
          aria-hidden="true"
          className="avatar flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-red to-red-deep text-[1.0625rem] font-bold tracking-[-0.02em] text-white shadow-[0_0_0_4px_rgb(var(--coal)),0_0_0_5px_rgb(var(--gold)/0.55)]"
        >
          {lead.initials}
        </span>
        <div className="min-w-0">
          <h3 className="text-subhead">{lead.name}</h3>
          <p className="text-[0.9375rem] text-muted">{lead.role}</p>
          <p className="mt-0.5 text-[0.8125rem] text-faint">Leads {members.length} specialists</p>
        </div>
      </div>

      {/* The lines into the lead's card come after it in the markup (they are
          placed absolutely, so nothing moves): they draw as the card arrives. */}
      {/* phones: tick from the rail to the lead */}
      <span aria-hidden="true" data-draw="across" className={`absolute -left-5 top-9 h-px w-5 [--d:150ms] md:hidden ${line}`} />
      {/* wider screens: drop from the bar to the lead */}
      <span aria-hidden="true" data-draw className={`absolute left-1/2 top-0 hidden h-10 w-px md:block ${line}`} />

      {/* stem from the lead to the team */}
      <span aria-hidden="true" data-draw className={`ml-6 block h-5 w-px [--d:500ms] md:mx-auto md:h-8 ${line}`} />

      <ul
        data-stagger
        aria-label={`${team} team`}
        className="ml-6 grid gap-3 pl-5 sm:grid-cols-2 sm:pl-0 md:ml-0 md:grid-cols-1 xl:grid-cols-2 md:rounded-[1.75rem] md:border md:border-white/10 md:bg-white/[0.02] md:p-3"
      >
        {members.map((m, i) => (
          <li key={m.role} className="card spot relative flex items-start gap-3 p-4">
            {/* phones: the rail (a real element: .spot uses ::before) and its tick to the card */}
            <span
              aria-hidden="true"
              className={`absolute -left-5 top-0 w-px sm:hidden ${line} ${i === members.length - 1 ? 'h-9' : '-bottom-3'}`}
            />
            <span aria-hidden="true" className={`absolute -left-5 top-9 h-px w-5 sm:hidden ${line}`} />
            {m.name ? (
              <Initials name={m.name} />
            ) : (
              <span className="spot-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red/15 text-red">
                <m.Icon size={18} aria-hidden="true" />
              </span>
            )}
            <div className="min-w-0">
              {m.name ? (
                <>
                  <h4 className="text-[1.0625rem] font-[600] leading-tight tracking-[-0.01em]">{m.name}</h4>
                  <p className="mt-0.5 text-[0.9375rem] text-muted">{m.role}</p>
                </>
              ) : (
                <h4 className="font-[560]">{m.role}</h4>
              )}
              <p className="mt-1 text-[0.875rem] leading-snug text-muted">{m.about}</p>
            </div>
          </li>
        ))}
      </ul>
    </li>
  )
}

/** A specialist's initials in the same red disc and gold ring as the leads. */
function Initials({ name }) {
  const initials = name
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
  return (
    <span
      aria-hidden="true"
      className="avatar flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-red to-red-deep text-[0.9375rem] font-bold tracking-[-0.02em] text-white shadow-[0_0_0_3px_rgb(var(--coal)),0_0_0_4px_rgb(var(--gold)/0.55)]"
    >
      {initials}
    </span>
  )
}
