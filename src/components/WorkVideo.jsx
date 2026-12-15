import { Pause, Play } from 'lucide-react'

/**
 * A silent screen recording of a live project. It is plain HTML: the
 * script in src/motion/videos.js plays it while it is on screen (not with
 * reduced motion) and runs the pause button. Without JavaScript it shows the
 * first frame with the browser's own controls.
 */
export default function WorkVideo({ name, format, title, className = '' }) {
  const stem = `/work/video/${name}-${format}`
  const [w, h] = { desk: [1280, 800], tab: [656, 944], phone: [540, 1080] }[format]
  return (
    <>
      <video
        data-autoplay
        controls
        muted
        loop
        playsInline
        preload="none"
        poster={`${stem}.webp`}
        width={w}
        height={h}
        aria-label={`Screen recording of the ${title} website, scrolling through its pages, without sound`}
        className={`absolute inset-0 h-full w-full object-cover object-top ${className}`}
      >
        <source src={`${stem}.mp4`} type="video/mp4" />
      </video>
      <button
        type="button"
        data-video-toggle
        hidden
        aria-label={`Pause the ${title} recording`}
        className={`absolute right-3 top-3 z-20 flex h-11 w-11 [&[hidden]]:hidden items-center justify-center rounded-full bg-night/60 text-white backdrop-blur transition-colors hover:bg-night/80 ${className}`}
      >
        <Pause size={16} aria-hidden="true" data-icon="pause" />
        <Play size={16} aria-hidden="true" data-icon="play" className="hidden" />
      </button>
    </>
  )
}
