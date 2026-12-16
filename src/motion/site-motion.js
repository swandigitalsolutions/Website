// All scroll motion. Works on finished HTML through data attributes, so the
// sections it animates need no React in the browser:
//   data-reveal="image"  wipes open once, when it enters
//   data-split           heading lines rise out of a mask, once
//   data-in              a block rises into place once ("right": slides in)
//   data-stagger         a list's items arrive one after another, once
//   data-grow            a feature card opens out as it comes in, once
//   data-sweep           the before/after slider swings once to invite a drag
//   .spot                cards light up where the pointer is
// Smoothness first: entrances are CSS transitions (the browser runs them off
// the main thread) started by one IntersectionObserver, so nothing here
// measures the page on scroll. The process numbers and line are CSS
// scroll-driven animations (index.css). GSAP is only used to split headings
// into lines (ahead of time, while idle) and to swing the slider (desktop).
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(SplitText)

export function initMotion() {
  const observers = []
  const fold = window.innerHeight * 0.92

  // One read of every animated element's position, before any style is
  // written, so the page is laid out once (not once per element).
  const pick = (selector) => {
    const els = [...document.querySelectorAll(selector)]
    const tops = els.map((el) => el.getBoundingClientRect().top)
    return els.filter((_, i) => tops[i] > fold)
  }
  const images = pick('[data-reveal="image"]')
  const blocks = pick('[data-in], [data-grow]')
  const lists = pick('[data-stagger]')
  const headings = pick('[data-split]')

  // Writes: hide what is still below the fold, ready to enter.
  images.forEach((el) => el.classList.add('will-reveal'))
  blocks.forEach((el) => el.classList.add('will-in'))
  lists.forEach((list) => {
    ;[...list.children].forEach((child, i) => child.style.setProperty('--i', i))
    list.classList.add('will-in')
  })

  const enter = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return
        enter.unobserve(e.target)
        if (e.target.matches('[data-reveal]')) {
          e.target.classList.replace('will-reveal', 'is-revealed')
        } else {
          e.target.classList.add('is-in')
        }
      }),
    { rootMargin: '0px 0px -12% 0px' },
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

  // Headings: split into lines ahead of time, a few at a time while the
  // browser is idle, so no split (a full measure of the text) ever lands in
  // the middle of a scroll. Each line then rises out of its mask as a CSS
  // transition when the heading enters: nothing runs on the main thread per
  // frame. A heading reached before its turn simply shows.
  const splits = []
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  headings.forEach((el) => el.classList.add('will-split'))
  const headingWatch = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return
        const el = e.target
        headingWatch.unobserve(el)
        el.classList.remove('will-split')
        el.classList.add('is-in')
        // The warm light across the grey line repaints the text each frame:
        // desktop only, where there is power to spare.
        if (fine && el.classList.contains('is-split'))
          el.querySelectorAll('.tone-2').forEach((t) => t.classList.add('is-lit'))
      }),
    { rootMargin: '0px 0px -10% 0px' },
  )
  const queue = [...headings]
  let idleId = 0
  const idle = window.requestIdleCallback || ((cb) => setTimeout(() => cb({ timeRemaining: () => 8 }), 50))
  const cancelIdle = window.cancelIdleCallback || clearTimeout
  const splitSome = (deadline) => {
    while (queue.length && deadline.timeRemaining() > 4) {
      const el = queue.shift()
      if (el.classList.contains('is-in')) continue // already reached: leave it whole
      const split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'split-line' })
      split.lines.forEach((line, i) => line.style.setProperty('--i', i))
      el.classList.add('is-split')
      el.classList.remove('will-split')
      splits.push(split)
    }
    if (queue.length) idleId = idle(splitSome, { timeout: 1500 })
  }
  idleId = idle(splitSome, { timeout: 1500 })
  headings.forEach((el) => headingWatch.observe(el))
  observers.push(headingWatch)

  // Looping hero animations stop once the hero is scrolled away.
  const hero = document.getElementById('top')
  if (hero) {
    const heroWatch = new IntersectionObserver(([e]) => hero.classList.toggle('is-away', !e.isIntersecting))
    heroWatch.observe(hero)
    observers.push(heroWatch)
  }

  // The before/after slider swings once on its own, to show it can be dragged.
  // It is a React island, so the value goes through the input event React
  // listens to. Stops at once if the visitor takes hold of it.
  // Desktop only: on a phone each step re-renders the slider while the visitor
  // is scrolling, and a thumb finds the handle without the hint.
  const tweens = []
  const sweepWatch = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return
        sweepWatch.unobserve(e.target)
        const input = e.target.querySelector('input[type="range"]')
        if (!input) return
        const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set
        const state = { v: Number(input.value) }
        let last = state.v
        const tl = gsap.timeline({
          delay: 0.4,
          onUpdate: () => {
            const v = Math.round(state.v)
            if (v === last) return
            last = v
            setValue.call(input, String(v))
            input.dispatchEvent(new Event('input', { bubbles: true }))
          },
        })
        tl.to(state, { v: 82, duration: 1.1, ease: 'power2.inOut' })
          .to(state, { v: 22, duration: 1.4, ease: 'power2.inOut' })
          .to(state, { v: 50, duration: 1, ease: 'power2.inOut' })
        tweens.push(tl)
        e.target.addEventListener('pointerdown', () => tl.kill(), { once: true })
        input.addEventListener('keydown', () => tl.kill(), { once: true })
      }),
    { threshold: 0.6 },
  )
  if (fine) document.querySelectorAll('[data-sweep]').forEach((el) => sweepWatch.observe(el))
  observers.push(sweepWatch)

  return () => {
    document.removeEventListener('pointermove', onPointer)
    observers.forEach((o) => o.disconnect())
    cancelIdle(idleId)
    tweens.forEach((t) => t.kill())
    splits.forEach((s) => s.revert())
  }
}
