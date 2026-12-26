import { ArrowUpRight } from 'lucide-react'
import BeforeAfter from './BeforeAfter'
import { TILE_DEMO } from '../data/projects'

/** One real result from the tile visualizer, as a before-and-after. */
export default function Difference() {
  return (
    <section id="difference" data-nav="work" data-tone="dark" className="panel band overflow-hidden">
      <div aria-hidden="true" className="glow -right-[20rem] top-[20%] opacity-70" />
      <div className="shell relative">
        <div className="mx-auto max-w-[44rem] text-center">
          <p className="kicker">AI in practice</p>
          <h2 data-split className="mt-4 text-title">
            <span className="block">See the difference</span>
            <span className="tone-2 block">before anything is installed</span>
          </h2>
        </div>

        <div data-in="scale" className="card sheen mt-14 grid overflow-hidden md:mt-20 lg:grid-cols-[minmax(0,30rem)_1fr]">
          <div className="p-3 sm:p-4">
            <div data-sweep className="overflow-hidden rounded-[1.1rem]">
              <div data-island="BeforeAfter">
                <BeforeAfter />
              </div>
            </div>
          </div>
          {/* its lines rise one after another once the card has opened */}
          <div data-stagger className="flex flex-col justify-center p-6 [--lag:250ms] sm:p-10 lg:p-14">
            <p className="text-[0.9375rem] text-muted">{TILE_DEMO.category}</p>
            <h3 className="mt-2 text-heading">
              {TILE_DEMO.title}: {TILE_DEMO.product}
            </h3>
            <p className="mt-4 max-w-[34rem] text-lead text-muted">
              {TILE_DEMO.description} This is one real result from the app: drag the handle to compare the room as
              photographed with the tiles applied.
            </p>
            <p className="mt-3 max-w-[34rem] text-muted">The visualizer is live and still being refined for more accurate previews.</p>
            <a href={TILE_DEMO.href} target="_blank" rel="noreferrer" className="btn btn-light mt-8 self-start">
              Try the visualizer
              <ArrowUpRight size={18} aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
