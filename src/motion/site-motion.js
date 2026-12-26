// All scroll motion. Works on finished HTML through data attributes, so the
// sections it animates need no React in the browser:
//   data-reveal="image"  wipes open once, when it enters
//   data-split           heading words rise out of their line, tilting
//                        upright, one after another, once (a phone: lines)
//   data-read            (desktop) a paragraph's words brighten as it is
//                        scrolled through; elsewhere it rises like data-in
//   data-in              a block rises into place once ("right": slides in,
//                        "scale": opens out; "step": a process number flips
//                        up and its text slides in; text also clears from a
//                        soft blur on desktop)
//   data-stagger         a list's items arrive one after another, once
//                        ("tilt": they tip up into place; "fan": they close
//                        in from a loose fan; "rule": rows slide in as the
//                        line above each draws across)
//   data-draw            (team chart) a connector grows once the card before
//                        it has arrived
//   .spot-icon, .avatar  pop into their card just after it lands
//   data-grow            a feature card opens out as it comes in, once
//   data-sweep           the before/after slider swings once to invite a drag
//   .spot                cards light up where the pointer is
// Smoothness first: entrances are CSS transitions (the browser runs them off
// the main thread) started by one IntersectionObserver, so nothing here
// measures the page on scroll. The process numbers and line are CSS
// scroll-driven animations (index.css). GSAP is only used on a desktop, to
// split headings into words and swing the slider (desktop-motion.js): a
// phone never downloads it.

/** `laidOut` resolves once every section has been laid out (start.js). */
export function initMotion(laidOut) {
  const observers = []
  const fold = window.innerHeight * 0.92
  const tops = new Map()

  // One read of every animated element's position, before any style is
  // written, so the page is laid out once (not once per element).
  const pick = (selector) => {
    // A section that starts below the fold answers for everything in it:
    // measuring inside it would force it to be laid out now.
    const below = (el) => {
      const section = el.closest('main > section, main > [data-island] > section')
      if (section && !tops.has(section)) tops.set(section, section.getBoundingClientRect().top)
      return (section && tops.get(section) > fold) || el.getBoundingClientRect().top > fold
    }
    return [...document.querySelectorAll(selector)].filter(below)
  }
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  // The read-along paragraph needs scroll-driven animations and a desktop to
  // spare the frames (index.css).
  const scenes = fine && CSS.supports('animation-timeline: view()')
  const reading = scenes
  if (!reading) document.querySelectorAll('[data-read]').forEach((el) => el.setAttribute('data-in', ''))
  // Every section reveals: the small label over each heading rises first, and
  // the footer's columns arrive one after another like a list. (Not the
  // copyright bar under them: at the very end of the page it can never
  // scroll high enough to enter, so it would stay hidden.)
  document.querySelectorAll('.panel .kicker:not([data-in])').forEach((el) => el.setAttribute('data-in', 'kicker'))
  const footGrid = document.querySelector('footer .shell > .grid')
  if (footGrid && !footGrid.hasAttribute('data-stagger')) footGrid.setAttribute('data-stagger', '')
  // On a phone a list is a tall stack: started together, most of its items
  // would play their entrance below the screen, unseen, all at once. There
  // each item enters by itself as it comes into view. (Ruled rows and the
  // swiping project row still go as one.)
  if (!fine) {
    document.querySelectorAll('[data-stagger]:not([data-stagger="rule"], [data-stagger="fan"])').forEach((list) => {
      list.removeAttribute('data-stagger')
      ;[...list.children].forEach((item) => item.hasAttribute('data-in') || item.setAttribute('data-in', ''))
    })
  }
  const images = pick('[data-reveal="image"]')
  const blocks = pick('[data-in], [data-grow]')
  const lists = pick('[data-stagger]')
  const headings = pick('[data-split]')

  // Writes: hide what is still below the fold, ready to enter.
  images.forEach((el) => el.classList.add('will-reveal'))
  blocks.forEach((el) => el.classList.add('will-in'))
  lists.forEach((list) => {
    const items = [...list.children]
    const mid = (items.length - 1) / 2
    items.forEach((child, i) => {
      child.style.setProperty('--i', i)
      // Place in the row, -1 (first) to 1 (last), for the fan-in.
      child.style.setProperty('--r', mid ? ((i - mid) / mid).toFixed(2) : 0)
    })
    list.classList.add('will-in')
  })

  const enter = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return
        enter.unobserve(e.target)
        // Flicked straight past (it is already above the screen): just show
        // it. An entrance nobody sees would only cost the scroll frames.
        if (e.boundingClientRect.bottom < 0) {
          e.target.classList.remove('will-in', 'will-reveal')
          return
        }
        if (e.target.matches('[data-reveal]')) {
          e.target.classList.replace('will-reveal', 'is-revealed')
        } else {
          e.target.classList.add('is-in')
        }
      }),
    // Everything above the screen counts as entered, so nothing stays hidden.
    { rootMargin: '100000px 0px -12% 0px' },
  )
  ;[...images, ...blocks, ...lists].forEach((el) => enter.observe(el))
  observers.push(enter)

  // Card light follows the pointer (mouse only; no custom cursor).
  const onPointer = (e) => {
    const card = e.target.closest?.('.spot')
    if (!card) return
    const r = card.getBoundingClientRect()
    card.style.setProperty('--x', `${e.clientX - r.left}px`)
    card.style.setProperty('--y', `${e.clientY - r.top}px`)
  }
  if (window.matchMedia('(hover: hover)').matches) document.addEventListener('pointermove', onPointer, { passive: true })

  // Headings. Desktop: split into words ahead of time (desktop-motion.js,
  // which brings GSAP) and each word rises when the heading enters; a heading
  // reached before its turn simply shows. A phone splits nothing and loads no
  // GSAP: the lines a heading is written in (its block spans) rise one after
  // another, and a heading in one piece rises whole.
  const lights = []
  let stopDesktop
  let stopped = false
  if (fine) {
    headings.forEach((el) => el.classList.add('will-split'))
    const headingWatch = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          const el = e.target
          headingWatch.unobserve(el)
          el.classList.remove('will-split')
          el.classList.add('is-in')
          // The warm light crosses the grey line once its words have landed
          // (its text gradient needs them at rest).
          if (el.classList.contains('is-split')) {
            const words = el.querySelectorAll('.split-word').length
            lights.push(
              setTimeout(() => el.querySelectorAll('.tone-2').forEach((t) => t.classList.add('is-lit')), words * 70 + 500),
            )
          }
        }),
      { rootMargin: '100000px 0px -10% 0px' },
    )
    headings.forEach((el) => headingWatch.observe(el))
    observers.push(headingWatch)
    const reads = reading ? [...document.querySelectorAll('[data-read]')] : []
    // After the sections are laid out: splitting text measures it.
    Promise.all([import('./desktop-motion'), laidOut]).then(([{ initDesktopMotion }]) => {
      if (!stopped) stopDesktop = initDesktopMotion({ headings, reads })
    })
  } else {
    headings.forEach((el) => {
      ;[...el.children].forEach((line, i) => line.style.setProperty('--i', i))
      el.classList.add('will-in')
      enter.observe(el)
    })
  }

  // Looping hero animations stop once the hero is scrolled away.
  const hero = document.getElementById('top')
  if (hero) {
    const heroWatch = new IntersectionObserver(([e]) => hero.classList.toggle('is-away', !e.isIntersecting))
    heroWatch.observe(hero)
    observers.push(heroWatch)
  }

  return () => {
    stopped = true
    document.removeEventListener('pointermove', onPointer)
    observers.forEach((o) => o.disconnect())
    lights.forEach((t) => clearTimeout(t))
    stopDesktop?.()
  }
}
