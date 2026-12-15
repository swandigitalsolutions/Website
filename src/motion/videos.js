// Project recordings: play while at least 40% on screen, pause otherwise.
// Each has a pause button (moving content longer than five seconds must be
// pausable). With reduced motion nothing starts by itself; the button plays.
export function initVideos() {
  const videos = [...document.querySelectorAll('video[data-autoplay]')]
  if (!videos.length) return () => {}
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // WorkVideo renders each button straight after its video; two videos can
  // share a parent (the lead card has a phone and a desktop recording).
  const toggleFor = (video) =>
    video.nextElementSibling?.matches('[data-video-toggle]') ? video.nextElementSibling : null

  const setButton = (video) => {
    const button = toggleFor(video)
    if (!button) return
    const playing = !video.paused
    const label = button.getAttribute('aria-label').replace(/^(Pause|Play) /, playing ? 'Pause ' : 'Play ')
    button.setAttribute('aria-label', label)
    button.querySelector('[data-icon="pause"]').classList.toggle('hidden', !playing)
    button.querySelector('[data-icon="play"]').classList.toggle('hidden', playing)
  }
  const play = (video) => {
    video.preload = 'auto'
    video.play().catch(() => {})
  }

  const watch = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ target: video, isIntersecting }) => {
        if (isIntersecting && !video.dataset.userPaused && !still) play(video)
        else if (!isIntersecting) video.pause()
      }),
    { threshold: 0.4 },
  )

  const cleanups = videos.map((video) => {
    // The page's own controls replace the browser's.
    video.removeAttribute('controls')
    const button = toggleFor(video)
    const onToggle = (e) => {
      e.preventDefault()
      e.stopPropagation()
      if (video.paused) {
        delete video.dataset.userPaused
        play(video)
      } else {
        video.dataset.userPaused = 'true'
        video.pause()
      }
    }
    const sync = () => setButton(video)
    button?.removeAttribute('hidden')
    button?.addEventListener('click', onToggle)
    video.addEventListener('play', sync)
    video.addEventListener('pause', sync)
    sync()
    watch.observe(video)
    return () => {
      button?.removeEventListener('click', onToggle)
      video.removeEventListener('play', sync)
      video.removeEventListener('pause', sync)
    }
  })

  return () => {
    watch.disconnect()
    cleanups.forEach((c) => c())
  }
}
