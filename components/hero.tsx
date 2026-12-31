import { ArrowDownRight, ArrowUpRight, Award, BadgeCheck, GraduationCap, Sparkles } from 'lucide-react'
import { links, stats } from '@/lib/data'
import { Reveal } from './reveal'

const statIcons = [GraduationCap, BadgeCheck, Award]

export function Hero() {
  return (
    <section id="top" className="mx-auto flex max-w-6xl flex-col gap-16 px-6 pt-14 pb-24 md:pt-20">
      <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.85fr]">
        {/* Left Editorial Column */}
        <div className="flex flex-col gap-7">
          <Reveal>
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
              <span className="text-cyan">@</span>theOrbitAI · University of Sindh
            </p>
          </Reveal>

          <Reveal delay={160}>
            <p className="text-lg font-medium leading-snug text-foreground/90 text-balance md:text-xl">
              3rd Year BS AI Student • AI &amp; ML Engineer | Vibe Coder &amp; Graphic Designer
            </p>
          </Reveal>

          <Reveal delay={220}>
            <p className="max-w-xl leading-relaxed text-muted-foreground text-pretty">
              <span className="text-foreground font-medium">Dream in code, build in reality.</span> I build LLM apps,
              NLP legal risk analyzers, and deep learning models — shipping working products, not just notebooks.
            </p>
          </Reveal>

          <Reveal delay={280} className="flex flex-wrap gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-cyan px-6 py-3 text-sm font-medium text-primary-foreground shadow-[0_10px_30px_-8px_var(--primary)] transition-transform hover:-translate-y-0.5"
            >
              View My Work <ArrowDownRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href={links.github}
              target="_blank"
              rel="noreferrer"
              className="glass glow-card inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium"
            >
              GitHub (@2K24AI8) <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href={links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="glass glow-card inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium"
            >
              LinkedIn <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        {/* Right Editorial Portrait + Orbital Frame */}
        <Reveal delay={180} className="relative mx-auto flex w-full max-w-[360px] items-center justify-center">
          {/* Soft Ambient Glow Behind Portrait */}
          <div
            aria-hidden="true"
            className="absolute inset-4 rounded-full bg-gradient-to-tr from-primary/25 via-cyan/20 to-transparent blur-2xl"
          />

          {/* Subtle Rotating Orbital Ring */}
          <div
            aria-hidden="true"
            className="spin-slow pointer-events-none absolute -inset-4 rounded-full border border-dashed border-primary/30"
            style={{ ['--spin-duration' as string]: '45s' }}
          />

          {/* Arch-Topped Editorial Portrait Card */}
          <div className="glass glow-card relative w-full overflow-hidden rounded-t-[160px] rounded-b-3xl p-2.5 shadow-xl">
            <div className="overflow-hidden rounded-t-[150px] rounded-b-2xl bg-gradient-to-b from-secondary to-accent">
              <img
                src="/aleesha.png"
                alt="Aleesha Mughal — theOrbitAI"
                className="aspect-[4/4.6] w-full object-cover object-top"
              />
            </div>

            {/* Bottom Caption Strip inside Portrait Card */}
            <div className="mt-2.5 flex items-center justify-between px-3 py-1.5">
              <div>
                <p className="text-xs font-semibold text-foreground">Aleesha Mughal</p>
                <p className="font-mono text-[10px] text-muted-foreground">AI &amp; ML Builder</p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 font-mono text-[10px] font-medium text-primary">
                <Sparkles className="size-3" /> 3.93 CGPA
              </span>
            </div>
          </div>

          {/* Floating Glass Pill — Top Left */}
          <div className="glass absolute -left-3 top-12 hidden rounded-full px-3.5 py-1.5 text-xs font-medium text-foreground shadow-md sm:flex sm:items-center sm:gap-2">
            <span className="size-2 rounded-full bg-primary" />
            <span>LLMs &amp; RAG</span>
          </div>

          {/* Floating Glass Pill — Bottom Right */}
          <div className="glass absolute -right-3 bottom-16 hidden rounded-full px-3.5 py-1.5 text-xs font-medium text-foreground shadow-md sm:flex sm:items-center sm:gap-2">
            <span className="size-2 rounded-full bg-cyan" />
            <span>Vibe Coder &amp; Designer</span>
          </div>
        </Reveal>
      </div>

      {/* 3 Metrics Strip */}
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
