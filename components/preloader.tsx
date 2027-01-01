'use client'

import { useEffect, useState } from 'react'

export function Preloader() {
  const [phase, setPhase] = useState<'walk' | 'arrive' | 'exit' | 'done'>('walk')

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('arrive'), 1200)
    const t2 = setTimeout(() => setPhase('exit'), 2700)
    const t3 = setTimeout(() => setPhase('done'), 3400)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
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
      {/* Ambient Radial Spotlight */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(168,85,247,0.32),rgba(236,72,153,0.14)_45%,transparent_72%)]" />

      {/* 3D Perspective Glowing Runway Floor */}
      <div
        className="pointer-events-none absolute bottom-0 h-[46%] w-[160%] opacity-40"
        style={{
          transform: 'perspective(420px) rotateX(68deg)',
          backgroundImage:
            'linear-gradient(to right, rgba(244,114,182,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(168,85,247,0.35) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Approaching / Walking Glowing Silhouette Stage */}
      <div className="relative flex h-64 w-64 items-center justify-center">
        {/* Expanding Floor Ripple on Arrival */}
        <div
          className={`absolute bottom-4 h-10 w-44 rounded-full border border-pink-400/60 bg-purple-500/20 blur-[1px] transition-all duration-1000 ${
            phase === 'walk' ? 'scale-50 opacity-30' : 'scale-125 opacity-90'
          }`}
        />

        {/* Walking / Stepping Forward Silhouette Figure */}
        <div
          className={`relative flex flex-col items-center transition-all duration-1000 ease-out ${
            phase === 'walk'
              ? 'translate-y-4 scale-75 opacity-65'
              : 'translate-y-0 scale-110 opacity-100'
          }`}
        >
          <svg
            viewBox="0 0 180 240"
            className="h-52 w-40 drop-shadow-[0_0_24px_rgba(236,72,153,0.75)]"
            fill="none"
          >
            <defs>
              <linearGradient id="walkAura" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#e9d5ff" />
                <stop offset="50%" stopColor="#f472b6" />
                <stop offset="100%" stopColor="#38bdf8" />
              </linearGradient>
            </defs>

            {/* Glowing Head & Hijab Silhouette */}
            <path
              d="M90 26 C68 26, 56 44, 56 68 C56 88, 66 102, 74 112 L106 112 C114 102, 124 88, 124 68 C124 44, 112 26, 90 26 Z"
              fill="rgba(24, 14, 46, 0.9)"
              stroke="url(#walkAura)"
              strokeWidth="2.4"
            />
            {/* Inner Face Visor */}
            <ellipse cx="90" cy="64" rx="16" ry="20" fill="#0b0716" stroke="#f9a8d4" strokeWidth="1.4" />

            {/* Blazer / Coat Torso */}
            <path
              d="M52 124 C56 108, 124 108, 128 124 L138 182 L42 182 Z"
              fill="rgba(30, 16, 58, 0.92)"
              stroke="url(#walkAura)"
              strokeWidth="2.4"
            />
            {/* Blazer Lapel V-Line */}
            <path d="M76 112 L90 148 L104 112" stroke="#f472b6" strokeWidth="2" />

            {/* Walking Stride Legs (Animated Step) */}
            <g stroke="url(#walkAura)" strokeWidth="6" strokeLinecap="round">
              <line
                x1="78"
                y1="182"
                x2={phase === 'walk' ? '66' : '74'}
                y2={phase === 'walk' ? '224' : '230'}
                className="transition-all duration-700"
              />
              <line
                x1="102"
                y1="182"
                x2={phase === 'walk' ? '114' : '106'}
                y2={phase === 'walk' ? '230' : '224'}
                className="transition-all duration-700"
              />
            </g>
          </svg>
        </div>
      </div>

      {/* Cinematic Welcome Text Reveal */}
      <div
        className={`relative z-10 mt-2 flex flex-col items-center px-6 text-center transition-all duration-700 ${
          phase === 'arrive' || phase === 'exit'
            ? 'translate-y-0 opacity-100'
            : 'translate-y-4 opacity-0'
        }`}
      >
        <span className="font-mono text-[11px] font-semibold tracking-[0.35em] text-pink-300 uppercase">
          Welcome To
        </span>
        <h2 className="mt-1.5 bg-gradient-to-r from-purple-200 via-pink-200 to-white bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-5xl">
          Aleesha&apos;s Orbit
        </h2>
        <p className="mt-1.5 font-mono text-xs tracking-widest text-purple-300/80">@theOrbitAI</p>
      </div>
    </div>
  )
}
