// All scroll-linked motion. Works on finished HTML through data attributes, so
// the sections it animates need no React in the browser:
//   data-reveal="image"  wipes open once, when it enters
//   data-split           heading lines rise out of a mask, once
//   .panel               the section before it settles back as it slides over
//   data-step            giant process numbers drift and brighten
//   data-in              a block rises into place once ("right": slides in)
//   data-stagger         a list's items arrive one after another, once
//   data-grow            a feature card opens out as it scrolls in
//   data-progress        a line that draws itself as the section scrolls
//   data-sweep           the before/after slider swings once to invite a drag
//   .spot                cards light up where the pointer is
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText)

const belowFold = (el) => el.getBoundingClientRect().top > window.innerHeight * 0.92

export function initMotion() {
  const observers = []

  const images = gsap.utils.toArray('[data-reveal="image"]').filter(belowFold)
  images.forEach((el) => el.classList.add('will-reveal'))
  const imageWatch = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return
        e.target.classList.add('is-revealed')
        e.target.classList.remove('will-reveal')
        imageWatch.unobserve(e.target)
      }),
    { rootMargin: '0px 0px -12% 0px' },
  )
  images.forEach((el) => imageWatch.observe(el))
  observers.push(imageWatch)

  const ctx = gsap.context(() => {
    // As a section slides up over the previous one, that one settles back.
    const panels = gsap.utils.toArray('main > section, main > div > section')
    panels.forEach((section, i) => {
      const next = panels[i + 1]
      if (!next || !next.classList.contains('panel')) return
      gsap.to(section, {
        scale: 0.96,
        opacity: 0.65,
        transformOrigin: '50% 100%',
        ease: 'none',
        scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 35%', scrub: true },
      })
    })

    // Single blocks (intros, buttons, forms) rise into place once.
    gsap.utils.toArray('[data-in]').filter(belowFold).forEach((el) => {
      const from = el.dataset.in === 'right' ? { x: 60 } : { y: 40 }
      gsap.from(el, {
        ...from,
        opacity: 0,
        duration: 1.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      })
    })

    // Lists and grids: their items arrive one after another.
    gsap.utils.toArray('[data-stagger]').filter(belowFold).forEach((list) => {
      gsap.from(list.children, {
        y: 56,
        opacity: 0,
        scale: 0.96,
        duration: 1.1,
        stagger: 0.11,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: list, start: 'top 86%', once: true },
      })
    })

    // The lead project opens out from a smaller card as it scrolls in.
    gsap.utils.toArray('[data-grow]').filter(belowFold).forEach((el) => {
      gsap.fromTo(
        el,
        { scale: 0.86, opacity: 0.4 },
        { scale: 1, opacity: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 30%', scrub: 0.6 } },
      )
    })

    // A red line draws itself down through the process steps.
    gsap.utils.toArray('[data-progress]').forEach((el) => {
      gsap.fromTo(
        el,
        { scaleY: 0 },
        { scaleY: 1, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top 70%', end: 'bottom 60%', scrub: 0.4 } },
      )
    })

    gsap.utils.toArray('[data-step]').forEach((el) => {
      gsap.fromTo(
        el,
        { yPercent: 22, opacity: 0.25 },
        { yPercent: -8, opacity: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'center 40%', scrub: true } },
      )
    })
  })

  // Card light follows the pointer (mouse only; no custom cursor).
  const onPointer = (e) => {
    const card = e.target.closest?.('.spot')
    if (!card) return
    const r = card.getBoundingClientRect()
    card.style.setProperty('--x', `${e.clientX - r.left}px`)
    card.style.setProperty('--y', `${e.clientY - r.top}px`)
  }
  if (window.matchMedia('(hover: hover)').matches) document.addEventListener('pointermove', onPointer, { passive: true })

  // Headings are split into lines only as they come near, which keeps this
  // off the main thread while the page loads. As the lines land, the grey
  // second line catches the hero's warm light (.tone-2.is-lit in index.css).
  const splitHeading = (el) =>
    SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      autoSplit: true,
      onSplit: (split) =>
        gsap.from(split.lines, {
          yPercent: 108,
          duration: 1.1,
          stagger: 0.09,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          onStart: () => el.querySelectorAll('.tone-2').forEach((t) => t.classList.add('is-lit')),
        }),
    })
  const headingWatch = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        // Above the screen after a jump: leave it as it is.
        if (!e.isIntersecting) return
        headingWatch.unobserve(e.target)
        ctx.add(() => splitHeading(e.target))
      }),
    { rootMargin: '0px 0px 40% 0px' },
  )
  gsap.utils.toArray('[data-split]').filter(belowFold).forEach((el) => headingWatch.observe(el))
  observers.push(headingWatch)

  // The before/after slider swings once on its own, to show it can be dragged.
  // It is a React island, so the value goes through the input event React
  // listens to. Stops at once if the visitor takes hold of it.
  const sweepWatch = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return
        sweepWatch.unobserve(e.target)
        const input = e.target.querySelector('input[type="range"]')
        if (!input) return
        const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set
        const state = { v: Number(input.value) }
        const tl = gsap.timeline({
          delay: 0.4,
          onUpdate: () => {
            setValue.call(input, String(Math.round(state.v)))
            input.dispatchEvent(new Event('input', { bubbles: true }))
          },
        })
        tl.to(state, { v: 82, duration: 1.1, ease: 'power2.inOut' })
          .to(state, { v: 22, duration: 1.4, ease: 'power2.inOut' })
          .to(state, { v: 50, duration: 1, ease: 'power2.inOut' })
        e.target.addEventListener('pointerdown', () => tl.kill(), { once: true })
        input.addEventListener('keydown', () => tl.kill(), { once: true })
      }),
    { threshold: 0.6 },
  )
  document.querySelectorAll('[data-sweep]').forEach((el) => sweepWatch.observe(el))
  observers.push(sweepWatch)

  return () => {
    document.removeEventListener('pointermove', onPointer)
    observers.forEach((o) => o.disconnect())
    ctx.revert()
  }
}
