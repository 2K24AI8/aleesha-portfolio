'use client'

import { useEffect, useState } from 'react'

export function Preloader() {
  const [phase, setPhase] = useState<'play' | 'exit' | 'done'>('play')

  useEffect(() => {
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
      {/* Full-Screen Background Video */}
      <video
        src="/aleesha-intro.mp4"
        autoPlay
        muted
        playsInline
        onEnded={() => setPhase('exit')}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Dark Cosmic Gradient Overlay (taake text saaf parha jaye) */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080512]/85 via-[#080512]/25 to-[#080512]/60" />

      {/* Welcome Text Overlay at Bottom */}
      <div className="relative z-10 mt-auto mb-16 flex flex-col items-center px-6 text-center">
        <span className="font-mono text-[11px] font-semibold tracking-[0.35em] text-pink-300 uppercase drop-shadow">
          Welcome To
        </span>
        <h2 className="mt-1 bg-gradient-to-r from-purple-200 via-pink-200 to-white bg-clip-text text-3xl font-bold tracking-tight text-transparent drop-shadow-lg sm:text-5xl">
          Aleesha&apos;s Orbit
        </h2>
      </div>

      {/* Subtle Skip Button */}
      <button
        type="button"
        onClick={() => setPhase('exit')}
        className="absolute right-6 bottom-6 z-20 rounded-full border border-purple-400/40 bg-black/40 px-4 py-1.5 font-mono text-[11px] tracking-wider text-purple-100 uppercase backdrop-blur-md transition hover:border-pink-400 hover:bg-black/60 hover:text-white"
      >
        Skip Intro →
      </button>
    </div>
  )
}
