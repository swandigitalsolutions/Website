import { useRef, useState } from 'react'
import { TILE_DEMO } from '../data/projects'

const picture = (stem, alt, extra = '') => (
  <picture>
    <source type="image/avif" srcSet={`${stem}.avif`} />
    <img
      src={`${stem}.webp`}
      width={TILE_DEMO.size[0]}
      height={TILE_DEMO.size[1]}
      alt={alt}
      loading="lazy"
      decoding="async"
      draggable="false"
      className={`absolute inset-0 h-full w-full object-cover ${extra}`}
    />
  </picture>
)

/**
 * One real result from the tile visualizer: drag anywhere on the picture (or
 * use the arrow keys) to compare the room as photographed with the tiles
 * applied. Without JavaScript it rests at the halfway point.
 */
export default function BeforeAfter() {
  const [at, setAt] = useState(50)
  const box = useRef(null)
  const dragging = useRef(false)
  const follow = (e) => {
    const r = box.current.getBoundingClientRect()
    setAt(Math.round(Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100))))
  }
  return (
    <div
      ref={box}
      onPointerDown={(e) => {
        dragging.current = true
        e.currentTarget.setPointerCapture(e.pointerId)
        follow(e)
      }}
      onPointerMove={(e) => dragging.current && follow(e)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
      onDragStart={(e) => e.preventDefault()}
      className="relative aspect-[572/666] w-full cursor-ew-resize touch-pan-y select-none overflow-hidden bg-night"
      style={{ '--at': `${at}%` }}
    >
      {picture(TILE_DEMO.after, 'After: the same office with pink marble tiles applied to the walls by the visualizer')}
      {picture(
        TILE_DEMO.before,
        'Before: a small office with plain painted walls, as photographed',
        '[clip-path:inset(0_calc(100%_-_var(--at))_0_0)]',
      )}
      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-night/70 px-3 py-1 text-sm font-medium text-white">
        Before
      </span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-night/70 px-3 py-1 text-sm font-medium text-white">
        After
      </span>
      <input
        type="range"
        min="0"
        max="100"
        step="1"
        value={at}
        onChange={(e) => setAt(+e.target.value)}
        aria-label="Compare before and after: move left to show more of the tiled room"
        aria-valuetext={`${at}% before`}
        className="peer sr-only"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-[var(--at)] w-0.5 -translate-x-1/2 bg-white" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[var(--at)] top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-night shadow-[0_2px_12px_rgb(0_0_0/0.25)] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-red"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7.5 5.5 3 10l4.5 4.5M12.5 5.5 17 10l-4.5 4.5" />
        </svg>
      </div>
    </div>
  )
}
