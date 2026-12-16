// Contact form rules and delivery, kept apart from the form's markup.
import { SERVICE_AREAS } from '../data/home-services.js'

// FormSubmit forwards each enquiry to this inbox. The address is already
// activated there; changing it triggers a one-time activation email.
const INBOX = 'swandigitalsolutions@gmail.com'
export const FORM_ACTION = `https://formsubmit.co/${INBOX}`
const AJAX_ACTION = `https://formsubmit.co/ajax/${INBOX}`

export const SERVICE_OPTIONS = [...SERVICE_AREAS.map((s) => s.name), 'Internship programme', 'Not sure yet']
export const BUDGET_OPTIONS = ['Under ₹50,000', '₹50,000 to ₹1 lakh', '₹1 lakh to ₹3 lakh', '₹3 lakh to ₹10 lakh', 'Above ₹10 lakh']

export const EMPTY = { name: '', email: '', phone: '', service: '', budget: '', message: '' }

export function validate(f) {
  const e = {}
  if (f.name.trim().length < 2) e.name = 'Enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Enter an email address like name@company.com.'
  const digits = f.phone.replace(/\D/g, '').length
  if (digits < 10 || digits > 15) e.phone = 'Enter a phone number with at least 10 digits.'
  if (!f.service) e.service = 'Choose the service you need, or “Not sure yet”.'
  if (f.message.trim().length < 20) e.message = 'Describe your project in a sentence or two.'
  return e
}

/** Plain-text version, used for the WhatsApp and email fallbacks. */
export function asText(f) {
  const lines = [f.message.trim(), '', `Name: ${f.name}`, `Email: ${f.email}`, `Phone: ${f.phone}`, `Service: ${f.service}`]
  if (f.budget) lines.push(`Budget: ${f.budget}`)
  return lines.join('\n')
}

/** Resolves only when the form service confirms it accepted the enquiry.
 *  keepalive lets the request finish even if the visitor leaves the page. */
export async function sendEnquiry(formData, { timeout = 20000 } = {}) {
  const res = await fetch(AJAX_ACTION, {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: formData,
    keepalive: true,
    signal: AbortSignal.timeout(timeout),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok || String(data.success) !== 'true') throw new Error(data.message || `Form service replied ${res.status}`)
}

/** Tries the background send twice before giving up. The form service can
 *  take well over half a minute to answer, so each try gets 45 seconds; the
 *  visitor is never kept waiting for it. */
export async function sendWithRetry(formData) {
  try {
    await sendEnquiry(formData, { timeout: 45000 })
  } catch {
    await new Promise((r) => setTimeout(r, 2000))
    await sendEnquiry(formData, { timeout: 45000 })
  }
}
