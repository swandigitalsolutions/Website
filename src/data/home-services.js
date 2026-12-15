// The five service areas shown on the home page, in the hero index and in the
// contact form. `slug` points to a page in service-list.js.
export const SERVICE_AREAS = [
  {
    id: 'websites',
    name: 'Website Development',
    slug: 'website-development',
    art: 'web',
    summary:
      'Fast, carefully designed websites that present your business well and turn visitors into enquiries, bookings and orders.',
    includes: [
      { label: 'Business websites' },
      { label: 'E-commerce websites' },
      { label: 'Hotel and restaurant websites', slug: 'hotel-restaurant-websites' },
      { label: 'Custom web experiences' },
      { label: 'Website maintenance' },
    ],
  },
  {
    id: 'software',
    name: 'Software Development',
    slug: 'software-development',
    art: 'software',
    summary:
      'Software built around the way your team already works, so daily operations run from one system instead of scattered files and registers.',
    includes: [
      { label: 'Custom business applications' },
      { label: 'ERP systems', slug: 'erp-software' },
      { label: 'School management systems', slug: 'school-management-software' },
      { label: 'Business management software' },
      { label: 'Custom web applications' },
    ],
  },
  {
    id: 'ai',
    name: 'AI Solutions & Automation',
    slug: 'ai-solutions',
    art: 'ai',
    summary:
      'Practical AI applied to real work: fewer repetitive tasks for your team and more useful experiences for your customers.',
    includes: [
      { label: 'AI-powered business solutions' },
      { label: 'Intelligent automation' },
      { label: 'Custom AI integrations' },
      { label: 'Practical AI applications' },
    ],
  },
  {
    id: 'marketing',
    name: 'Digital Marketing',
    slug: 'digital-marketing',
    art: 'marketing',
    summary:
      'Help the right people find you. We connect search, social and campaigns to the website they lead to.',
    includes: [
      { label: 'Search engine optimization' },
      { label: 'Social media marketing' },
      { label: 'Digital advertising' },
      { label: 'Content and campaign support' },
    ],
  },
  {
    id: 'growth',
    name: 'Business Analysis & Growth',
    slug: 'business-growth',
    art: 'growth',
    summary:
      'A clear look at how your business runs today, and a practical plan for where technology will make the most difference.',
    includes: [
      { label: 'Digital transformation' },
      { label: 'Business process improvement' },
      { label: 'Technology consulting' },
      { label: 'Growth-oriented solutions' },
    ],
  },
]
