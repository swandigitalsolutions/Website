// Shared start-up for service and legal pages. In production the HTML is
// pre-rendered, so it is hydrated; startTransition splits that into short tasks.
import React, { startTransition } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { startChat, startFestive, startMotion } from './motion/start'
import { applySeason } from './lib/season'
import './index.css'

// New Year layer in season, by the visitor's own date (lib/season.js).
if (applySeason()) startFestive((el, NewYear) => createRoot(el).render(<NewYear />))

export function bootPage(page) {
  const root = document.getElementById('root')
  const tree = <React.StrictMode>{page}</React.StrictMode>
  if (root.hasChildNodes()) startTransition(() => void hydrateRoot(root, tree))
  else createRoot(root).render(tree)
  // Motion changes the DOM, so it waits until React has taken the page over.
  setTimeout(startMotion, 400)
  startChat((el, Chat) => createRoot(el).render(<Chat />))
}
