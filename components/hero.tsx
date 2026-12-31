import { ArrowDownRight, ArrowUpRight, Award, BadgeCheck, GraduationCap } from 'lucide-react'
import { links, stats } from '@/lib/data'
import { NeuralOrbit } from './neural-orbit'
import { Reveal } from './reveal'

const statIcons = [GraduationCap, BadgeCheck, Award]

export function Hero() {
  return (
    <section id="top" className="mx-auto flex max-w-6xl flex-col gap-16 px-6 pt-16 pb-24 md:pt-24">
      <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
        <div className="flex flex-col gap-7">
          <Reveal className="flex flex-wrap items-center gap-4">
            {/* Executive AI Portrait Avatar */}
            <div className="relative size-20 shrink-0 rounded-2xl bg-gradient-to-tr from-primary via-cyan to-primary p-0.5 shadow-[0_0_28px_-4px_var(--primary)]">
              <img
                src="/aleesha.png"
                alt="Aleesha Mughal — theOrbitAI"
                className="size-full rounded-[14px] object-cover object-top bg-white"
              />
            </div>

            <p className="glass inline-flex w-fit items-center gap-2.5 rounded-full px-3.5 py-1.5 text-xs text-foreground/90">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="live-ping absolute inset-0 rounded-full bg-live" />
                <span className="relative size-2 rounded-full bg-live" />
              </span>
              Open to Remote Jobs, AI Internships, Research &amp; Freelance
            </p>
          </Reveal>

          <Reveal delay={80} className="flex flex-col gap-3">
            <h1 className="text-5xl font-semibold leading-[0.95] tracking-tighter text-balance sm:text-6xl md:text-7xl">
              Aleesha <span className="text-gradient">Mughal</span>
            </h1>
            <p className="font-mono text-sm text-muted-foreground">
              <span className="text-cyan">@</span>theOrbitAI
            </p>
          </Reveal>

          <Reveal delay={160}>
            <p className="text-lg font-medium leading-snug text-foreground/90 text-balance md:text-xl">
              3rd Year BS AI Student • AI &amp; ML Engineer | Vibe Coder &amp; Graphic Designer
            </p>
          </Reveal>

          <Reveal delay={220}>
            <p className="max-w-xl leading-relaxed text-muted-foreground text-pretty">
              <span className="text-foreground">Dream in code, build in reality.</span> I build LLM apps, NLP legal
              risk analyzers, and deep learning models — shipping working products, not just notebooks. Studying BS
              Artificial Intelligence at University of Sindh.
            </p>
          </Reveal>

          <Reveal delay={280} className="flex flex-wrap gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan to-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-[0_0_30px_-6px_var(--primary)] transition-transform hover:-translate-y-0.5"
            >
              View My Work <ArrowDownRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href={links.github}
              target="_blank"
              rel="noreferrer"
              className="glass glow-card inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm"
            >
              GitHub (@2K24AI8) <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href={links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="glass glow-card inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm"
            >
              LinkedIn <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        <Reveal delay={200}>
          <NeuralOrbit />
        </Reveal>
      </div>

      <ul className="grid gap-4 md:grid-cols-3">
        {stats.map((s, i) => {
          const Icon = statIcons[i]
          return (
            <li key={s.label}>
              <Reveal delay={i * 100} className="h-full">
                <div className="glass glow-card flex h-full flex-col gap-4 rounded-2xl p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{s.label}</span>
                    <Icon className="size-5 text-cyan" aria-hidden="true" />
                  </div>
                  <p className="text-2xl font-semibold tracking-tight text-balance">{s.value}</p>
                  <p className="text-sm leading-relaxed text-muted-foreground">{s.detail}</p>
                </div>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
