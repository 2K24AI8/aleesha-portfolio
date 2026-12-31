'use client'

import { useState } from 'react'
import { ArrowUpRight, Briefcase, Check, FlaskConical, Globe, Mail, Send } from 'lucide-react'
import { links } from '@/lib/data'
import { Modal } from './modal'
import { Reveal } from './reveal'

const EMAIL = 'cadetaleesha@gmail.com'

const socials = [
  { label: 'GitHub', handle: '@2K24AI8', href: links.github },
  { label: 'LinkedIn', handle: 'aleesha-mughal', href: links.linkedin },
  { label: 'Instagram', handle: '@theorbitai', href: links.instagram },
  { label: 'Email', handle: EMAIL, href: `mailto:${EMAIL}` },
]

const availability = [
  { icon: Globe, title: 'Remote Roles', text: 'AI/ML engineering and LLM app development, fully remote.' },
  { icon: FlaskConical, title: 'Internships & Research', text: 'AI internships and research collaborations in NLP and deep learning.' },
  { icon: Briefcase, title: 'Freelance', text: 'RAG systems, AI tools, and graphic & UI design projects.' },
]

const fieldClass =
  'w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-cyan focus:outline-none'

export function Contact() {
  const [open, setOpen] = useState(false)
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSending(true)
    setError('')

    const formData = new FormData(e.currentTarget)
    const payload = {
      name: formData.get('name'),
      email: formData.get('reply'),
      topic: formData.get('topic'),
      message: formData.get('message'),
      _subject: `New Portfolio Message (${formData.get('topic')}) — theOrbitAI`,
    }

    try {
      const res = await fetch(`https://formsubmit.co{EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if (res.ok) {
        setSent(true)
      } else {
        setError('Could not send automatically. Please email directly at cadetaleesha@gmail.com')
      }
    } catch {
      setError('Network error. Please email directly at cadetaleesha@gmail.com')
    } finally {
      setSending(false)
    }
  }

  return (
    <footer id="contact" className="scroll-mt-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-6 pt-24 pb-28">
        <Reveal>
          <div className="glass glow-card flex flex-col gap-10 overflow-hidden rounded-3xl p-8 md:p-12">
            <div className="flex flex-col gap-6">
              <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-cyan">
                <span className="h-px w-6 bg-cyan" aria-hidden="true" />
                Hire me
              </p>
              <h2 className="text-4xl font-semibold leading-[1.02] tracking-tighter text-balance md:text-7xl">
                {"Let's build something "}
                <span className="text-gradient">in orbit.</span>
              </h2>
              <p className="max-w-xl leading-relaxed text-muted-foreground text-pretty">
                Currently available for remote roles, internships, and freelance AI &amp; design work. Reach out directly
                at <span className="font-medium text-foreground">{EMAIL}</span> — I usually reply within a day.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSent(false)
                    setError('')
                    setOpen(true)
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan to-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
                >
                  <Send className="size-4" aria-hidden="true" />
                  Send a Message
                </button>
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm transition-colors hover:border-cyan hover:text-cyan"
                >
                  <Mail className="size-4" aria-hidden="true" />
                  {EMAIL}
                </a>
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm transition-colors hover:border-cyan hover:text-cyan"
                >
                  LinkedIn <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <ul className="grid gap-4 md:grid-cols-3">
              {availability.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex flex-col gap-2 rounded-2xl border border-border bg-background/40 p-5">
                  <Icon className="size-5 text-cyan" aria-hidden="true" />
                  <h3 className="font-medium">{title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target={s.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={s.href.startsWith('mailto:') ? undefined : 'noreferrer'}
                className="glass glow-card group flex items-center justify-between gap-4 rounded-2xl p-6"
              >
                <span className="flex flex-col gap-1 overflow-hidden">
                  <span className="text-xl font-semibold tracking-tight">{s.label}</span>
                  <span className="truncate font-mono text-xs text-muted-foreground">{s.handle}</span>
                </span>
                <ArrowUpRight
                  className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan"
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex flex-col justify-between gap-2 font-mono text-xs text-muted-foreground md:flex-row">
          <p>© 2026 Aleesha Mughal · theOrbitAI</p>
          <p>Dream in code, build in reality.</p>
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Send a direct email" eyebrow="cadetaleesha@gmail.com">
        {sent ? (
          <div className="flex flex-col items-start gap-4" role="status">
            <span className="flex size-10 items-center justify-center rounded-full bg-live text-primary-foreground">
              <Check className="size-5" aria-hidden="true" />
            </span>
            <p className="leading-relaxed text-muted-foreground">
              Thank you! Your message has been sent directly to <span className="font-medium text-foreground">{EMAIL}</span>.
              Aleesha will reply soon!
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm text-muted-foreground">Name</label>
                <input id="name" name="name" required maxLength={80} className={fieldClass} />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="reply" className="text-sm text-muted-foreground">Your Email</label>
                <input id="reply" name="reply" type="email" required maxLength={120} className={fieldClass} />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="topic" className="text-sm text-muted-foreground">Topic</label>
              <select id="topic" name="topic" className={fieldClass} defaultValue="Remote Role">
                <option>Remote Role</option>
                <option>AI Internship</option>
                <option>Research Collaboration</option>
                <option>Freelance AI Project</option>
                <option>Graphic / UI Design</option>
                <option>Something else</option>
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-sm text-muted-foreground">Message</label>
              <textarea id="message" name="message" required rows={5} maxLength={2000} className={`${fieldClass} resize-none`} />
            </div>
            {error && <p className="text-xs text-destructive">{error}</p>}
            <button
              type="submit"
              disabled={sending}
              className="inline-flex w-fit items-center gap-2 rounded-full bg-gradient-to-r from-cyan to-primary px-5 py-2.5 text-sm font-medium text-primary-foreground disabled:opacity-60"
            >
              <Send className="size-4" aria-hidden="true" />
              {sending ? 'Sending...' : 'Send Direct Email'}
            </button>
          </form>
        )}
      </Modal>
    </footer>
  )
}
