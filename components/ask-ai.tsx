import { AssistantConsole } from './assistant-console'
import { Reveal, SectionHeading } from './reveal'

export function AskAI() {
  return (
    <section id="ask" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading
          eyebrow="Ask my AI"
          title={
            <>
              Interview me, <span className="text-gradient">instantly.</span>
            </>
          }
          description="A CLI-style assistant that knows my résumé by heart. Tap a quick question or type your own — the same assistant also lives in the floating button at the bottom right."
        />
        <Reveal delay={150}>
          <div className="glass glow-card overflow-hidden rounded-2xl">
            <div className="flex items-center justify-between border-b border-border px-5 py-3">
              <span className="flex items-center gap-1.5" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-destructive/80" />
                <span className="size-2.5 rounded-full bg-cyan/80" />
                <span className="size-2.5 rounded-full bg-live/80" />
              </span>
              <span className="font-mono text-xs text-muted-foreground">orbit-ai — ~/aleesha</span>
              <span className="w-10" aria-hidden="true" />
            </div>
            <AssistantConsole variant="terminal" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
