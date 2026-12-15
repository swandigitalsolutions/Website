// Laptop / Tablet / Mobile switch on each project (Works.jsx). Only the frame
// on show is displayed; the hidden recordings report themselves off screen,
// so videos.js pauses them and plays the one that appears.
export function initDevices() {
  const cards = [...document.querySelectorAll('[data-devices]')]
  const small = window.matchMedia('(max-width: 639px)').matches
  const cleanups = cards.map((card) => {
    const stage = card.querySelector('[data-device]')
    const group = card.querySelector('[data-device-switch]')
    if (!stage || !group) return () => {}
    const buttons = [...group.querySelectorAll('[data-show]')]
    const show = (id) => {
      stage.dataset.device = id
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.show === id)))
    }
    const onClick = (e) => {
      const button = e.target.closest('[data-show]')
      if (button) show(button.dataset.show)
    }
    group.addEventListener('click', onClick)
    group.removeAttribute('hidden')
    // A phone visitor first sees the phone version.
    if (small) show('phone')
    return () => group.removeEventListener('click', onClick)
  })
  return () => cleanups.forEach((c) => c())
}
