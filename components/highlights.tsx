'use client'

import { Award, BadgeCheck, GraduationCap, Sparkles } from 'lucide-react'
import { Reveal } from './reveal'

const cards = [
  {
    eyebrow: 'ACADEMIC EXCELLENCE',
    headline: '3.93',
    sub: 'Year 1: 3.93 · Year 2: 3.92 CGPA',
    detail: 'BS Artificial Intelligence — University of Sindh, Jamshoro',
    tag: 'Top Merit Standing',
    icon: GraduationCap,
    bar: 'from-violet-600 via-purple-500 to-indigo-500',
    iconBg: 'bg-violet-500/12 text-violet-600 border-violet-300/60',
    tagBg: 'bg-violet-500/10 text-violet-700',
  },
  {
    eyebrow: 'VERIFIED CREDENTIALS',
    headline: '27+',
    sub: 'Global Industry Certifications',
    detail: 'Google, IBM, DeepLearning.AI, Univ. of Virginia & HEC Pakistan',
    tag: '100% Verifiable',
    icon: BadgeCheck,
    bar: 'from-pink-600 via-rose-500 to-purple-600',
    iconBg: 'bg-pink-500/12 text-pink-600 border-pink-300/60',
    tagBg: 'bg-pink-500/10 text-pink-700',
  },
  {
    eyebrow: 'NATIONAL MERIT HONOR',
    headline: '2025',
    sub: 'PM Youth Laptop Scheme Awardee',
    detail: 'Selected on pure academic merit — Sindh, Pakistan',
    tag: 'Merit Scholar',
    icon: Award,
    bar: 'from-emerald-500 via-teal-500 to-cyan-500',
    iconBg: 'bg-emerald-500/12 text-emerald-600 border-emerald-300/60',
    tagBg: 'bg-emerald-500/10 text-emerald-700',
  },
]

export function Highlights() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <ul className="grid gap-5 md:grid-cols-3">
        {cards.map((c, i) => {
          const Icon = c.icon
          return (
            <li key={c.eyebrow}>
              <Reveal delay={i * 100} className="h-full">
                <div className="glass glow-card group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-7 transition-all">
                  <span aria-hidden="true" className={`absolute top-0 right-0 left-0 h-1.5 bg-gradient-to-r ${c.bar}`} />
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                        {c.eyebrow}
                      </span>
                      <span className={`flex size-10 shrink-0 items-center justify-center rounded-2xl border ${c.iconBg}`}>
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                    </div>
                    <p className="text-gradient mt-5 text-4xl font-bold tracking-tight sm:text-5xl">{c.headline}</p>
                    <p className="mt-2 text-base font-semibold text-foreground">{c.sub}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{c.detail}</p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-border/60 pt-4">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-semibold ${c.tagBg}`}>
                      <Sparkles className="size-3" /> {c.tag}
                    </span>
                    <span className="font-mono text-xs font-semibold text-muted-foreground/60">0{i + 1}</span>
                  </div>
                </div>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
