const TEAM = [
  {
    name: 'Karna',
    role: 'Founder & Managing Director',
    image: '/work/team-founder.webp',
    size: [750, 1000],
    position: '50% 34%',
  },
  {
    name: 'Yaswanth Kumar',
    role: 'Software Developer',
    image: '/work/team-yaswanth.webp',
    size: [900, 985],
    position: '50% 12%',
  },
  {
    name: 'Harshith',
    role: 'Digital Marketing',
    image: '/work/team-digital-marketing.webp',
    size: [750, 1000],
    position: '50% 26%',
  },
]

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
            You deal directly with the people designing, building and promoting your project.
          </p>
        </div>
        <ul data-stagger className="mt-14 grid gap-5 sm:grid-cols-3 md:mt-20">
          {TEAM.map((p) => (
            <li key={p.name} className="group card overflow-hidden p-3">
              <div data-reveal="image" className="aspect-[4/5] overflow-hidden rounded-[1.1rem]">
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
              <h3 className="mt-4 px-2 text-subhead">{p.name}</h3>
              <p className="px-2 pb-2 text-muted">{p.role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
