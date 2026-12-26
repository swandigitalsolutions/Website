// After `vite build`, bake the rendered HTML of every page into dist/ so text,
// headings and links are in the HTML before any JavaScript runs (crawlable
// content, faster first paint). The browser then hydrates it.
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

import { LEGAL_PAGES } from '../src/data/legal.js'
import { ENDS, STARTS } from '../src/lib/season.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const { render, renderLegal } = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href)

// Constant text, so the Content-Security-Policy in vercel.json can allow it by hash.
const LOADER = `(function(){var a=document.currentScript.dataset.app,d=0;function g(){if(d)return;d=1;import(a)}addEventListener('pointerdown',g,{once:true,passive:true});addEventListener('keydown',g,{once:true});function i(){(window.requestIdleCallback||function(f){setTimeout(f,200)})(g,{timeout:1500})}document.readyState==='complete'?i():addEventListener('load',i,{once:true})})()`
const loaderHash = `'sha256-${createHash('sha256').update(LOADER).digest('base64')}'`
if (!fs.readFileSync(path.join(root, 'vercel.json'), 'utf8').includes(loaderHash)) {
  throw new Error(`The page loader changed. Put ${loaderHash} in the script-src of vercel.json.`)
}

// Turns the New Year theme on before the first paint, in season by the
// visitor's own date (same rule as lib/season.js; ?festive=1/0 previews).
// .is-lazy lets the sections below the first screen be laid out afterwards,
// one by one (motion/start.js). A link to a section, opened or tapped, ends
// that at once: the jump needs the true heights of everything above it.
const SEASON = `(function(){var d=new Date(),m=d.getMonth(),t=d.getDate(),q=/[?&]festive=([01])/.exec(location.search),on=q?q[1]==='1':(m===${STARTS.month}&&t>=${STARTS.day})||(m===${ENDS.month}&&t<=${ENDS.day});c=document.documentElement.classList;if(on)c.add('is-festive');if(!location.hash){c.add('is-lazy');addEventListener('click',function(e){if(e.target.closest('a[href*="#"]'))c.remove('is-lazy')},true)}})()`
const seasonHash = `'sha256-${createHash('sha256').update(SEASON).digest('base64')}'`
if (!fs.readFileSync(path.join(root, 'vercel.json'), 'utf8').includes(seasonHash)) {
  throw new Error(`The season script changed. Put ${seasonHash} in the script-src of vercel.json.`)
}

function bake(file, slug, legal = false) {
  const html = fs
    .readFileSync(file, 'utf8')
    .replace(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/g, (_, href) => {
      const css = fs.readFileSync(path.join(dist, href), 'utf8').replace(/<\/style/gi, '<\\/style')
      // The disabled link is never fetched. It tells the app's loader this
      // stylesheet is already here: without it, the first lazy import loaded
      // the whole file again, restarting the fonts and a full page layout.
      return `<style>${css}</style><link rel="stylesheet" href="${href}" disabled>`
    })
    // Paint the pre-rendered page first. The app starts once the page has
    // loaded and the browser is idle, or at once on the first tap or key press.
    .replace(/\s*<link rel="modulepreload"[^>]*>/g, '')
    .replace(
      /<script type="module"[^>]*src="(\/assets\/[^"]+\.js)"[^>]*><\/script>/,
      (_, src) => `<script data-app="${src}">${LOADER}</script>`,
    )
    .replace('</head>', () => `<script>${SEASON}</script></head>`)
  const marker = legal
    ? `<div id="root" data-legal="${slug}"></div>`
    : slug ? `<div id="root" data-service="${slug}"></div>` : '<div id="root"></div>'
  if (!html.includes(marker)) throw new Error(`Root marker not found in ${file}`)
  const filled = marker.replace('></div>', `>${legal ? renderLegal(slug) : render(slug)}</div>`)
  fs.writeFileSync(file, html.replace(marker, () => filled))
}

bake(path.join(dist, 'index.html'))
let count = 1
const servicesDir = path.join(dist, 'services')
if (fs.existsSync(servicesDir)) {
  for (const slug of fs.readdirSync(servicesDir)) {
    bake(path.join(servicesDir, slug, 'index.html'), slug)
    count++
  }
}
for (const page of LEGAL_PAGES) {
  bake(path.join(dist, page.slug, 'index.html'), page.slug, true)
  count++
}
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true })
console.log(`Pre-rendered ${count} pages`)
