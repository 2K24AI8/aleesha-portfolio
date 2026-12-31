'use client'

import { useEffect, useState } from 'react'

export function Preloader() {
  const [hide, setHide] = useState(false)
  const [removed, setRemoved] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setHide(true), 1150)
    const t2 = setTimeout(() => setRemoved(true), 1850)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  if (removed) return null

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#181028] text-white transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        hide ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <div className="relative flex size-24 items-center justify-center">
        {/* Outer Rotating Orbital Ring */}
        <span className="spin-slow absolute inset-0 rounded-full border border-dashed border-purple-400/50" />
        {/* Inner Glowing Ring */}
        <span className="absolute inset-2 rounded-full border border-pink-400/40" />
        {/* Orbiting Satellite Dot */}
        <span className="spin-slow absolute inset-0" style={{ ['--spin-duration' as string]: '4s' }}>
          <span className="absolute -top-1 left-1/2 size-2.5 -translate-x-1/2 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 shadow-[0_0_12px_#f472b6]" />
        </span>
        {/* Center Monogram */}
        <span className="font-mono text-sm font-semibold tracking-wider text-purple-200">AI</span>
      </div>

      <p className="mt-5 font-mono text-xs tracking-[0.28em] text-purple-200/80 uppercase">
        theOrbitAI
      </p>
    </div>
  )
}
