// Build-time renderer used by scripts/prerender.mjs to bake each page's HTML.
// Home page sections listed in islands.js are wrapped so the browser can start
// them individually; the others stay as plain HTML and ship no JavaScript.
import React from 'react'
import { renderToString } from 'react-dom/server'
import ServiceRoot from './service-root'
import LegalRoot from './legal-root'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { HOME_SECTIONS } from './home-sections'
import { ISLANDS } from './islands'

const part = ([name, Component]) => {
  const html = renderToString(<Component />)
  return ISLANDS[name] ? `<div data-island="${name}" style="display:contents">${html}</div>` : html
}

const renderHome = () =>
  `${part(['Navbar', Navbar])}<main>${HOME_SECTIONS.map(part).join('')}</main>${part(['Footer', Footer])}`

export const renderLegal = (slug) =>
  renderToString(
    <React.StrictMode>
      <LegalRoot slug={slug} />
    </React.StrictMode>,
  )

export const render = (slug) =>
  slug
    ? renderToString(
        <React.StrictMode>
          <ServiceRoot slug={slug} />
        </React.StrictMode>,
      )
    : renderHome()
