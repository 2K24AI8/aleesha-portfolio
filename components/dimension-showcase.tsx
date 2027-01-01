'use client'

import { useState } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight, Layers, Sparkles } from 'lucide-react'

const showcaseSlides = [
  {
    tag: 'FLAGSHIP RAG SYSTEM',
    title: 'AI Contract Risk Analyzer',
    subtitle: 'Legal Clause Auditing · Gemini AI & FAISS Vector Search',
    description:
      'Scans commercial contracts in seconds, flags hidden liability traps with severity scores, and generates structured executive risk reports.',
    badge: 'Python · FastAPI · FAISS',
    gradient: 'from-[#2e1065] via-[#6d28d9] to-[#be185d]',
    href: '#work',
  },
  {
    tag: 'SEMANTIC NLP ENGINE',
    title: 'AI Career Predictor',
    subtitle: 'Transformer Embeddings · Personalized Skill Roadmaps',
    description:
      'Matches academic strengths and interests against real-world AI & tech roles using Sentence Transformers and cosine similarity.',
    badge: 'NLP · Sentence-BERT',
    gradient: 'from-[#1e1b4b] via-[#4338ca] to-[#9333ea]',
    href: '#work',
  },
  {
    tag: 'DESKTOP ARCHITECTURE',
    title: 'Hybrid Library Management',
    subtitle: 'Native Python Engine · Responsive Web Interface',
    description:
      'Combines a fast Python backend with a modern web UI inside a lightweight desktop shell for effortless catalog & record management.',
    badge: 'Python · pywebview · UI',
    gradient: 'from-[#3b0764] via-[#86198f] to-[#db2777]',
    href: '#work',
  },
  {
    tag: 'VISUAL & BRAND SYSTEMS',
    title: 'theOrbitAI Design Studio',
    subtitle: 'UI/UX Prototyping · Graphic Design & Vibe Coding',
    description:
      'Crafting clean, memorable interfaces, brand identities, and interactive AI experiences where engineering precision meets visual art.',
    badge: 'Figma · Next.js · Design',
    gradient: 'from-[#172554] via-[#4f46e5] to-[#c026d3]',
    href: '#contact',
  },
]

export function DimensionShowcase() {
  const [idx, setIdx] = useState(0)
  const [ringTilt, setRingTilt] = useState({ x: 0, y: 0 })

  const prev = () => setIdx((i) => (i - 1 + showcaseSlides.length) % showcaseSlides.length)
  const next = () => setIdx((i) => (i + 1) % showcaseSlides.length)

  const handleRingMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 24
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -24
    setRingTilt({ x: y, y: x })
  }
  return (
    <section className="relative overflow-hidden border-y border-purple-900/50 bg-[#0b0716] py-24 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(236,72,153,0.18),transparent_50%)]"
      />

      <div className="relative mx-auto flex max-w-6xl flex-col gap-24 px-6">
        {/* Part A: 3D Interlocking Rings + Philosophy */}
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col gap-5">
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-pink-300">
              <Sparkles className="size-3.5" />
              Dual Craft · Engineering &amp; Design
            </p>
            <h2 className="text-4xl font-bold leading-[1.04] tracking-tight text-white sm:text-6xl">
              Built to think.{' '}
              <span className="block bg-gradient-to-r from-purple-300 via-pink-300 to-sky-300 bg-clip-text text-transparent">
                Designed to move.
              </span>
            </h2>
            <p className="max-w-lg text-sm leading-relaxed text-purple-200/85 sm:text-base">
              Great AI shouldn&apos;t stay trapped in command lines. I pair deep neural &amp; RAG engineering with
              editorial UI/UX design so every model feels intuitive, fast, and alive.
            </p>
          </div>

          {/* Interactive 3D Interlocking Violet-Pink Rings */}
          <div
            onMouseMove={handleRingMove}
            onMouseLeave={() => setRingTilt({ x: 0, y: 0 })}
            className="relative mx-auto flex h-[280px] w-full max-w-[340px] items-center justify-center"
          >
            <div
              style={{
                transform: `perspective(800px) rotateX(${ringTilt.x}deg) rotateY(${ringTilt.y}deg)`,
              }}
              className="relative flex size-64 items-center justify-center transition-transform duration-200 ease-out"
            >
              {/* Ring 1 */}
              <div
                style={{ ['--spin-duration' as string]: '18s' }}
                className="spin-slow absolute h-52 w-32 rounded-full border-[6px] border-purple-400/80 shadow-[0_0_35px_rgba(168,85,247,0.6),inset_0_0_20px_rgba(168,85,247,0.4)]"
              />
              {/* Ring 2 (Interlocked at Angle) */}
              <div
                style={{ ['--spin-duration' as string]: '14s' }}
                className="spin-slow spin-reverse absolute h-32 w-52 rounded-full border-[6px] border-pink-400/85 shadow-[0_0_35px_rgba(244,114,182,0.6),inset_0_0_20px_rgba(244,114,182,0.4)]"
              />
              {/* Center Glowing Core */}
              <div className="flex size-16 items-center justify-center rounded-full border border-white/30 bg-white/10 font-mono text-[10px] font-bold tracking-wider text-white backdrop-blur-md">
                ORBIT
              </div>
            </div>
          </div>
        </div>

        {/* Part B: 3D Perspective Showcase Carousel ("Your vision. A new dimension.") */}
        <div className="flex flex-col items-center text-center">
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-purple-300">
            <Layers className="size-3.5 text-pink-400" />
            Interactive 3D Stage
          </p>
          <h3 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Your vision.{' '}
            <span className="bg-gradient-to-r from-pink-300 via-purple-200 to-sky-300 bg-clip-text text-transparent">
              A new dimension.
            </span>
          </h3>

          {/* 3D Perspective Stage */}
          <div className="relative mt-12 w-full max-w-4xl">
            <div className="grid items-center gap-5 md:grid-cols-[0.8fr_1.4fr_0.8fr]">
              {/* Left Angled Preview Card */}
              <button
                type="button"
                onClick={prev}
                aria-label="Previous showcase"
                style={{ transform: 'perspective(900px) rotateY(18deg) scale(0.92)' }}
                className="hidden flex-col items-start rounded-2xl border border-purple-400/20 bg-white/5 p-5 text-left opacity-55 transition hover:opacity-85 md:flex"
              >
                <span className="font-mono text-[10px] text-pink-300">
                  {showcaseSlides[(idx - 1 + showcaseSlides.length) % showcaseSlides.length].tag}
                </span>
                <p className="mt-2 text-base font-bold text-white">
                  {showcaseSlides[(idx - 1 + showcaseSlides.length) % showcaseSlides.length].title}
                </p>
              </button>

              {/* Center Active 3D Floating Card */}
              <div
                className={`relative overflow-hidden rounded-3xl border border-white/25 bg-gradient-to-br ${showcaseSlides[idx].gradient} p-7 text-left shadow-[0_25px_70px_-15px_rgba(168,85,247,0.55)] transition-all duration-500 sm:p-9`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-white/25 bg-white/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
                    {showcaseSlides[idx].tag}
                  </span>
                  <span className="font-mono text-xs text-purple-200">
                    0{idx + 1} / 0{showcaseSlides.length}
                  </span>
                </div>

                <h4 className="mt-5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {showcaseSlides[idx].title}
                </h4>
                <p className="mt-1 font-mono text-xs text-pink-200">{showcaseSlides[idx].subtitle}</p>
                <p className="mt-4 text-sm leading-relaxed text-purple-100/90">
                  {showcaseSlides[idx].description}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
                  <span className="font-mono text-xs text-purple-200">{showcaseSlides[idx].badge}</span>
                  <a
                    href={showcaseSlides[idx].href}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#230c4e] shadow-sm transition hover:-translate-y-0.5"
                  >
                    Explore <ArrowUpRight className="size-3.5" />
                  </a>
                </div>
              </div>

              {/* Right Angled Preview Card */}
              <button
                type="button"
                onClick={next}
                aria-label="Next showcase"
                style={{ transform: 'perspective(900px) rotateY(-18deg) scale(0.92)' }}
                className="hidden flex-col items-start rounded-2xl border border-purple-400/20 bg-white/5 p-5 text-left opacity-55 transition hover:opacity-85 md:flex"
              >
                <span className="font-mono text-[10px] text-pink-300">
                  {showcaseSlides[(idx + 1) % showcaseSlides.length].tag}
                </span>
                <p className="mt-2 text-base font-bold text-white">
                  {showcaseSlides[(idx + 1) % showcaseSlides.length].title}
                </p>
              </button>
            </div>

            {/* Bottom Controls */}
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous slide"
                className="flex size-10 items-center justify-center rounded-full border border-purple-400/30 bg-white/10 text-white transition hover:bg-white/20"
              >
                <ChevronLeft className="size-4" />
              </button>

              <div className="flex items-center gap-2">
                {showcaseSlides.map((s, i) => (
                  <button
                    key={s.title}
                    type="button"
                    onClick={() => setIdx(i)}
                    aria-label={`Go to ${s.title}`}
                    className={`h-2 rounded-full transition-all ${
                      i === idx ? 'w-8 bg-gradient-to-r from-purple-400 to-pink-400' : 'w-2 bg-white/30'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={next}
                aria-label="Next slide"
                className="flex size-10 items-center justify-center rounded-full border border-purple-400/30 bg-white/10 text-white transition hover:bg-white/20"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
