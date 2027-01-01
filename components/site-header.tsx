'use client'

import { useState } from 'react'
import { FileText, Menu, Sparkles, X } from 'lucide-react'
import { ResumeModal } from './resume-modal'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'Ask AI', href: '#ask' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
]

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [cvOpen, setCvOpen] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-purple-200/60 bg-background/80 backdrop-blur-xl print:hidden">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          {/* Brand Logo */}
          <a href="#top" className="flex items-center gap-2 font-mono text-sm font-bold tracking-tight text-foreground">
            <span className="flex size-7 items-center justify-center rounded-lg bg-gradient-to-tr from-primary to-cyan text-white shadow-xs">
              <Sparkles className="size-3.5" />
            </span>
            <span>theOrbitAI</span>
          </a>

          {/* Desktop Nav */}
          <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right CTA Buttons + Mobile Menu Toggle */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setCvOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-2 text-xs font-semibold text-primary transition hover:bg-primary/20"
            >
              <FileText className="size-3.5" />
              <span>View CV</span>
            </button>

            <a
              href="#contact"
              className="rounded-full bg-gradient-to-r from-primary to-cyan px-4 py-2 text-xs font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5"
            >
              Hire me
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="flex size-9 items-center justify-center rounded-xl border border-border bg-secondary/70 text-foreground lg:hidden"
            >
              {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileOpen && (
          <div className="border-t border-border bg-background/95 px-6 py-4 backdrop-blur-xl lg:hidden">
            <nav className="flex flex-col gap-2">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2 text-sm font-medium text-foreground transition hover:bg-secondary"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>

      <ResumeModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </>
  )
}
