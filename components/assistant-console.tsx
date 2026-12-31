'use client'

import { useId, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { cn } from '@/lib/utils'
import { quickPrompts } from '@/lib/data'
import { useAssistant } from '@/hooks/use-assistant'

export function AssistantConsole({ variant }: { variant: 'terminal' | 'widget' }) {
  const { lines, typing, busy, ask, scrollRef } = useAssistant()
  const [input, setInput] = useState('')
  const inputId = useId()
  const terminal = variant === 'terminal'

  function submit(q: string) {
    if (ask(q)) setInput('')
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div
        ref={scrollRef}
        role="log"
        aria-live="polite"
        aria-label="Assistant conversation"
        className={cn(
          'flex flex-col gap-4 overflow-y-auto p-5 text-sm leading-relaxed',
          terminal ? 'h-96 font-mono' : 'h-72',
        )}
      >
        {lines.map((line, i) =>
          terminal ? (
            <p key={i} className={line.role === 'user' ? 'text-cyan' : 'text-foreground/90'}>
              <span className="mr-2 select-none text-muted-foreground">
                {line.role === 'user' ? 'guest@orbit:~$' : 'ai>'}
              </span>
              {line.text}
            </p>
          ) : (
            <p
              key={i}
              className={cn(
                'max-w-[85%] rounded-2xl px-3.5 py-2',
                line.role === 'user'
                  ? 'self-end bg-primary text-primary-foreground'
                  : 'self-start border border-border bg-secondary text-foreground/90',
              )}
            >
              {line.text}
            </p>
          ),
        )}
        {typing !== null && (
          <p
            className={cn(
              terminal ? 'text-foreground/90' : 'max-w-[85%] self-start rounded-2xl border border-border bg-secondary px-3.5 py-2',
            )}
          >
            {terminal && <span className="mr-2 select-none text-muted-foreground">ai&gt;</span>}
            {typing}
            <span className="caret ml-0.5 inline-block h-4 w-1.5 translate-y-0.5 bg-cyan" />
          </p>
        )}
      </div>

      <div className="flex flex-wrap gap-2 border-t border-border px-5 py-3">
        {quickPrompts.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => submit(p)}
            disabled={busy}
            className="rounded-full border border-border bg-background/50 px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-cyan hover:text-cyan disabled:opacity-40"
          >
            {p}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          submit(input)
        }}
        className="flex items-center gap-3 border-t border-border px-5 py-3"
      >
        {terminal && (
          <span className="font-mono text-sm text-cyan" aria-hidden="true">
            $
          </span>
        )}
        <label htmlFor={inputId} className="sr-only">
          Ask a question about Aleesha
        </label>
        <input
          id={inputId}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything about Aleesha…"
          autoComplete="off"
          maxLength={300}
          className={cn(
            'flex-1 bg-transparent text-sm placeholder:text-muted-foreground focus:outline-none',
            terminal && 'font-mono',
          )}
        />
        <button
          type="submit"
          disabled={!input.trim() || busy}
          className="flex size-8 items-center justify-center rounded-full bg-gradient-to-br from-cyan to-primary text-primary-foreground disabled:opacity-40"
        >
          <ArrowUp className="size-4" aria-hidden="true" />
          <span className="sr-only">Send</span>
        </button>
      </form>
    </div>
  )
}
