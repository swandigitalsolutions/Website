import { useEffect, useRef, useState } from 'react'
import { Check } from 'lucide-react'
import { COMPANY, whatsappHref } from '../data/company'
import { BUDGET_OPTIONS, EMPTY, FORM_ACTION, SERVICE_OPTIONS, asText, sendWithRetry, validate } from '../lib/enquiry'

// How long the filled "Sent" button shows before the card turns over (index.css).
const HOLD_MS = 350

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
// React 18 has no boolean `inert` prop; an empty string sets the attribute.
const inertIf = (on) => (on ? { inert: '' } : {})

/**
 * Compact project enquiry card. On a valid submit the button fills, then the
 * card turns over at once to thank the visitor while the enquiry is sent in
 * the background (lib/enquiry.js). "Send another enquiry" turns it back.
 */
export default function EnquiryForm() {
  const [form, setForm] = useState(EMPTY)
  const [touched, setTouched] = useState({})
  // idle | sending | done | sent | failed
  const [status, setStatus] = useState('idle')
  // which way the card last turned: not yet, over to the back, or back again
  const [side, setSide] = useState('front')
  const [sentName, setSentName] = useState('')
  // The enquiry as text, kept for the WhatsApp and email buttons in case the
  // background send fails after the thank-you has shown.
  const [sentText, setSentText] = useState('')
  const [undelivered, setUndelivered] = useState(false)
  const back = useRef(null)
  const failure = useRef(null)
  const errors = validate(form)

  useEffect(() => {
    const apply = (brief) => setForm((f) => ({ ...f, ...brief }))
    const onBrief = (e) => {
      apply(e.detail)
      try {
        sessionStorage.removeItem('sds_enquiry_brief')
      } catch {
        // Nothing was stored.
      }
    }
    window.addEventListener('sds:enquiry-brief', onBrief)
    try {
      const saved = JSON.parse(sessionStorage.getItem('sds_enquiry_brief') || 'null')
      if (saved) onBrief({ detail: saved })
    } catch {
      // No usable brief.
    }
    // "Discuss a project" links in the services section preselect that service.
    const onClick = (e) => {
      const link = e.target.closest?.('[data-service-enquiry]')
      if (link) apply({ service: link.dataset.serviceEnquiry })
    }
    document.addEventListener('click', onClick)
    // Returning from FormSubmit after a submission made without JavaScript.
    if (new URLSearchParams(window.location.search).get('sent') === '1') {
      setStatus('sent')
      setSide('back')
      window.history.replaceState({}, '', `${window.location.pathname}#contact`)
    }
    return () => {
      window.removeEventListener('sds:enquiry-brief', onBrief)
      document.removeEventListener('click', onClick)
    }
  }, [])

  useEffect(() => {
    if (status === 'sent' && back.current) {
      back.current.focus({ preventScroll: true })
      // Bring the thank-you fully into view, clear of the fixed header.
      const top = back.current.getBoundingClientRect().top
      if (top < 96 || top > window.innerHeight * 0.5)
        window.scrollBy({ top: top - 96, behavior: reducedMotion() ? 'auto' : 'smooth' })
    }
    if (status === 'failed') {
      failure.current?.focus({ preventScroll: true })
      failure.current?.scrollIntoView({ block: 'nearest' })
    }
  }, [status])

  const set = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  const touch = (e) => setTouched((t) => ({ ...t, [e.target.name]: true }))

  const submit = async (e) => {
    e.preventDefault()
    if (status === 'sending' || status === 'done') return
    setTouched({ name: true, email: true, phone: true, service: true, message: true })
    const [first] = Object.keys(errors)
    if (first) {
      document.getElementById(first)?.focus()
      return
    }
    const data = new FormData(e.currentTarget)
    if (data.get('_honey')) return
    // The thank-you shows at once; the enquiry goes in the background. If the
    // form service fails twice, the thank-you offers WhatsApp and email with
    // the enquiry filled in, so it is never lost.
    setSentText(asText(form))
    setUndelivered(false)
    sendWithRetry(data).catch(() => setUndelivered(true))
    setSentName(form.name.trim().split(/\s+/)[0])
    setStatus('done')
    if (!reducedMotion()) await wait(HOLD_MS)
    setStatus('sent')
    setSide('back')
  }

  const again = () => {
    setForm(EMPTY)
    setTouched({})
    setSentName('')
    setUndelivered(false)
    setStatus('idle')
    setSide('again')
    setTimeout(() => document.getElementById('name')?.focus({ preventScroll: true }), reducedMotion() ? 0 : 700)
  }

  const props = (name) => {
    const error = touched[name] && errors[name]
    return {
      id: name,
      name,
      value: form[name],
      onChange: set,
      onBlur: touch,
      className: 'field',
      'aria-invalid': error ? true : undefined,
      'aria-describedby': error ? `${name}-error` : undefined,
    }
  }
  const errorFor = (name) => (touched[name] ? errors[name] : undefined)
  const flipped = status === 'sent'
  const busy = status === 'sending' || status === 'done'
  // A service chosen elsewhere (the chat assistant) may not be one of ours.
  const services = !form.service || SERVICE_OPTIONS.includes(form.service) ? SERVICE_OPTIONS : [...SERVICE_OPTIONS, form.service]
  const label = { sending: 'Sending', done: 'Sent', sent: 'Sent', failed: 'Try again' }[status] || 'Send enquiry'

  return (
    <div className="flip" data-side={side}>
      <div className="flip-inner">
        {/* front: the form */}
        <form
          action={FORM_ACTION}
          method="POST"
          noValidate
          onSubmit={submit}
          aria-labelledby="enquiry-title"
          aria-busy={busy}
          className="face card p-5 sm:p-7"
          {...inertIf(flipped)}
          aria-hidden={flipped || undefined}
        >
          <input type="hidden" name="_subject" value="New project enquiry from the website" />
          <input type="hidden" name="_template" value="table" />
          <input type="hidden" name="_captcha" value="false" />
          <input type="hidden" name="_next" value={`https://${COMPANY.website}/?sent=1#contact`} />
          {/* honeypot: people never see it, bots fill it in */}
          <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

          <h3 id="enquiry-title" className="text-subhead">
            Start your project
          </h3>
          <p className="mt-1 text-[0.9375rem] text-muted">Takes about a minute. Budget is optional.</p>

          <div className="mt-5 grid gap-x-3 gap-y-4 sm:grid-cols-2">
            <Field id="name" label="Full name" error={errorFor('name')}>
              <input type="text" autoComplete="name" required {...props('name')} />
            </Field>
            <Field id="phone" label="Phone" error={errorFor('phone')}>
              <input type="tel" inputMode="tel" autoComplete="tel" required {...props('phone')} />
            </Field>
            <Field id="email" label="Business email" error={errorFor('email')} className="sm:col-span-2">
              <input type="email" inputMode="email" autoComplete="email" required {...props('email')} />
            </Field>
            <Field id="service" label="Service" error={errorFor('service')}>
              <Select required placeholder="Choose one" options={services} {...props('service')} />
            </Field>
            <Field id="budget" label="Budget" optional>
              <Select placeholder="Prefer to discuss" options={BUDGET_OPTIONS} {...props('budget')} />
            </Field>
            <Field id="message" label="About the project" error={errorFor('message')} className="sm:col-span-2">
              <textarea
                rows={3}
                required
                placeholder="What you want to build or improve, and when you need it"
                {...props('message')}
                className="field resize-y"
              />
            </Field>
          </div>

          {status === 'failed' && (
            <div ref={failure} tabIndex={-1} role="alert" className="enquiry-error mt-5 border-l-2 border-red pl-4 text-[0.9375rem] outline-none">
              <p className="font-[560]">Your enquiry was not sent</p>
              <p className="mt-0.5 text-muted">
                The form service did not accept it. Your details are still here. Try again, or send them another way:
              </p>
              <div className="mt-1 flex flex-wrap gap-x-6">
                <a href={whatsappHref(asText(form))} target="_blank" rel="noreferrer" className="link">
                  <span>Send on WhatsApp</span>
                </a>
                <a href={`${COMPANY.emailHref}?subject=${encodeURIComponent('Project enquiry')}&body=${encodeURIComponent(asText(form))}`} className="link">
                  <span>Send by email</span>
                </a>
              </div>
            </div>
          )}

          <button type="submit" aria-disabled={busy} data-state={status} className="btn btn-primary send mt-6 w-full">
            <span aria-hidden="true" className="send-fill" />
            <span key={label} className="send-text">
              {label === 'Sent' && <Check size={18} strokeWidth={3} aria-hidden="true" />}
              {label}
              {status === 'sending' && <span className="send-dots" aria-hidden="true" />}
            </span>
          </button>
          <p className="mt-3 text-center text-[0.875rem] text-muted">
            We use these details only to reply to you.{' '}
            <a href="/privacy-policy/" className="text-ink underline underline-offset-4">
              Privacy Policy
            </a>
          </p>
        </form>

        {/* back: the confirmation */}
        <div
          ref={back}
          tabIndex={-1}
          role="status"
          className="face face-back card flex flex-col justify-center p-6 outline-none sm:p-8"
          {...inertIf(!flipped)}
          aria-hidden={!flipped || undefined}
        >
          {flipped && (
            <>
              <span className="seal" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="h-8 w-8">
                  <path d="M5 12.5l4.5 4.5L19 7.5" className="seal-check" />
                </svg>
              </span>
              <h3
                className="arrive mt-6 text-[clamp(1.5rem,1.2rem+1vw,2rem)] font-bold leading-tight tracking-[-0.02em]"
                style={{ '--i': 1 }}
              >
                {sentName ? `Thanks for contacting us, ${sentName}!` : 'Thanks for contacting us!'}
              </h3>
              <p className="arrive mt-3 text-muted" style={{ '--i': 2 }}>
                Your enquiry is with our team. We will contact you soon, usually within one business day.
              </p>
              <ol className="arrive mt-6 grid gap-3 text-[0.9375rem]" style={{ '--i': 3 }} aria-label="What happens next">
                {['Enquiry received', 'We reply within one business day', 'A short call to plan the next steps'].map((t, i) => (
                  <li key={t} className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[0.75rem] font-semibold ${
                        i === 0 ? 'bg-red text-white' : 'border border-white/20 text-muted'
                      }`}
                    >
                      {i === 0 ? <Check size={13} strokeWidth={3.5} /> : i + 1}
                    </span>
                    <span className={i === 0 ? 'font-[560]' : 'text-muted'}>
                      {t}
                      {i === 0 && <span className="sr-only"> (done)</span>}
                    </span>
                  </li>
                ))}
              </ol>
              {undelivered && (
                <div role="alert" className="mt-6 border-l-2 border-red pl-4 text-[0.9375rem]">
                  <p className="text-muted">
                    Our form service is slow to confirm right now. To be sure it reaches us, send the same message in one tap:
                  </p>
                  <div className="mt-1 flex flex-wrap gap-x-6">
                    <a href={whatsappHref(sentText)} target="_blank" rel="noreferrer" className="link">
                      <span>Send on WhatsApp</span>
                    </a>
                    <a href={`${COMPANY.emailHref}?subject=${encodeURIComponent('Project enquiry')}&body=${encodeURIComponent(sentText)}`} className="link">
                      <span>Send by email</span>
                    </a>
                  </div>
                </div>
              )}
              <div className="arrive mt-7" style={{ '--i': 4 }}>
                <button type="button" onClick={again} className="btn btn-quiet min-h-[2.75rem] px-5 text-[0.9375rem]">
                  Send another enquiry
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

function Field({ id, label, optional, error, className = '', children }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="text-[0.875rem] font-[560]">
        {label}
        {optional && <span className="font-normal text-muted"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-[0.875rem] font-medium text-red">
          {error}
        </p>
      )}
    </div>
  )
}

function Select({ options, placeholder, ...rest }) {
  return (
    <select {...rest}>
      <option value="">{placeholder}</option>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  )
}
