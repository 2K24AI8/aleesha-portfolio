import { ArrowDownRight, ArrowUpRight, Award, BadgeCheck, GraduationCap } from 'lucide-react'
import { links, stats } from '@/lib/data'
import { NeuralOrbit } from './neural-orbit'
import { Reveal } from './reveal'

const statIcons = [GraduationCap, BadgeCheck, Award]

function AleeshaAvatar() {
  return (
    <div className="relative size-16 shrink-0 rounded-full bg-gradient-to-tr from-primary via-cyan to-primary p-0.5 shadow-[0_0_24px_-4px_var(--primary)]">
      <div className="size-full overflow-hidden rounded-full bg-gradient-to-b from-[#ede9fe] to-[#fce7f3]">
        <svg viewBox="0 0 120 120" className="size-full" aria-label="Aleesha Mughal AI Avatar">
          <defs>
            <linearGradient id="hijabGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="55%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
            <linearGradient id="hijabShadow" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#6d28d9" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#4c1d95" stopOpacity="0.85" />
            </linearGradient>
            <linearGradient id="niqabGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1e1b2e" />
              <stop offset="100%" stopColor="#0f0d1a" />
            </linearGradient>
            <linearGradient id="skinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fde6d8" />
              <stop offset="100%" stopColor="#f5cbb7" />
            </linearGradient>
          </defs>

          {/* Subtle Tech Sparkles */}
          <circle cx="22" cy="28" r="2" fill="#a855f7" opacity="0.6" />
          <circle cx="98" cy="24" r="2.5" fill="#ec4899" opacity="0.6" />
          <circle cx="102" cy="52" r="1.5" fill="#7c3aed" opacity="0.5" />

          {/* Outer Hijab Drape */}
          <path
            d="M24 120 C22 86, 26 52, 34 36 C42 20, 78 20, 86 36 C94 52, 98 86, 96 120 Z"
            fill="url(#hijabGrad)"
          />

          {/* Hijab Inner Fold Shadow */}
          <path
            d="M35 44 C35 28, 85 28, 85 44 L85 88 C85 98, 35 98, 35 88 Z"
            fill="url(#hijabShadow)"
          />

          {/* Inner Cap Band */}
          <path d="M38 43 Q60 35 82 43 L80 48 Q60 41 40 48 Z" fill="#181526" />

          {/* Upper Face / Forehead & Eye Area */}
          <path
            d="M40 47 Q60 41 80 47 L79 65 Q60 69 41 65 Z"
            fill="url(#skinGrad)"
          />

          {/* Eyebrows */}
          <path d="M44 52 Q50 49.5 55 51.5" stroke="#2d2438" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <path d="M65 51.5 Q70 49.5 76 52" stroke="#2d2438" strokeWidth="1.8" strokeLinecap="round" fill="none" />

          {/* Expressive Eyes */}
          <ellipse cx="50" cy="56.5" rx="4.2" ry="3" fill="#ffffff" />
          <circle cx="50.3" cy="56.5" r="2.3" fill="#23192d" />
          <circle cx="51.1" cy="55.6" r="0.85" fill="#ffffff" />

          <ellipse cx="70" cy="56.5" rx="4.2" ry="3" fill="#ffffff" />
          <circle cx="69.7" cy="56.5" r="2.3" fill="#23192d" />
          <circle cx="70.5" cy="55.6" r="0.85" fill="#ffffff" />

          {/* Eyelashes */}
          <path d="M45.5 55.5 Q50 53 54.5 55.5" stroke="#181526" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <path d="M65.5 55.5 Q70 53 74.5 55.5" stroke="#181526" strokeWidth="1.5" strokeLinecap="round" fill="none" />

          {/* Sleek Black Niqab */}
          <path
            d="M39 62 Q60 66 81 62 L85 120 L35 120 Z"
            fill="url(#niqabGrad)"
          />

          {/* Subtle Niqab Drape Highlight */}
          <path
            d="M46 72 Q60 76 74 72"
            stroke="#ffffff"
            strokeOpacity="0.1"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Hijab Front Scarf Fold */}
          <path
            d="M32 68 Q44 96 60 120 L26 120 Z"
            fill="url(#hijabGrad)"
            opacity="0.92"
          />
          <path
            d="M88 68 Q76 96 60 120 L94 120 Z"
            fill="url(#hijabGrad)"
            opacity="0.85"
          />
        </svg>
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section id="top" className="mx-auto flex max-w-6xl flex-col gap-16 px-6 pt-16 pb-24 md:pt-24">
      <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
        <div className="flex flex-col gap-7">
          <Reveal className="flex flex-wrap items-center gap-4">
            <AleeshaAvatar />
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
