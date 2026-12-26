const STAGES = [
  {
    title: 'Discover',
    line: 'We start with your business.',
    text: 'We learn how you work, who your customers are and what the project has to achieve, then agree the scope in writing.',
  },
  {
    title: 'Design',
    line: 'You see it before we build it.',
    text: 'A considered design and user experience, reviewed with you screen by screen until it is right.',
  },
  {
    title: 'Develop',
    line: 'Built properly, shown as it grows.',
    text: 'Quality engineering with attention to speed, security and detail. You review working versions along the way.',
  },
  {
    title: 'Deliver',
    line: 'Launch, then we stay.',
    text: 'We test, launch and stay on with maintenance, updates and support from the same team.',
  },
]

/** Four stages. The giant numbers alternate sides and drift as you scroll. */
export default function Process() {
  return (
    <section id="process" data-tone="dark" className="panel band overflow-hidden supports-[overflow:clip]:overflow-clip">
      <div className="shell">
        <div className="mx-auto max-w-[44rem] text-center">
          <p className="kicker">Our process</p>
          <h2 data-split className="mt-4 text-title">
            <span className="block">From first conversation</span>
            <span className="tone-2 block">to launch, and after</span>
          </h2>
        </div>

        <ol className="relative mx-auto mt-16 grid max-w-[64rem] gap-16 md:mt-24 md:gap-24">
          <span aria-hidden="true" className="process-line max-md:hidden">
            <span data-progress />
          </span>
          {STAGES.map((s, i) => (
            <li key={s.title} data-in="step" className="relative grid items-center gap-4 md:grid-cols-2 md:gap-12">
              {/* a light on the line, lit as its step arrives */}
              <span aria-hidden="true" className="step-node max-md:hidden" />
              {/* the number flips up as the step arrives (index.css, data-in="step");
                  the outer span drifts with the scroll on a desktop */}
              <span
                aria-hidden="true"
                data-step
                className={`block text-[clamp(7rem,4rem+14vw,15rem)] font-extrabold leading-[0.8] tracking-[-0.06em] tabular-nums ${
                  i % 2 ? 'md:order-last md:text-left' : 'md:text-right'
                }`}
              >
                <span className="step-number inline-block">{i + 1}</span>
              </span>
              {/* the text slides in toward the line, from the side it sits on */}
              <div className={`step-text ${i % 2 ? 'md:text-right [--from:-3rem]' : ''}`}>
                <h3 className="text-heading">
                  <span className="sr-only">Step {i + 1}: </span>
                  {s.title}
                </h3>
                <p className="mt-2 font-semibold">{s.line}</p>
                <p className={`mt-3 max-w-[26rem] text-muted ${i % 2 ? 'md:ml-auto' : ''}`}>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
