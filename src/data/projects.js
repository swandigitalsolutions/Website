// The projects we feature, shared by the home page portfolio, the service
// pages and the chat assistant. The first is the lead project. `size` is the
// real pixel size of each capture. `video` names the screen recordings in
// public/work/video/: <video>-desk.mp4 (1280×800) and <video>-phone.mp4
// (540×1080), each with a .webp first frame. Made by scripts/record-work.py.

// GB Reality moves to its own domain once it is connected: change this line.
export const GB_REALITY_URL = 'https://gb-reality-website.swandigitalsolutions.workers.dev/'

export const PROJECTS = [
  {
    title: 'GB Reality',
    video: 'gb',
    product: 'Verified plots and property',
    href: GB_REALITY_URL,
    category: 'Real estate website',
    description:
      'A website for a founder-led real estate firm in Devanahalli, North Bengaluru: title-verified plots, land and flats to buy, sell, lease or invest in, with clear legal documentation and a free consultation path.',
    image: '/work/gb-reality.webp',
    size: [1600, 800],
  },
  {
    title: 'KMG Stones',
    video: 'kmg',
    product: 'Temple Stone',
    href: 'https://www.kmgstones.com/',
    category: 'Stone manufacturer website',
    description: 'A brand and product site for temple stone manufacturing, construction, factory work and project enquiries.',
    image: '/work/kmg-stones.webp',
    size: [1600, 779],
  },
  {
    title: 'Next Level Family Restaurant',
    video: 'nextlevel',
    product: 'Home-style cooking',
    href: 'https://www.nextlevelfamilyrestaurant.com/',
    category: 'Restaurant website',
    description:
      'A website for a family restaurant on the Gauribidanur highway in Doddaballapur, with its menu, gallery, story and table bookings.',
    image: '/work/next-level-restaurant.webp',
    size: [1600, 800],
  },
  {
    title: 'VYBORA Dance Club',
    video: 'vybora',
    product: 'Women-Only Dance Club',
    href: 'https://vybora-dance-club-website.vercel.app/',
    category: 'Dance club website',
    description: 'A website for a women-only freestyle dance club in Hyderabad, with weekend sessions, gallery, FAQs and spot booking.',
    image: '/work/vybora-dance-club.webp',
    size: [1600, 800],
  },
  {
    title: 'Pranagni',
    video: 'pranagni',
    product: 'Cold Pressed Groundnut Oil',
    href: 'https://pranagni.myshopify.com/',
    category: 'Shopify storefront',
    description: 'A Shopify store for 100% cold pressed groundnut oil, telling the brand’s purity story alongside its products and process.',
    image: '/work/pranagni-oil.webp',
    size: [1600, 800],
  },
]

// The tile visualizer, shown as one real before-and-after from the app.
export const TILE_DEMO = {
  title: 'SDS Tiles & Ceramics',
  product: 'Virtual Trial Room',
  href: 'https://tile-visualizer-roan.vercel.app/',
  category: 'AI-powered tile visualizer',
  description: 'Customers photograph their own room and preview tile finishes on the walls before anything is installed.',
  before: '/work/tiles-before',
  after: '/work/tiles-after',
  size: [572, 666],
}
