'use client'

import { ArrowUpRight, Award, BookOpen, GraduationCap, Medal, School, ShieldCheck, Sparkles, Trophy } from 'lucide-react'
import { Reveal, SectionHeading } from './reveal'

const timeline = [
  {
    period: '2024 — 2027 (Current · 3rd Year)',
    title: 'BS in Artificial Intelligence',
    institute: 'University of Sindh, Jamshoro',
    badge: 'CGPA: 3.93 (Yr 1) · 3.92 (Yr 2)',
    detail:
      'Specializing in Machine Learning, Deep Learning, Natural Language Processing, RAG Architectures, and Python AI Engineering. Selected for PM Youth Laptop Scheme 2025 on pure merit.',
    icon: GraduationCap,
    accent: 'from-violet-600 to-pink-500',
  },
  {
    period: 'Higher Secondary (XII)',
    title: 'Intermediate — Medical Science',
    institute: 'Bakhtawar Cadet College for Girls',
    badge: 'Grade: A1 · Best Cadet Award',
    detail:
      'Graduated with top A1 academic distinction while earning the prestigious Best Cadet Award and multiple sports championships — combining cadet discipline with analytical science.',
    icon: BookOpen,
    accent: 'from-purple-600 to-indigo-500',
  },
  {
    period: 'Secondary School (X)',
    title: 'Matriculation — Science',
    institute: 'Bakhtawar Cadet College for Girls',
    badge: 'Grade: A1 · Sports Distinctions',
    detail:
      'Completed secondary schooling in Science with an A1 grade at Bakhtawar Cadet College for Girls, actively excelling in athletics, leadership drills, and academics.',
    icon: School,
    accent: 'from-pink-600 to-rose-500',
  },
]

const featuredPosts = [
  { label: 'Featured Showcase I', href: 'https://lnkd.in' },
  { label: 'Featured Showcase II', href: 'https://lnkd.in/p/dgmD4rRb' },
  { label: 'Featured Showcase III', href: 'https://lnkd.in/p/dZxRqWFV' },
]

export function AboutJourney() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <div className="grid items-start gap-12 lg:grid-cols-[0.95fr_1.25fr]">
        {/* Left Column: Personal Bio, Leadership & Sports */}
        <div className="flex flex-col gap-6">
          <SectionHeading
            eyebrow="About & Education"
            title={
              <>
                Best Cadet discipline meets <span className="text-gradient">applied AI.</span>
              </>
            }
            description="I'm Aleesha Mughal — a third-year BS Artificial Intelligence student at the University of Sindh, Best Cadet Awardee, and alumna of Bakhtawar Cadet College for Girls (Grade A1 in both Matric & Intermediate). Today, I blend leadership, athletics, vibe coding, and graphic design to ship real LLM & NLP products."
          />

          {/* Leadership, Best Cadet & Sports Card */}
          <Reveal delay={100}>
            <div className="glass glow-card relative overflow-hidden rounded-2xl p-6">
              <span
                aria-hidden="true"
                className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-amber-500 via-pink-500 to-violet-600"
              />
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-foreground">
                  <Trophy className="size-5 text-amber-500" />
                  <span>Leadership &amp; Sports Honors</span>
                </span>
                <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-amber-700">
                  BEST CADET
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Honored with the <span className="font-semibold text-foreground">Best Cadet Award</span> at Bakhtawar
                Cadet College for Girls alongside <span className="font-semibold text-foreground">multiple sports certificates</span> — reflecting teamwork, resilience, and leadership under pressure.
              </p>

              <div className="mt-4 flex flex-wrap gap-2 font-mono text-[11px]">
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 font-medium text-primary">
                  <ShieldCheck className="size-3.5" /> Best Cadet Award
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-cyan/10 px-3 py-1 font-medium text-cyan">
                  <Medal className="size-3.5" /> Multiple Sports Certificates
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-3 py-1 font-medium text-emerald-700">
                  <Award className="size-3.5" /> PM Laptop Scholar 2025
                </span>
              </div>
            </div>
          </Reveal>

          {/* Featured LinkedIn Highlights Links */}
          <Reveal delay={160}>
            <div className="glass glow-card flex flex-col gap-3 rounded-2xl p-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                Featured LinkedIn Highlights
              </p>
              <div className="flex flex-wrap gap-2">
                {featuredPosts.map((post) => (
                  <a
                    key={post.href}
                    href={post.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1.5 font-mono text-xs font-semibold text-primary transition hover:-translate-y-0.5 hover:bg-primary/20"
                  >
                    {post.label} <ArrowUpRight className="size-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right Column: Vertical Academic Timeline */}
        <div className="relative pl-6 sm:pl-8">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 w-0.5 bg-gradient-to-b from-primary via-cyan to-primary/20 sm:left-3.5"
          />

          <ul className="flex flex-col gap-6">
            {timeline.map((item, i) => {
              const Icon = item.icon
              return (
                <li key={item.title} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute top-6 -left-[22px] flex size-4 items-center justify-center rounded-full bg-gradient-to-r ${item.accent} ring-4 ring-background sm:-left-[26px]`}
                  />

                  <Reveal delay={i * 110}>
                    <div className="glass glow-card flex flex-col gap-3 rounded-2xl p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-primary">
                          <Sparkles className="size-3.5 text-cyan" />
                          {item.period}
                        </span>
                        <span className="rounded-full border border-primary/25 bg-primary/10 px-3 py-0.5 font-mono text-[11px] font-semibold text-primary">
                          {item.badge}
                        </span>
                      </div>

                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="text-lg font-semibold tracking-tight text-foreground">{item.title}</h3>
                          <p className="text-sm font-medium text-muted-foreground">{item.institute}</p>
                        </div>
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-secondary/70 text-primary">
                          <Icon className="size-5" aria-hidden="true" />
                        </span>
                      </div>

                      <p className="text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
                    </div>
                  </Reveal>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
