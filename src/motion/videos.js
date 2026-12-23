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
  // Stills load as their frame comes near the screen (a hidden device frame
  // never does). scrollMargin reaches into the swiping work row, so the next
  // card's still is ready before it is swiped in.
  const showPoster = (video) => {
    if (video.dataset.poster && !video.poster) video.poster = video.dataset.poster
  }
  const near = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return
        near.unobserve(target)
        showPoster(target)
      }),
    { rootMargin: '50% 0px', scrollMargin: '0px 60%' },
  )
  const play = (video) => {
    showPoster(video)
    video.preload = 'auto'
    video.play().catch(() => {})
  }

  // A recording starts only once the scroll has settled: loading it and
  // waking the decoder mid-swipe would cost a phone frames.
  let lastScroll = 0
  const onScroll = () => {
    lastScroll = performance.now()
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  const visible = new Set()
  const timers = new Map()
  // On a mouse, a recording in a project card plays only while that card is
  // pointed at or holds focus: the five cards sit in one row, and five
  // recordings decoding at once would cost frames. Touch keeps playing what
  // is on screen (the row swipes, so one or two show at a time).
  const hoverPlay = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  const engaged = new Set()
  const cardOf = (video) => (hoverPlay ? video.closest('.work-card') : null)
  const mayPlay = (video) => {
    const card = cardOf(video)
    return !card || engaged.has(card)
  }
  const playWhenSettled = (video) => {
    clearTimeout(timers.get(video))
    const wait = performance.now() - lastScroll
    if (wait < 250) return timers.set(video, setTimeout(() => playWhenSettled(video), 250 - wait))
    timers.delete(video)
    if (visible.has(video) && !video.dataset.userPaused && mayPlay(video)) play(video)
  }

  const watch = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ target: video, isIntersecting }) => {
        if (isIntersecting) {
          visible.add(video)
          if (!video.dataset.userPaused && !still) playWhenSettled(video)
        } else {
          visible.delete(video)
          clearTimeout(timers.get(video))
          video.pause()
        }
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
    near.observe(video)
    watch.observe(video)
    return () => {
      button?.removeEventListener('click', onToggle)
      video.removeEventListener('play', sync)
      video.removeEventListener('pause', sync)
    }
  })

  const cards = hoverPlay ? [...new Set(videos.map((v) => v.closest('.work-card')).filter(Boolean))] : []
  const cardCleanups = cards.map((card) => {
    const own = videos.filter((v) => card.contains(v))
    let hovered = false
    const engage = () => {
      engaged.add(card)
      if (!still) own.forEach((v) => visible.has(v) && playWhenSettled(v))
    }
    // A mouse click focuses the button it lands on; only keyboard focus
    // (:focus-visible) keeps a card playing once the pointer has left it.
    const release = () => {
      if (hovered || card.querySelector(':focus-visible')) return
      engaged.delete(card)
      own.forEach((v) => {
        clearTimeout(timers.get(v))
        v.pause()
      })
    }
    const onEnter = () => {
      hovered = true
      engage()
    }
    const onLeave = () => {
      hovered = false
      release()
    }
    const onFocusIn = () => {
      if (card.querySelector(':focus-visible')) engage()
    }
    const onFocusOut = (e) => {
      if (!card.contains(e.relatedTarget)) setTimeout(release)
    }
    card.addEventListener('pointerenter', onEnter)
    card.addEventListener('pointerleave', onLeave)
    card.addEventListener('focusin', onFocusIn)
    card.addEventListener('focusout', onFocusOut)
    return () => {
      card.removeEventListener('pointerenter', onEnter)
      card.removeEventListener('pointerleave', onLeave)
      card.removeEventListener('focusin', onFocusIn)
      card.removeEventListener('focusout', onFocusOut)
    }
  })

  return () => {
    cardCleanups.forEach((c) => c())
    window.removeEventListener('scroll', onScroll)
    timers.forEach((t) => clearTimeout(t))
    watch.disconnect()
    near.disconnect()
    cleanups.forEach((c) => c())
  }
}
