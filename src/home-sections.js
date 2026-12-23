// The home page, in order. Sections listed in islands.js run React in the
// browser; the rest ship as plain pre-rendered HTML and are animated, where
// needed, by src/motion/site-motion.js.
import Hero from './components/Hero'
import Services from './components/Services'
import Works from './components/Works'
import Difference from './components/Difference'
import About from './components/About'
import WhySwan from './components/WhySwan'
import Process from './components/Process'
import Team from './components/Team'
import Internships from './components/Internships'
import Contact from './components/Contact'
import { ChristmasOffer } from './components/Festive'

export const HOME_SECTIONS = [
  ['Hero', Hero],
  ['ChristmasOffer', ChristmasOffer], // in season only (lib/season.js)
  ['About', About],
  ['Services', Services],
  ['Works', Works],
  ['Difference', Difference],
  ['Process', Process],
  ['WhySwan', WhySwan],
  ['Team', Team],
  ['Internships', Internships],
  ['Contact', Contact],
]
