'use client'

import { useEffect, useState } from 'react'

export function Preloader() {
  const [phase, setPhase] = useState<'play' | 'exit' | 'done'>('play')

  useEffect(() => {
    // 6.5s par screen upar slide hona shuru hogi taake poori video (heels + front look) dikhe
    const t1 = setTimeout(() => setPhase('exit'), 6500)
    const t2 = setTimeout(() => setPhase('done'), 7200)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  if (phase === 'done') return null

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#080512] text-white transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        phase === 'exit' ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      {/* Ambient Cosmic Spotlight */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(168,85,247,0.35),rgba(236,72,153,0.16)_45%,transparent_72%)]" />

      {/* 3D Perspective Glowing Runway Floor */}
      <div
        className="pointer-events-none absolute bottom-0 h-[46%] w-[160%] opacity-35"
        style={{
          transform: 'perspective(420px) rotateX(68deg)',
          backgroundImage:
            'linear-gradient(to right, rgba(244,114,182,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(168,85,247,0.35) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Video Container (Cartoon Silhouette ki Jagah) */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="relative h-[58vh] max-h-[460px] aspect-[9/16] overflow-hidden rounded-[2rem] border border-purple-400/50 bg-[#080512] shadow-[0_0_55px_rgba(168,85,247,0.55)]">
          <video
            src="/aleesha-intro.mp4"
            autoPlay
            muted
            playsInline
            onEnded={() => setPhase('exit')}
            className="h-full w-full object-cover"
          />
          {/* Subtle Top & Bottom Cosmic Vignette Blend */}
          <div className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-pink-400/30" />
        </div>

        {/* Welcome Text Below Video */}
        <div className="mt-5 flex flex-col items-center px-6 text-center">
          <span className="font-mono text-[10px] font-semibold tracking-[0.35em] text-pink-300 uppercase">
            Welcome To
          </span>
          <h2 className="mt-1 bg-gradient-to-r from-purple-200 via-pink-200 to-white bg-clip-text text-2xl font-bold tracking-tight text-transparent sm:text-4xl">
            Aleesha&apos;s Orbit
          </h2>
        </div>
      </div>

      {/* Subtle Skip Button */}
      <button
        type="button"
        onClick={() => setPhase('exit')}
        className="absolute right-6 bottom-6 z-20 rounded-full border border-purple-400/30 bg-white/5 px-4 py-1.5 font-mono text-[11px] tracking-wider text-purple-200 uppercase backdrop-blur-md transition hover:border-pink-400/60 hover:bg-white/10 hover:text-white"
      >
        Skip Intro →
      </button>
    </div>
  )
}
