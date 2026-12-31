'use client'

import { useEffect, useState } from 'react'

export function Preloader() {
  const [phase, setPhase] = useState<'boot' | 'reveal' | 'exit' | 'done'>('boot')

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('reveal'), 950)
    const t2 = setTimeout(() => setPhase('exit'), 2600)
    const t3 = setTimeout(() => setPhase('done'), 3350)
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
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#090514] text-white transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        phase === 'exit' ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      {/* Ambient Radial Core Glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(139,92,246,0.28),rgba(236,72,153,0.12)_40%,transparent_70%)]" />

      {/* Cyber Grid Background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(168,85,247,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(168,85,247,0.25) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />

      {/* Full-Screen Neural Rays & Holographic AI Robot SVG */}
      <div className="relative flex size-[340px] items-center justify-center sm:size-[420px]">
        <svg viewBox="0 0 400 400" className="size-full overflow-visible">
          <defs>
            <linearGradient id="rayGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#a855f7" stopOpacity="0" />
              <stop offset="50%" stopColor="#c084fc" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#f472b6" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="robotGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#c084fc" />
              <stop offset="50%" stopColor="#f472b6" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
            <filter id="neonGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Incoming Neural Rays from Corners & Edges */}
          <g stroke="url(#rayGrad)" strokeWidth="1.5" fill="none" filter="url(#neonGlow)">
            <line x1="0" y1="40" x2="145" y2="155" className="animate-pulse" />
            <line x1="400" y1="40" x2="255" y2="155" className="animate-pulse" />
            <line x1="0" y1="210" x2="130" y2="200" />
            <line x1="400" y1="210" x2="270" y2="200" />
            <line x1="20" y1="360" x2="150" y2="250" className="animate-pulse" />
            <line x1="380" y1="360" x2="250" y2="250" className="animate-pulse" />
            <line x1="200" y1="0" x2="200" y2="115" />
            <line x1="200" y1="400" x2="200" y2="285" />
          </g>

          {/* Neural Network Synapse Nodes */}
          <g fill="#f472b6" filter="url(#neonGlow)">
            <circle cx="85" cy="108" r="3.5" className="animate-ping" style={{ animationDuration: '2s' }} />
            <circle cx="315" cy="108" r="3.5" className="animate-ping" style={{ animationDuration: '2.2s' }} />
            <circle cx="72" cy="205" r="3" />
            <circle cx="328" cy="205" r="3" />
            <circle cx="95" cy="296" r="3.5" />
            <circle cx="305" cy="296" r="3.5" />
            {/* Inter-node Neural Mesh Connections */}
            <path
              d="M85 108 L72 205 L95 296 M315 108 L328 205 L305 296 M85 108 L200 75 L315 108 M95 296 L200 325 L305 296"
              stroke="#a855f7"
              strokeOpacity="0.45"
              strokeWidth="1"
              fill="none"
            />
          </g>

          {/* Outer Rotating Orbital Telemetry Rings */}
          <circle
            cx="200"
            cy="200"
            r="112"
            stroke="#a855f7"
            strokeOpacity="0.35"
            strokeWidth="1"
            strokeDasharray="6 6"
            fill="none"
            className="spin-slow"
          />
          <circle
            cx="200"
            cy="200"
            r="96"
            stroke="#f472b6"
            strokeOpacity="0.3"
            strokeWidth="1"
            strokeDasharray="18 10"
            fill="none"
            className="spin-slow spin-reverse"
          />

          {/* Futuristic Holographic AI Robot Silhouette */}
          <g
            stroke="url(#robotGrad)"
            strokeWidth="2"
            fill="rgba(24, 16, 48, 0.78)"
            filter="url(#neonGlow)"
            className="transition-all duration-700"
          >
            {/* Top Neural Antenna */}
            <line x1="200" y1="115" x2="200" y2="132" />
            <circle cx="200" cy="111" r="4" fill="#38bdf8" />

            {/* Robot Head Shell */}
            <path d="M152 162 C152 138, 248 138, 248 162 L244 218 C242 236, 222 246, 200 246 C178 246, 158 236, 156 218 Z" />

            {/* Side Audio / Sensor Ear Pods */}
            <rect x="141" y="174" width="10" height="32" rx="5" fill="#7c3aed" />
            <rect x="249" y="174" width="10" height="32" rx="5" fill="#db2777" />

            {/* Glowing AI Visor Screen */}
            <rect x="164" y="172" width="72" height="26" rx="13" fill="#090514" stroke="#38bdf8" strokeWidth="1.6" />

            {/* Glowing Cyber Eyes */}
            <circle cx="183" cy="185" r="5" fill="#38bdf8" className="animate-pulse" />
            <circle cx="217" cy="185" r="5" fill="#f472b6" className="animate-pulse" />

            {/* Voice Synthesizer Grille */}
            <line x1="186" y1="222" x2="214" y2="222" stroke="#c084fc" strokeWidth="2" strokeLinecap="round" />
            <line x1="192" y1="230" x2="208" y2="230" stroke="#f472b6" strokeWidth="1.5" strokeLinecap="round" />

            {/* Robot Shoulders / Cyber Collar */}
            <path
              d="M134 282 C142 258, 170 252, 200 252 C230 252, 258 258, 266 282"
              fill="rgba(124, 58, 237, 0.18)"
            />
            {/* Core Chest Reactor Node */}
            <circle cx="200" cy="268" r="6" fill="#f472b6" className="animate-ping" style={{ animationDuration: '1.8s' }} />
            <circle cx="200" cy="268" r="4" fill="#ffffff" />
          </g>
        </svg>
      </div>

      {/* Cinematic Welcome Text Overlay */}
      <div
        className={`relative z-10 -mt-4 flex flex-col items-center text-center px-6 transition-all duration-700 ${
          phase === 'reveal' || phase === 'exit' ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-4 opacity-0 scale-95'
        }`}
      >
        <span className="font-mono text-[11px] font-semibold tracking-[0.35em] text-pink-300/90 uppercase">
          Neural Core Online · Welcome To
        </span>
        <h2 className="mt-2 bg-gradient-to-r from-purple-200 via-pink-200 to-sky-200 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-5xl">
          Aleesha&apos;s Orbit
        </h2>
        <p className="mt-2 font-mono text-xs tracking-widest text-purple-300/75">
          @theOrbitAI · AI &amp; ML Engineering Studio
        </p>
      </div>
    </div>
  )
}
