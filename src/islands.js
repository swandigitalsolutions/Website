// Home page sections that need JavaScript to work. Each one loads and starts
// on its own, only when it is needed (see src/main.jsx).
export const ISLANDS = {
  Navbar: () => import('./components/Navbar'),
  Internships: () => import('./components/Internships'),
  EnquiryForm: () => import('./components/EnquiryForm'), // nested in Contact.jsx
  BeforeAfter: () => import('./components/BeforeAfter'), // nested in Difference.jsx
}

// Started shortly after first paint; the rest start as they near the viewport.
// The before/after slider is eager too: it is small, and a drag on it before
// it starts would do nothing.
export const EAGER_ISLANDS = ['Navbar', 'BeforeAfter']
