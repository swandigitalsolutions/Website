# Swan Digital Solutions website

Vite, React and Tailwind CSS, pre-rendered to static HTML and deployed on Vercel.
Motion is GSAP (ScrollTrigger, SplitText).

## Commands

Needs [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm run dev        # local development, http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve dist/ locally
npm run check:seo  # checks titles, descriptions, links and structured data in dist/
```

`npm run build` also:
1. generates one HTML page per published service and legal page, and
   `public/sitemap.xml` (`scripts/generate-pages.mjs`);
2. bakes every page's content into its HTML (`src/entry-server.jsx`,
   `scripts/prerender.mjs`), so search engines and link previews see real text.

## Where things are

| What | Where |
|---|---|
| Phone, email, WhatsApp, address | `src/data/company.js` (and the structured data in `index.html`) |
| The five services on the home page | `src/data/home-services.js` |
| Service pages: text / which are published | `src/data/services.js` / `src/data/service-list.js` |
| Portfolio | `src/data/projects.js`, images in `public/work/`, recordings in `public/work/video/` |
| Internship programme | `src/data/internship.js` |
| Legal pages | `src/data/legal.js` |
| Chat assistant answers | `src/lib/knowledge.js` |
| Order of the home page sections | `src/home-sections.js` |
| Colours, type, buttons, fields | `src/index.css`, `tailwind.config.js` |

A project needs an image in two sizes, `name.webp` (1600 px wide) and
`name-800.webp`, and its recordings (see Project videos).
Draft services get no page, links or sitemap entry. Only publish claims the
business has confirmed.

## Design

- **Colour**: a black page, near-black cards (`--coal`), and Swan red
  (`--red`) as the only colour: main actions, icons, the reading-progress line
  and the soft light (`.glow`) at the edges of some sections. Tokens are in
  `src/index.css`.
- **Type**: one family, Swan Sans, a subset of Mona Sans (SIL Open Font
  License, `src/fonts/OFL.txt`), weights 400 to 800. Section titles are two
  lines: the second steps back in grey (`.tone-2`). Characters outside Latin
  need a new subset.
- **Layout**: each section after the hero is a `.panel` that slides up over
  the one before it with rounded top corners.

## Motion

- Sections are static HTML. Only the parts listed in `src/islands.js` run React
  on the home page.
- `src/motion/site-motion.js` drives everything scroll-linked: headings rise
  line by line, the section being covered settles back, the giant process
  numbers drift, and cards light up under the mouse. Nothing is hidden unless
  it has loaded. There is no custom cursor, by request.
- `src/motion/videos.js` plays the project recordings while they are on screen
  and runs their pause buttons.
- With `prefers-reduced-motion`, there is no scroll animation and the
  recordings wait to be played.

## Project videos

The recordings in `public/work/video/` are real scroll-throughs of the live
client sites, made by `scripts/record-work.py` (instructions at its top). Run
it again when a site changes.

## Projects

`src/data/projects.js` lists the featured projects (GB Reality first) and the
tile visualizer before-and-after. GB Reality's address is `GB_REALITY_URL` at
the top of that file: change it there when gbreality.in is connected.

## Contact form

`src/components/EnquiryForm.jsx` with rules and delivery in `src/lib/enquiry.js`.
Enquiries go through [FormSubmit](https://formsubmit.co) to the inbox set there.
Changing that inbox triggers a one-time activation email which must be confirmed.
A hidden honeypot field filters bots. If sending fails, the visitor keeps their
text and can send it by WhatsApp or email instead.

## Security headers

`vercel.json` sets a Content-Security-Policy. Any third-party script (for
example Google Analytics) must be added to `script-src` and `connect-src` there,
or browsers will block it. If the page loader in `scripts/prerender.mjs`
changes, the build stops and prints the new hash to paste in.

## SEO

- Canonical domain: `https://www.swandigitalsolutions.com` (the apex redirects to www).
- Home page title, description, sharing tags and business data: `index.html`.
- `public/og-image.jpg` is the link preview image; `public/llms.txt` summarises
  the company for AI assistants.
