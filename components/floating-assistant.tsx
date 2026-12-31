'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Sparkles, X } from 'lucide-react'
import { AssistantConsole } from './assistant-console'

export function FloatingAssistant() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3 md:right-6 md:bottom-6">
      <AnimatePresence>
        {open && (
          <motion.div
            id="floating-assistant"
            role="dialog"
            aria-label="Ask Aleesha's AI"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            className="glass flex w-[min(24rem,calc(100vw-2rem))] origin-bottom-right flex-col overflow-hidden rounded-2xl shadow-[0_30px_80px_-20px_var(--primary)]"
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-3">
              <span className="flex items-center gap-2 text-sm font-medium">
                <span className="relative flex size-2" aria-hidden="true">
                  <span className="live-ping absolute inset-0 rounded-full bg-live" />
                  <span className="relative size-2 rounded-full bg-live" />
                </span>
                {"Aleesha's AI"}
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <X className="size-4" aria-hidden="true" />
                <span className="sr-only">Close assistant</span>
              </button>
            </div>
            <AssistantConsole variant="widget" />
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="floating-assistant"
        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan to-primary px-4 py-3 text-sm font-medium text-primary-foreground shadow-[0_10px_40px_-8px_var(--primary)] transition-transform hover:-translate-y-0.5"
      >
        <Sparkles className="size-4" aria-hidden="true" />
        {"Ask Aleesha's AI"}
      </button>
    </div>
  )
}
