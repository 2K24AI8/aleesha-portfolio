'use client'

import { useEffect, useRef, useState } from 'react'

export function Preloader() {
  const [phase, setPhase] = useState<'play' | 'exit' | 'done'>('play')
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  const triggerExit = () => {
    setPhase((prev) => (prev === 'play' ? 'exit' : prev))
  }

  useEffect(() => {
    const fallback = setTimeout(() => triggerExit(), 9500)
    return () => clearTimeout(fallback)
  }, [])

  useEffect(() => {
    if (phase === 'exit') {
      const doneTimer = setTimeout(() => setPhase('done'), 900)
      return () => clearTimeout(doneTimer)
    }
  }, [phase])

  // 3D Rotating Neural Network Canvas behind Text
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId: number
    let width = (canvas.width = canvas.offsetWidth)
    let height = (canvas.height = canvas.offsetHeight)

    const handleResize = () => {
      if (!canvas) return
      width = canvas.width = canvas.offsetWidth
      height = canvas.height = canvas.offsetHeight
    }
    window.addEventListener('resize', handleResize)

    // Generate 3D Neural Nodes in a Layered Spherical Lattice
    const NODE_COUNT = 52
    const nodes = Array.from({ length: NODE_COUNT }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / NODE_COUNT)
      const theta = Math.PI * (1 + Math.sqrt(5)) * i
      const radius = 135 + (i % 3) * 32
      return {
        x: radius * Math.sin(phi) * Math.cos(theta),
        y: radius * Math.sin(phi) * Math.sin(theta),
        z: radius * Math.cos(phi),
        color: i % 3 === 0 ? '#f472b6' : i % 3 === 1 ? '#c084fc' : '#38bdf8',
      }
    })

    let angleY = 0
    let angleX = 0.25

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height)
      angleY += 0.0055
      angleX = Math.sin(time * 0.0005) * 0.28

      const cosY = Math.cos(angleY)
      const sinY = Math.sin(angleY)
      const cosX = Math.cos(angleX)
      const sinX = Math.sin(angleX)
      const fov = 420
      const cx = width / 2
      const cy = height / 2

      // Project 3D coordinates to 2D screen
      const projected = nodes.map((n) => {
        // Rotate Y
        const x1 = n.x * cosY - n.z * sinY
        const z1 = n.z * cosY + n.x * sinY
        // Rotate X
        const y2 = n.y * cosX - z1 * sinX
        const z2 = z1 * cosX + n.y * sinX

        const scale = fov / (fov + z2 + 240)
        return {
          x: cx + x1 * scale,
          y: cy + y2 * scale,
          z: z2,
          scale,
          color: n.color,
        }
      })

      // Draw Synaptic Connections (3D Edges)
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const dx = projected[i].x - projected[j].x
          const dy = projected[i].y - projected[j].y
          const dist = Math.hypot(dx, dy)

          if (dist < 105) {
            const alpha = (1 - dist / 105) * 0.42
            ctx.strokeStyle = `rgba(192, 132, 252, ${alpha})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(projected[i].x, projected[i].y)
            ctx.lineTo(projected[j].x, projected[j].y)
            ctx.stroke()

            // Animated Neural Signal Pulse along active synapses
            if ((i + j) % 7 === 0) {
              const pulseT = ((time * 0.0012 + i * 0.17) % 1)
              const px = projected[i].x + (projected[j].x - projected[i].x) * pulseT
              const py = projected[i].y + (projected[j].y - projected[i].y) * pulseT
              ctx.fillStyle = 'rgba(244, 114, 182, 0.85)'
              ctx.beginPath()
              ctx.arc(px, py, 1.8, 0, Math.PI * 2)
              ctx.fill()
            }
          }
        }
      }

      // Draw 3D Glowing Neurons (Nodes)
      projected.forEach((p) => {
        const r = Math.max(1.6, 3.6 * p.scale)
        ctx.beginPath()
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.shadowColor = p.color
        ctx.shadowBlur = 10
        ctx.fill()
        ctx.shadowBlur = 0
      })

      animationFrameId = requestAnimationFrame(render)
    }

    animationFrameId = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  if (phase === 'done') return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] flex flex-col overflow-hidden bg-[#080512] text-white md:flex-row"
    >
      {/* LEFT / REMAINING FULL SPACE: 3D Neural Network + Converging Rays + Text */}
      <div
        className={`pointer-events-auto relative order-2 flex flex-1 flex-col items-center justify-center overflow-hidden bg-[#080512] px-8 text-center transition-transform duration-900 ease-[cubic-bezier(0.76,0,0.24,1)] md:order-1 md:h-screen ${
          phase === 'exit' ? '-translate-x-full' : 'translate-x-0'
        }`}
      >
        {/* Har Side se Text ki Taraf Aati Hui Light Rays */}
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              'repeating-conic-gradient(from 0deg at 50% 50%, rgba(168, 85, 247, 0.22) 0deg 4deg, transparent 4deg 14deg, rgba(236, 72, 153, 0.18) 14deg 18deg, transparent 18deg 28deg, rgba(56, 189, 248, 0.15) 28deg 31deg, transparent 31deg 45deg)',
            maskImage: 'radial-gradient(circle at 50% 50%, black 18%, rgba(0,0,0,0.65) 55%, transparent 88%)',
            WebkitMaskImage:
              'radial-gradient(circle at 50% 50%, black 18%, rgba(0,0,0,0.65) 55%, transparent 88%)',
          }}
        />

        {/* Edge Beams Converging Inward */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.3),rgba(236,72,153,0.12)_38%,transparent_72%)]" />
        <div className="pointer-events-none absolute top-0 left-1/2 h-1/2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-pink-400/70 via-purple-400/30 to-transparent" />
        <div className="pointer-events-none absolute bottom-0 left-1/2 h-1/2 w-[2px] -translate-x-1/2 bg-gradient-to-t from-purple-400/70 via-pink-400/30 to-transparent" />
        <div className="pointer-events-none absolute top-1/2 left-0 h-[2px] w-1/2 -translate-y-1/2 bg-gradient-to-r from-sky-400/60 via-purple-400/30 to-transparent" />
        <div className="pointer-events-none absolute top-1/2 right-0 h-[2px] w-1/2 -translate-y-1/2 bg-gradient-to-l from-pink-400/60 via-purple-400/30 to-transparent" />

        {/* Live 3D Neural Network Canvas Behind Text */}
        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute inset-0 z-[5] h-full w-full opacity-90"
        />

        {/* Sirf "Welcome to Aleesha's Orbit" Text */}
        <div className="relative z-10 flex flex-col items-center">
          <span className="font-mono text-xs font-semibold tracking-[0.35em] text-pink-300 uppercase drop-shadow-[0_0_12px_rgba(244,114,182,0.8)] sm:text-sm">
            Welcome to
          </span>
          <h2 className="mt-3 bg-gradient-to-r from-white via-purple-200 to-pink-300 bg-clip-text text-4xl font-bold tracking-tight text-transparent drop-shadow-[0_0_30px_rgba(168,85,247,0.75)] sm:text-5xl lg:text-6xl">
            Aleesha&apos;s Orbit
          </h2>
        </div>
      </div>

      {/* RIGHT SIDE: Video + AI HUD Top & Bottom Bars */}
      <div
        className={`pointer-events-auto relative order-1 flex h-[56vh] shrink-0 items-center justify-center overflow-hidden bg-[#080512] transition-transform duration-900 ease-[cubic-bezier(0.76,0,0.24,1)] md:order-2 md:h-screen md:w-auto ${
          phase === 'exit' ? 'translate-x-full' : 'translate-x-0'
        }`}
      >
        {/* Glowing Vertical Divider Line Between Text & Video */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-20 hidden w-[2px] bg-gradient-to-b from-purple-500/40 via-pink-400 to-purple-500/40 shadow-[0_0_18px_#f472b6] md:block" />

        {/* TOP HUD BAR */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex h-[14%] items-center justify-between border-b border-purple-400/25 bg-gradient-to-b from-[#120926] via-[#0b0716]/95 to-transparent px-4">
          <div className="flex items-center gap-2">
            <span className="size-2 animate-ping rounded-full bg-emerald-400" />
            <span className="font-mono text-[10px] font-semibold tracking-[0.22em] text-purple-200 uppercase">
              AI AVATAR // LIVE
            </span>
          </div>
          <span className="rounded border border-pink-400/35 bg-pink-500/10 px-2 py-0.5 font-mono text-[9px] tracking-widest text-pink-300 uppercase">
            THEORBITAI
          </span>
        </div>

        {/* Video */}
        <video
          src="/aleesha-intro.mp4"
          autoPlay
          muted
          playsInline
          onEnded={triggerExit}
          className="h-full w-auto max-w-full object-contain"
        />

        {/* BOTTOM HUD BAR */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex h-[15%] items-center justify-between border-t border-purple-400/25 bg-gradient-to-t from-[#120926] via-[#0b0716]/95 to-transparent px-4">
          <div className="flex items-end gap-1">
            <span className="h-2 w-1 animate-pulse rounded-full bg-purple-400" />
            <span className="h-4 w-1 animate-bounce rounded-full bg-pink-400" />
            <span className="h-3 w-1 animate-pulse rounded-full bg-sky-400" />
            <span className="h-5 w-1 animate-bounce rounded-full bg-purple-300" />
            <span className="h-2.5 w-1 animate-pulse rounded-full bg-pink-400" />
            <span className="ml-2 font-mono text-[9px] tracking-[0.2em] text-purple-300/80 uppercase">
              NEURAL SYNC
            </span>
          </div>

          <button
            type="button"
            onClick={triggerExit}
            className="pointer-events-auto rounded-full border border-purple-400/45 bg-purple-950/70 px-3.5 py-1 font-mono text-[10px] tracking-wider text-purple-100 uppercase backdrop-blur-md transition hover:border-pink-400 hover:bg-pink-500/20 hover:text-white"
          >
            Skip →
          </button>
        </div>
      </div>
    </div>
  )
}
