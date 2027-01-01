'use client'

import { useEffect, useState } from 'react'

export function Preloader() {
  const [phase, setPhase] = useState<'play' | 'exit' | 'done'>('play')

  // Video khatam hone par center se split exit trigger hoga
  const triggerExit = () => {
    setPhase((prev) => (prev === 'play' ? 'exit' : prev))
  }

  useEffect(() => {
    // Fallback timer (agar browser auto-play slow ho toh 9.5s par split ho)
    const fallback = setTimeout(() => triggerExit(), 9500)
    return () => clearTimeout(fallback)
  }, [])

  useEffect(() => {
    if (phase === 'exit') {
      const doneTimer = setTimeout(() => setPhase('done'), 900)
      return () => clearTimeout(doneTimer)
    }
  }, [phase])

  if (phase === 'done') return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] flex flex-col overflow-hidden bg-[#080512] text-white md:flex-row"
    >
      {/* LEFT / REMAINING FULL SPACE: Text + Har Side se Text ki Taraf Aati Hui Rays */}
      <div
        className={`pointer-events-auto relative order-2 flex flex-1 flex-col items-center justify-center overflow-hidden bg-[#080512] px-8 text-center transition-transform duration-900 ease-[cubic-bezier(0.76,0,0.24,1)] md:order-1 md:h-screen ${
          phase === 'exit' ? '-translate-x-full' : 'translate-x-0'
        }`}
      >
        {/* Har Side (Top, Bottom, Left, Right, Corners) se Text ki Taraf Aati Hui Light Rays */}
        <div
          className="pointer-events-none absolute inset-0 opacity-65"
          style={{
            background:
              'repeating-conic-gradient(from 0deg at 50% 50%, rgba(168, 85, 247, 0.22) 0deg 4deg, transparent 4deg 14deg, rgba(236, 72, 153, 0.18) 14deg 18deg, transparent 18deg 28deg, rgba(56, 189, 248, 0.15) 28deg 31deg, transparent 31deg 45deg)',
            maskImage: 'radial-gradient(circle at 50% 50%, black 18%, rgba(0,0,0,0.65) 55%, transparent 88%)',
            WebkitMaskImage:
              'radial-gradient(circle at 50% 50%, black 18%, rgba(0,0,0,0.65) 55%, transparent 88%)',
          }}
        />

        {/* Edge Beams Converging Inward */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.32),rgba(236,72,153,0.12)_38%,transparent_72%)]" />
        <div className="pointer-events-none absolute top-0 left-1/2 h-1/2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-pink-400/70 via-purple-400/30 to-transparent" />
        <div className="pointer-events-none absolute bottom-0 left-1/2 h-1/2 w-[2px] -translate-x-1/2 bg-gradient-to-t from-purple-400/70 via-pink-400/30 to-transparent" />
        <div className="pointer-events-none absolute top-1/2 left-0 h-[2px] w-1/2 -translate-y-1/2 bg-gradient-to-r from-sky-400/60 via-purple-400/30 to-transparent" />
        <div className="pointer-events-none absolute top-1/2 right-0 h-[2px] w-1/2 -translate-y-1/2 bg-gradient-to-l from-pink-400/60 via-purple-400/30 to-transparent" />

        {/* Sirf "Welcome to Aleesha's Orbit" Text */}
        <div className="relative z-10 flex flex-col items-center">
          <span className="font-mono text-xs font-semibold tracking-[0.35em] text-pink-300 uppercase drop-shadow-[0_0_12px_rgba(244,114,182,0.8)] sm:text-sm">
            Welcome to
          </span>
          <h2 className="mt-3 bg-gradient-to-r from-white via-purple-200 to-pink-300 bg-clip-text text-4xl font-bold tracking-tight text-transparent drop-shadow-[0_0_30px_rgba(168,85,247,0.65)] sm:text-5xl lg:text-6xl">
            Aleesha&apos;s Orbit
          </h2>
        </div>
      </div>

      {/* RIGHT SIDE: Video Apne Exact Original Aspect Ratio Mein (No Crop / No Black Top) */}
      <div
        className={`pointer-events-auto relative order-1 flex h-[56vh] shrink-0 items-center justify-center bg-[#080512] transition-transform duration-900 ease-[cubic-bezier(0.76,0,0.24,1)] md:order-2 md:h-screen md:w-auto ${
          phase === 'exit' ? 'translate-x-full' : 'translate-x-0'
        }`}
      >
        {/* Glowing Vertical Divider Line Between Text & Video */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-20 hidden w-[2px] bg-gradient-to-b from-purple-500/40 via-pink-400 to-purple-500/40 shadow-[0_0_18px_#f472b6] md:block" />

        <video
          src="/aleesha-intro.mp4"
          autoPlay
          muted
          playsInline
          onEnded={triggerExit}
          className="h-full w-auto max-w-full object-contain"
        />

        {/* Subtle Skip Button */}
        <button
          type="button"
          onClick={triggerExit}
          className="absolute right-4 bottom-4 z-20 rounded-full border border-purple-400/40 bg-[#080512]/80 px-3.5 py-1 font-mono text-[10px] tracking-wider text-purple-100 uppercase backdrop-blur-md transition hover:border-pink-400 hover:text-white"
        >
          Skip →
        </button>
      </div>
    </div>
  )
}
