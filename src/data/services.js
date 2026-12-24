// Content of the service pages at /services/<slug>/.
//
// Names and published/draft status live in ./service-list.js. Only published
// services are built, linked and listed in sitemap.xml; drafts produce no URL
// at all until they are reviewed and switched to 'published' there.
//
// Every published claim here is taken from content already on the site
// (service cards, process, project data) or from confirmed business facts.
// Do not add claims (numbers, guarantees, platforms, client results) that
// have not been confirmed by the business.
//
// After editing, `npm run build` regenerates the page HTML and sitemap.xml.
// This file is imported by Node build scripts, so keep it plain JS (no JSX).
import { SERVICE_LIST } from './service-list.js'

const CONTENT = [
  {
    slug: 'website-development',
    art: 'web',
    title: 'Website Design Company in Devanahalli, Bangalore | Swan Digital',
    description:
      'Website designers and developers in Devanahalli, Bengaluru. Swan Digital Solutions designs and builds fast, modern business websites that turn visitors into customers.',
    h1: 'Website design & development company in Devanahalli',
    intro:
      'Swan Digital Solutions is a website design and development company in Devanahalli. We design and build fast, modern websites that represent your brand and turn visitors into customers, for businesses across Devanahalli, the airport area and Bengaluru (Bangalore), and for clients further away remotely.',
    featuresHeading: 'Websites built around your business',
    features: [
      { title: 'Business websites', desc: 'Fast, modern websites built to represent your brand and convert visitors into customers.' },
      { title: 'E-commerce websites', desc: 'Online stores that present your products clearly and make ordering simple.' },
      { title: 'Hotel & restaurant websites', desc: 'Booking-ready sites with menus, galleries and reservations built for hospitality.' },
      { title: 'On-brand design', desc: 'A premium, on-brand interface, reviewed with you until it feels exactly right.' },
      { title: 'Clean, fast code', desc: 'Built on modern frameworks and best practice, so pages stay quick and secure.' },
      { title: 'Maintenance after launch', desc: 'Ongoing updates, security patches and performance monitoring, handled for you.' },
    ],
    related: ['GB Reality', 'KMG Stones', 'Next Level Family Restaurant', 'VYBORA Dance Club', 'Pranagni'],
    faqs: [
      {
        q: 'Are you a website design company in Devanahalli?',
        a: 'Yes. Swan Digital Solutions is a website design and development company based in Devanahalli, Bengaluru. Our work includes the website for GB Reality, a real estate firm in Devanahalli.',
      },
      {
        q: 'Do you work with businesses outside Devanahalli?',
        a: 'Yes. We are based in Devanahalli, serve businesses in Bengaluru, and work with clients elsewhere remotely.',
      },
      {
        q: 'How much does a website cost?',
        a: 'Pricing is scoped to the project. Share your requirements through the contact form or call +91 83105 79306 to request a quote.',
      },
      {
        q: 'How long does it take to build a website?',
        a: 'Timelines depend on the project’s scope. Share your requirements with the team to discuss a suitable plan.',
      },
      {
        q: 'Do you support the website after launch?',
        a: 'Yes. Our website maintenance service covers ongoing updates, security patches and performance monitoring.',
      },
    ],
  },
  {
    slug: 'software-development',
    art: 'software',
    title: 'Software Development Company in Devanahalli, Bangalore | Swan Digital',
    description:
      'Software development company in Devanahalli, Bengaluru, building custom web applications, ERP and business software, and school management systems.',
    h1: 'Software development company in Devanahalli',
    intro:
      'From custom web applications to business management software and school management systems, Swan Digital Solutions builds software engineered around your exact workflow — not a template. We are a software company based in Devanahalli and work with organisations across Devanahalli and Bengaluru (Bangalore).',
    featuresHeading: 'Software shaped around how you work',
    features: [
      { title: 'Custom web applications', desc: 'Tailored web apps engineered around your exact workflow, not a template.' },
      { title: 'Business management software', desc: 'Custom internal tools that streamline operations, inventory and reporting.' },
      { title: 'School management systems', desc: 'End-to-end platforms for admissions, attendance, fees and communication.' },
      { title: 'Role-based access', desc: 'Separate sign-in paths for each role — like the Admin, Teacher and Parent logins in our school portal.' },
      { title: 'Multi-business workspaces', desc: 'One system for related businesses — StoneQuarryERP has dedicated workspaces for KMG Stones and Murudeshwara Stones.' },
    ],
    related: [],
    faqs: [
      {
        q: 'Are you a software company in Devanahalli?',
        a: 'Yes. Swan Digital Solutions is a software development company based in Devanahalli, Bengaluru, building custom web applications, ERP portals and school management systems.',
      },
      {
        q: 'What kind of software do you build?',
        a: 'Custom web applications, business management software such as ERP portals, and school management systems. Our work includes an ERP portal for stone businesses and a school portal with separate Admin, Teacher and Parent sign-ins.',
      },
      {
        q: 'Do you work with businesses outside Devanahalli?',
        a: 'Yes. We are based in Devanahalli, serve businesses in Bengaluru, and work with clients elsewhere remotely.',
      },
      {
        q: 'How much does custom software cost?',
        a: 'Pricing is scoped to the project. Share your requirements through the contact form or call +91 83105 79306 to request a quote.',
      },
      {
        q: 'How long does a software project take?',
        a: 'Timelines depend on the project’s scope. Share your requirements with the team to discuss a suitable plan.',
      },
    ],
  },
  {
    slug: 'school-management-software',
    art: 'software',
    title: 'School Management Software in Devanahalli, Bangalore | Swan Digital',
    description:
      'School management software for admissions, attendance, fees and parent communication, built by Swan Digital Solutions in Devanahalli, Bengaluru.',
    h1: 'School management software in Devanahalli',
    intro:
      'Swan Digital Solutions builds school management systems that bring admissions, attendance, fees and communication into one platform. We are based in Devanahalli and work with schools and institutes across Devanahalli and Bengaluru (Bangalore).',
    featuresHeading: 'One system for your whole school',
    features: [
      { title: 'Admissions', desc: 'Manage student admissions in one place instead of across paper files and spreadsheets.' },
      { title: 'Attendance', desc: 'Keep attendance records organised and available to the right staff.' },
      { title: 'Fee management', desc: 'Track school fees alongside each student’s record.' },
      { title: 'Parent communication', desc: 'Keep communication between the school and parents in one system.' },
      { title: 'Admin, Teacher and Parent logins', desc: 'Separate sign-in paths for each role, as in our J S Public Pre Primary School portal.' },
    ],
    related: [],
    faqs: [
      {
        q: 'What does your school management software include?',
        a: 'Our school management systems cover admissions, attendance, fees and communication, with separate sign-ins for roles such as Admin, Teacher and Parent.',
      },
      {
        q: 'Do you build school software for schools in Bengaluru?',
        a: 'Yes. We are based in Devanahalli, serve schools and institutes in Bengaluru, and work with clients elsewhere remotely.',
      },
      {
        q: 'How much does school management software cost?',
        a: 'Pricing is scoped to the school’s requirements. Use the contact form or call +91 83105 79306 to request a quote.',
      },
    ],
  },
  {
    slug: 'erp-software',
    art: 'software',
    title: 'ERP Software Company in Devanahalli, Bangalore | Swan Digital',
    description:
      'Custom ERP and business management software for operations, inventory and reporting, from Swan Digital Solutions in Devanahalli, Bengaluru.',
    h1: 'ERP & business software in Devanahalli',
    intro:
      'Swan Digital Solutions builds custom ERP and business management software that streamlines operations, inventory and reporting around the way your team already works. We are based in Devanahalli and work with businesses across Devanahalli and Bengaluru (Bangalore).',
    featuresHeading: 'Run your business from one system',
    features: [
      { title: 'Operations management', desc: 'Custom internal tools that bring day-to-day work into one place.' },
      { title: 'Inventory', desc: 'Keep stock and materials visible to the people who manage them.' },
      { title: 'Reporting', desc: 'Reports and dashboards built around the numbers your business uses.' },
      { title: 'Role-based access', desc: 'Give each team member access to the parts of the system they need.' },
      { title: 'Multi-business workspaces', desc: 'One system for related businesses: StoneQuarryERP has workspaces for KMG Stones and Murudeshwara Stones.' },
    ],
    related: [],
    faqs: [
      {
        q: 'Do you build custom ERP software?',
        a: 'Yes. We build ERP portals and business management software around your workflow, including StoneQuarryERP for stone businesses.',
      },
      {
        q: 'Do you work with businesses in Bengaluru?',
        a: 'Yes. We are based in Devanahalli, serve businesses in Bengaluru, and work with clients elsewhere remotely.',
      },
      {
        q: 'How much does ERP software cost?',
        a: 'Pricing is scoped to the project. Use the contact form or call +91 83105 79306 to request a quote.',
      },
    ],
  },
  {
    slug: 'hotel-restaurant-websites',
    art: 'web',
    title: 'Hotel & Restaurant Website Design in Devanahalli | Swan Digital',
    description:
      'Booking-ready hotel and restaurant websites with menus, galleries and reservations, designed by Swan Digital Solutions in Devanahalli, Bengaluru.',
    h1: 'Hotel & restaurant websites in Devanahalli',
    intro:
      'Swan Digital Solutions designs booking-ready websites for hotels, resorts, restaurants and cafes, with menus, galleries and reservations built for hospitality. We are based in Devanahalli and work with businesses across Devanahalli and Bengaluru (Bangalore).',
    featuresHeading: 'Websites made for hospitality',
    features: [
      { title: 'Reservations and enquiries', desc: 'Clear paths that turn visitors into booking enquiries.' },
      { title: 'Menus', desc: 'Easy-to-read menus that work well on a guest’s phone.' },
      { title: 'Photo galleries', desc: 'Show your rooms, food and spaces at their best.' },
      { title: 'Mobile-first design', desc: 'Fast pages designed for guests searching on the go.' },
      { title: 'Maintenance after launch', desc: 'Ongoing updates, security patches and performance monitoring, handled for you.' },
    ],
    related: ['Next Level Family Restaurant'],
    faqs: [
      {
        q: 'Can guests make reservations through the website?',
        a: 'Yes. We build booking-ready hotel and restaurant websites with menus, galleries and reservations.',
      },
      {
        q: 'Do you work with hotels and restaurants in Bengaluru?',
        a: 'Yes. We are based in Devanahalli, serve businesses in Bengaluru, and work with clients elsewhere remotely.',
      },
      {
        q: 'How much does a hotel or restaurant website cost?',
        a: 'Pricing is scoped to the project. Use the contact form or call +91 83105 79306 to request a quote.',
      },
    ],
  },
  {
    slug: 'ai-solutions',
    art: 'ai',
    title: 'AI Solutions & Automation in Devanahalli, Bangalore | Swan Digital',
    description:
      'Practical AI features and business automation mapped to real workflows, built by Swan Digital Solutions in Devanahalli, Bengaluru.',
    h1: 'AI solutions & automation in Devanahalli',
    intro:
      'Swan Digital Solutions builds practical AI features and automations around real business workflows, so your team saves time on repetitive work. We are based in Devanahalli and work with businesses across Devanahalli and Bengaluru (Bangalore).',
    featuresHeading: 'AI built around real work',
    features: [
      { title: 'Workflow discovery', desc: 'We start by mapping the work, then decide where AI is genuinely useful.' },
      { title: 'Custom AI features', desc: 'AI features built into your website or business software.' },
      { title: 'Business automation', desc: 'Automations that save your team real hours.' },
      { title: 'Human control', desc: 'Your team stays in charge of the decisions that matter.' },
      { title: 'System integrations', desc: 'Connect AI features to the systems your business already uses.' },
    ],
    related: [],
    faqs: [
      {
        q: 'What AI solutions do you build?',
        a: 'We build practical AI features and automations around real workflows. Our work includes an AI-powered tile visualizer for SDS Tiles & Ceramics.',
      },
      {
        q: 'Do you work with businesses in Bengaluru?',
        a: 'Yes. We are based in Devanahalli, serve businesses in Bengaluru, and work with clients elsewhere remotely.',
      },
      {
        q: 'How much does an AI solution cost?',
        a: 'Pricing depends on the workflow and scope. Use the contact form or call +91 83105 79306 to request a quote.',
      },
    ],
  },
  {
    slug: 'digital-marketing',
    art: 'marketing',
    title: 'Digital Marketing Company in Devanahalli, Bangalore | Swan Digital',
    description:
      'Digital marketing support from Swan Digital Solutions in Devanahalli — SEO, content and campaign support that brings the right traffic to your website.',
    h1: 'Digital marketing services in Devanahalli',
    intro:
      'A website works best when the right people find it. Swan Digital Solutions provides digital marketing support — SEO, content and campaign support — for businesses in Devanahalli and Bengaluru, alongside the websites we build.',
    featuresHeading: 'Bring the right people to your site',
    features: [
      { title: 'Search engine optimization', desc: 'Help your website get found when customers search for what you offer.' },
      { title: 'Social media marketing', desc: 'A consistent presence on the channels your customers already use.' },
      { title: 'Digital advertising', desc: 'Paid campaigns that lead to pages built to answer them.' },
      { title: 'Content and campaign support', desc: 'Content that speaks to the customers you want to reach.' },
    ],
    related: [],
    faqs: [
      {
        q: 'Can you guarantee first place on Google?',
        a: 'No. Search rankings are decided by Google, and no honest provider can guarantee a position.',
      },
      {
        q: 'Do you work with businesses outside Devanahalli?',
        a: 'Yes. We are based in Devanahalli, serve businesses in Bengaluru, and work with clients elsewhere remotely.',
      },
      {
        q: 'How much does digital marketing cost?',
        a: 'Pricing is scoped to the work. Share your goals through the contact form or call +91 83105 79306 to request a quote.',
      },
    ],
  },

  {
    slug: 'business-growth',
    art: 'growth',
    title: 'Business Analysis & IT Consulting in Devanahalli | Swan Digital',
    description:
      'Business analysis, process improvement and technology consulting from Swan Digital Solutions in Devanahalli, Bengaluru, with practical steps for growth.',
    h1: 'Business analysis & growth in Devanahalli',
    intro:
      'Before you invest in software or a new website, it helps to know where technology will make the most difference. Swan Digital Solutions reviews your goals, workflows and opportunities, then identifies practical steps for sustainable growth. We are based in Devanahalli and work with businesses across Devanahalli and Bengaluru (Bangalore).',
    featuresHeading: 'From how you work today to what comes next',
    features: [
      { title: 'Digital transformation', desc: 'Move work that lives on paper, in registers and in spreadsheets into systems your team can share.' },
      { title: 'Business process improvement', desc: 'Map how work moves through your business and remove the steps that slow it down.' },
      { title: 'Technology consulting', desc: 'Plain advice on what to build, what to buy and what to leave alone.' },
      { title: 'Growth-oriented solutions', desc: 'Websites, software and marketing planned around one set of business goals.' },
    ],
    related: [],
    faqs: [
      {
        q: 'Do I need to know what software I want before we talk?',
        a: 'No. Tell us about your business and what you would like to improve. Working out what is worth building is part of this service.',
      },
      {
        q: 'Can you build what you recommend?',
        a: 'Yes. Our team also designs and builds websites, business software and AI solutions, so a plan can move straight into design and development.',
      },
      {
        q: 'Do you work with businesses in Bengaluru?',
        a: 'Yes. We are based in Devanahalli, serve businesses in Bengaluru, and work with clients elsewhere remotely.',
      },
      {
        q: 'How much does it cost?',
        a: 'Pricing is scoped to the work. Share your goals through the contact form or call +91 83105 79306 to request a quote.',
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // DRAFTS — not built, not linked, not in sitemap.xml.
  // Fill in reviewed, accurate content, then set status: 'published' in
  // service-list.js.
  // ---------------------------------------------------------------------------
  {
    slug: 'seo',
    art: 'marketing',
    title: 'SEO Services in Devanahalli & Bengaluru | Swan Digital Solutions',
    description: null, // TODO: confirmed description of the SEO service
    h1: 'SEO services in Devanahalli',
    intro: null, // TODO: what the SEO service includes, in the business's own words
    featuresHeading: 'Get found by local customers',
    features: [], // TODO: confirmed deliverables (e.g. technical SEO, on-page, local SEO / Google Business Profile, reporting)
    related: [], // TODO: only client projects where SEO work was actually delivered
    faqs: [], // TODO
  },
  {
    slug: 'social-media-marketing',
    art: 'marketing',
    title: 'Social Media Marketing in Devanahalli & Bengaluru | Swan Digital Solutions',
    description: null, // TODO
    h1: 'Social media marketing in Devanahalli',
    intro: null, // TODO
    featuresHeading: 'Show up where customers scroll',
    features: [], // TODO: confirmed platforms and deliverables
    related: [], // TODO
    faqs: [], // TODO
  },
]

/** Every service with its content, name and status merged in. */
export const ALL_SERVICES = SERVICE_LIST.map((entry) => {
  const content = CONTENT.find((c) => c.slug === entry.slug)
  if (!content) throw new Error(`No content in services.js for "${entry.slug}"`)
  return { ...content, ...entry }
})

export const PUBLISHED_SERVICES = ALL_SERVICES.filter((s) => s.status === 'published')

export const serviceBySlug = (slug) => PUBLISHED_SERVICES.find((s) => s.slug === slug)
