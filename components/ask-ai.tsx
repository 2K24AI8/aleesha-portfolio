import { Bot, Cpu, Sparkles, Terminal } from 'lucide-react'
import { AssistantConsole } from './assistant-console'
import { Reveal } from './reveal'

export function AskAI() {
  return (
    <section id="ask" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 text-white">
      <div className="grid items-start gap-12 lg:grid-cols-[0.95fr_1.45fr]">
        {/* Left Column: Editorial Heading + Live Agent Spec Card */}
        <div className="flex flex-col gap-7">
          <div className="flex flex-col gap-4">
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-pink-300">
              <span className="h-px w-6 bg-pink-400" aria-hidden="true" />
              Interactive AI Agent
            </p>
            <h2 className="text-3xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl">
              Interview me,{' '}
              <span className="bg-gradient-to-r from-purple-300 via-pink-300 to-sky-300 bg-clip-text text-transparent">
                instantly.
              </span>
            </h2>
            <p className="text-sm leading-relaxed text-purple-200/85 sm:text-base">
              An interactive assistant trained on Aleesha&apos;s résumé, 3.93 CGPA academic record, AI builds, and 27
              certifications. Tap a quick prompt or ask your own question.
            </p>
          </div>

          {/* Live Agent Telemetry Card */}
          <Reveal delay={100}>
            <div className="rounded-2xl border border-purple-400/25 bg-[#1d1438]/90 p-5 shadow-xl backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-purple-400/20 pb-3.5">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-tr from-purple-500 to-pink-500 text-white shadow-md">
                    <Bot className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">theOrbitAI Assistant</p>
                    <p className="font-mono text-[11px] text-purple-300/80">Context: Full Résumé &amp; Projects</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-300">
                  <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  READY
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 font-mono text-xs">
                <div className="rounded-xl border border-purple-400/15 bg-white/5 p-3">
                  <span className="text-[10px] uppercase text-purple-300/70">Specialization</span>
                  <p className="mt-1 font-semibold text-white">LLMs, RAG &amp; NLP</p>
                </div>
                <div className="rounded-xl border border-purple-400/15 bg-white/5 p-3">
                  <span className="text-[10px] uppercase text-purple-300/70">Availability</span>
                  <p className="mt-1 font-semibold text-pink-300">Remote &amp; Freelance</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right Column: High-Contrast Glowing Dark Glass Terminal */}
        <Reveal delay={150}>
          <div className="relative overflow-hidden rounded-3xl border border-purple-400/35 bg-[#1b1233] text-white shadow-[0_0_50px_-12px_rgba(168,85,247,0.45)]">
            {/* Top Neon Gradient Accent Line */}
            <span
              aria-hidden="true"
              className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-sky-400"
            />

            {/* Terminal Title Bar */}
            <div className="flex items-center justify-between border-b border-purple-400/20 bg-[#140d27] px-5 py-3.5">
              <span className="flex items-center gap-2" aria-hidden="true">
                <span className="size-3 rounded-full bg-rose-400/90" />
                <span className="size-3 rounded-full bg-amber-300/90" />
                <span className="size-3 rounded-full bg-emerald-400/90" />
              </span>

              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-purple-200">
                <Terminal className="size-3.5 text-pink-400" />
                orbit-ai — ~/aleesha-mughal
              </span>

              <span className="inline-flex items-center gap-1 rounded-full bg-purple-500/20 px-2.5 py-0.5 font-mono text-[10px] text-purple-200">
                <Sparkles className="size-2.5 text-pink-300" /> v2.6
              </span>
            </div>

            {/* Interactive Console Body (Forced crisp light text on dark background) */}
            <div className="p-2 text-white [&_button]:border-purple-400/30 [&_button]:bg-purple-500/15 [&_button]:text-purple-100 hover:[&_button]:bg-purple-500/30 [&_input]:border-purple-400/30 [&_input]:bg-[#120b24] [&_input]:text-white [&_input]:placeholder:text-purple-300/50 [&_p]:text-purple-100/90">
              <AssistantConsole variant="terminal" />
            </div>

            {/* Bottom Telemetry Bar */}
            <div className="flex items-center justify-between border-t border-purple-400/15 bg-[#140d27]/80 px-5 py-2.5 font-mono text-[11px] text-purple-300/70">
              <span className="inline-flex items-center gap-1.5">
                <Cpu className="size-3.5 text-purple-400" /> Instant Knowledge Retrieval
              </span>
              <span>University of Sindh · BS AI</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
