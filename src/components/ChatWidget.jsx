import { useEffect, useRef, useState } from 'react'
import { MessageCircle, Mic, Send, Volume2, VolumeX, X } from 'lucide-react'
import { getAnswer } from '../lib/knowledge'

const GREETING = 'Hello. Ask me about our services, process, pricing or how to reach the team.'

// Browser speech APIs (Chrome, Edge, Safari). Undefined elsewhere.
const SpeechRecognition = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition)
const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [overHero, setOverHero] = useState(true)
  const [messages, setMessages] = useState([{ from: 'bot', text: GREETING }])
  const [input, setInput] = useState('')
  const [listening, setListening] = useState(false)
  const [speak, setSpeak] = useState(false)
  const log = useRef(null)
  const field = useRef(null)
  const toggle = useRef(null)
  const recognition = useRef(null)

  // Stay out of the way while the opening section fills the screen.
  useEffect(() => {
    const hero = document.getElementById('top')
    if (!hero) {
      setOverHero(false)
      return
    }
    const watch = new IntersectionObserver(([e]) => setOverHero(e.isIntersecting), { rootMargin: '0px 0px -65% 0px' })
    watch.observe(hero)
    return () => watch.disconnect()
  }, [])

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight })
  }, [messages, open])

  useEffect(() => {
    if (open) field.current?.focus()
  }, [open])

  useEffect(
    () => () => {
      recognition.current?.abort()
      if (canSpeak) window.speechSynthesis.cancel()
    },
    [],
  )

  const send = (raw) => {
    const text = raw.trim()
    if (!text) return
    const answer = getAnswer(text)
    setMessages((m) => [...m, { from: 'user', text }, { from: 'bot', text: answer }])
    setInput('')
    if (speak) {
      window.speechSynthesis.cancel()
      window.speechSynthesis.speak(new SpeechSynthesisUtterance(answer))
    }
  }

  const listen = () => {
    if (listening) {
      recognition.current?.stop()
      return
    }
    const rec = new SpeechRecognition()
    rec.lang = 'en-IN'
    rec.onresult = (e) => send(e.results[0][0].transcript)
    rec.onerror = () => setListening(false)
    rec.onend = () => setListening(false)
    recognition.current = rec
    setListening(true)
    rec.start()
  }

  const close = () => {
    setOpen(false)
    toggle.current?.focus()
  }

  return (
    <div onKeyDown={(e) => e.key === 'Escape' && open && close()}>
      <button
        ref={toggle}
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        aria-label={open ? 'Close chat assistant' : 'Open chat assistant'}
        aria-expanded={open}
        data-tone="dark"
        className={`fixed bottom-1.5 right-4 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-red text-white shadow-[0_10px_30px_-8px_rgb(var(--red)/0.7)] transition-[background-color,opacity,visibility] duration-300 hover:bg-red-deep sm:bottom-6 sm:right-6 ${
          overHero && !open ? 'invisible opacity-0' : ''
        }`}
      >
        {open ? <X size={24} aria-hidden="true" /> : <MessageCircle size={24} strokeWidth={1.75} aria-hidden="true" />}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Chat assistant"
          data-tone="dark"
          className="fixed bottom-20 right-4 z-40 flex h-[min(32rem,70vh)] w-[min(23.5rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-[1.5rem] border border-line/15 bg-coal text-ink shadow-[0_30px_80px_-20px_rgb(0_0_0/0.45)] sm:bottom-24 sm:right-6"
        >
          <div className="flex min-h-[3.75rem] items-center justify-between border-b border-line/15 pl-5 pr-2">
            <p className="font-semibold">Swan assistant</p>
            {canSpeak && (
              <button
                type="button"
                onClick={() => {
                  window.speechSynthesis.cancel()
                  setSpeak((s) => !s)
                }}
                aria-label="Read replies aloud"
                aria-pressed={speak}
                className="inline-flex h-11 w-11 items-center justify-center text-muted hover:text-ink"
              >
                {speak ? <Volume2 size={19} aria-hidden="true" /> : <VolumeX size={19} aria-hidden="true" />}
              </button>
            )}
          </div>

          <div ref={log} role="log" className="flex-1 space-y-3 overflow-y-auto px-5 py-5 text-[0.9375rem] leading-relaxed">
            {messages.map((m, i) => (
              <p key={i} className={`w-fit max-w-[85%] px-4 py-2.5 rounded-2xl ${m.from === 'user' ? 'ml-auto bg-red text-white' : 'bg-ash'}`}>
                {m.text}
              </p>
            ))}
            {listening && <p className="text-muted">Listening</p>}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              send(input)
            }}
            className="flex items-center gap-1 border-t border-line/15 py-2 pl-5 pr-2"
          >
            <input
              ref={field}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              aria-label="Your question"
              placeholder="Type your question"
              className="min-h-[2.75rem] min-w-0 flex-1 bg-transparent placeholder:text-muted focus:outline-none"
            />
            {SpeechRecognition && (
              <button
                type="button"
                onClick={listen}
                aria-label={listening ? 'Stop voice input' : 'Ask by voice'}
                className={`inline-flex h-11 w-11 items-center justify-center hover:text-ink ${listening ? 'text-red' : 'text-muted'}`}
              >
                <Mic size={19} aria-hidden="true" />
              </button>
            )}
            <button type="submit" aria-label="Send" className="inline-flex h-11 w-11 items-center justify-center text-ink">
              <Send size={19} aria-hidden="true" />
            </button>
          </form>
        </div>
      )}
    </div>
  )
}
