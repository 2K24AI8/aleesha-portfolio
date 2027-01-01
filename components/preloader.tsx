'use client'

import { useEffect, useState } from 'react'

export function Preloader() {
  const [phase, setPhase] = useState<'play' | 'exit' | 'done'>('play')

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('exit'), 6500)
    const t2 = setTimeout(() => setPhase('done'), 7400)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  if (phase === 'done') return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] grid grid-cols-1 overflow-hidden text-white md:grid-cols-2"
    >
      {/* LEFT / BOTTOM HALF: AI Setup Background + Welcome Text (Splits Left on Exit) */}
      <div
        className={`pointer-events-auto relative order-2 flex h-[44vh] flex-col items-center justify-center overflow-hidden border-t border-purple-500/30 bg-[#080512] px-8 text-center transition-transform duration-900 ease-[cubic-bezier(0.76,0,0.24,1)] md:order-1 md:h-screen md:items-start md:border-t-0 md:border-r md:px-16 md:text-left lg:px-24 ${
          phase === 'exit' ? '-translate-x-full' : 'translate-x-0'
        }`}
      >
        {/* Futuristic AI Cyber Grid */}
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(168,85,247,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(236,72,153,0.22) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />

        {/* Diagonal Glowing AI Light Rays / Beams */}
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-purple-600/30 blur-[90px]" />
        <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-pink-600/25 blur-[85px]" />
        <div
          className="absolute inset-0 opacity-45"
          style={{
            background:
              'repeating-linear-gradient(125deg, transparent 0px, transparent 38px, rgba(168,85,247,0.14) 40px, rgba(56,189,248,0.12) 42px, transparent 44px)',
          }}
        />

        {/* Orbiting HUD Ring behind Text */}
        <div
          style={{ ['--spin-duration' as string]: '18s' }}
          className="spin-slow absolute -right-20 top-1/2 hidden size-80 -translate-y-1/2 rounded-full border border-dashed border-purple-400/25 md:block"
        />

        {/* AI System Status Badge */}
        <div className="relative z-10 inline-flex items-center gap-2 rounded-full border border-purple-400/40 bg-purple-950/50 px-3.5 py-1 font-mono text-[10px] font-semibold tracking-[0.28em] text-pink-300 uppercase shadow-[0_0_20px_rgba(168,85,247,0.3)] backdrop-blur-md">
          <span className="size-1.5 animate-ping rounded-full bg-emerald-400" />
          SYSTEM INITIALIZED · WELCOME TO
        </div>

        {/* Main Title */}
        <h2 className="relative z-10 mt-4 bg-gradient-to-r from-white via-purple-200 to-pink-300 bg-clip-text text-4xl font-bold tracking-tight text-transparent drop-shadow-[0_0_25px_rgba(168,85,247,0.4)] sm:text-5xl lg:text-6xl">
          Aleesha&apos;s Orbit
        </h2>

        {/* Subtitle */}
        <p className="relative z-10 mt-3 max-w-md text-sm leading-relaxed text-purple-100/85 sm:text-base">
          AI &amp; ML Engineer · LLM &amp; RAG Architect · Crafting intelligent neural experiences.
        </p>

        {/* Tech HUD Footer Line */}
        <div className="relative z-10 mt-6 flex items-center gap-3 font-mono text-[11px] tracking-widest text-purple-300/80">
          <span className="h-[1px] w-8 bg-gradient-to-r from-pink-400 to-purple-400" />
          <span>@THEORBITAI // NEURAL STUDIO</span>
        </div>
      </div>

      {/* RIGHT / TOP HALF: Full-Height Video (Splits Right on Exit) */}
      <div
        className={`pointer-events-auto relative order-1 h-[56vh] w-full overflow-hidden bg-[#0b0716] transition-transform duration-900 ease-[cubic-bezier(0.76,0,0.24,1)] md:order-2 md:h-screen ${
          phase === 'exit' ? 'translate-x-full' : 'translate-x-0'
        }`}
      >
        <video
          src="/aleesha-intro.mp4"
          autoPlay
          muted
          playsInline
          onEnded={() => setPhase('exit')}
          className="h-full w-full object-cover object-top"
        />

        {/* Glowing Center Seam Line */}
        <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[2px] bg-gradient-to-b from-transparent via-pink-400/70 to-transparent shadow-[0_0_15px_#f472b6] md:block" />

        {/* Subtle Skip Button */}
        <button
          type="button"
          onClick={() => setPhase('exit')}
          className="absolute right-6 bottom-6 z-20 rounded-full border border-purple-400/40 bg-[#080512]/80 px-4 py-1.5 font-mono text-[11px] tracking-wider text-purple-100 uppercase shadow-[0_0_20px_rgba(168,85,247,0.35)] backdrop-blur-md transition hover:border-pink-400 hover:text-white"
        >
          Skip Intro →
        </button>
      </div>
    </div>
  )
}
