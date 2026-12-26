// The motion that needs GSAP, for a mouse or trackpad only: site-motion.js
// loads this on a desktop, so a phone never downloads or runs GSAP.
//   - headings split into words, and read-along paragraphs (data-read) into
//     words, ahead of time while the browser is idle, so no split (a full
//     measure of the text) ever lands in the middle of a scroll;
//   - the before/after slider (data-sweep) swings once to invite a drag.
// The entrances themselves stay CSS transitions and scroll-driven animations
// (index.css); site-motion.js starts them.
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(SplitText)

export function initDesktopMotion({ headings, reads }) {
  const splits = []
  const queue = [...headings, ...reads]
  let idleId = 0
  const idle = window.requestIdleCallback || ((cb) => setTimeout(() => cb({ timeRemaining: () => 8 }), 50))
  const cancelIdle = window.cancelIdleCallback || clearTimeout
  const splitSome = (deadline) => {
    while (queue.length && deadline.timeRemaining() > 4) {
      const el = queue.shift()
      if (el.hasAttribute('data-read')) {
        // Each word brightens over its own short stretch of the scroll, in
        // reading order, between the paragraph's top reaching 92% and about
        // 55% of the window (CSS: --r0/--r1 are its start and end).
        // Whole words stay readable as they are; a paragraph may not carry an aria-label.
        const split = SplitText.create(el, { type: 'words', wordsClass: 'read-word', tag: 'span', aria: 'none' })
        const n = split.words.length
        split.words.forEach((word, i) => {
          const at = 6 + (n > 1 ? (i / (n - 1)) * 26 : 0)
          word.style.setProperty('--r0', `${at.toFixed(2)}%`)
          word.style.setProperty('--r1', `${(at + 9).toFixed(2)}%`)
        })
        el.classList.add('is-read')
        splits.push(split)
        continue
      }
      if (el.classList.contains('is-in')) continue // already reached: leave it whole
      const split = SplitText.create(el, {
        type: 'words,lines',
        mask: 'lines',
        linesClass: 'split-line',
        wordsClass: 'split-word',
      })
      split.words.forEach((word, i) => word.style.setProperty('--i', i))
      el.classList.add('by-word', 'is-split')
      el.classList.remove('will-split')
      splits.push(split)
    }
    if (queue.length) idleId = idle(splitSome, { timeout: 1500 })
  }
  idleId = idle(splitSome, { timeout: 1500 })

  // The before/after slider swings once on its own, to show it can be dragged.
  // It is a React island, so the value goes through the input event React
  // listens to. Stops at once if the visitor takes hold of it.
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
  document.querySelectorAll('[data-sweep]').forEach((el) => sweepWatch.observe(el))

  return () => {
    cancelIdle(idleId)
    sweepWatch.disconnect()
    tweens.forEach((t) => t.kill())
    splits.forEach((s) => s.revert())
  }
}
