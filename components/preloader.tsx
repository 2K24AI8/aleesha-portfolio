'use client'

import { useEffect, useRef, useState } from 'react'

export function Preloader() {
  const [phase, setPhase] = useState<'play' | 'exit' | 'done'>('play')
  const [progress, setProgress] = useState(0)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const mouseRef = useRef({ x: 0, y: 0 })

  const triggerExit = () => {
    setPhase((prev) => (prev === 'play' ? 'exit' : prev))
  }

  useEffect(() => {
    const fallback = setTimeout(() => triggerExit(), 9500)
    return () => clearTimeout(fallback)
  }, [])

  useEffect(() => {
    if (phase === 'exit') {
      const doneTimer = setTimeout(() => setPhase('done'), 950)
      return () => clearTimeout(doneTimer)
    }
  }, [phase])

  // Interactive 3D Neural Network + Inbound Light Sparks Canvas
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

    // 3D Neural Network Nodes
    const NODE_COUNT = 58
    const nodes = Array.from({ length: NODE_COUNT }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / NODE_COUNT)
      const theta = Math.PI * (1 + Math.sqrt(5)) * i
      const radius = 140 + (i % 3) * 35
      return {
        x: radius * Math.sin(phi) * Math.cos(theta),
        y: radius * Math.sin(phi) * Math.sin(theta),
        z: radius * Math.cos(phi),
        color: i % 3 === 0 ? '#f472b6' : i % 3 === 1 ? '#c084fc' : '#38bdf8',
      }
    })

    // Inbound Energy Sparks (Har side se center text ki taraf aate hue particles)
    const sparks = Array.from({ length: 28 }, (_, i) => ({
      angle: (Math.PI * 2 * i) / 28 + Math.random() * 0.2,
      offset: Math.random(),
      speed: 0.004 + Math.random() * 0.004,
      color: i % 2 === 0 ? '#f472b6' : '#38bdf8',
    }))

    let angleY = 0
    let smoothMouseX = 0
    let smoothMouseY = 0

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height)

      // Smooth mouse interpolation for 3D tilt
      smoothMouseX += (mouseRef.current.x - smoothMouseX) * 0.06
      smoothMouseY += (mouseRef.current.y - smoothMouseY) * 0.06

      angleY += 0.005
      const totalRotY = angleY + smoothMouseX * 0.9
      const totalRotX = Math.sin(time * 0.0005) * 0.22 + smoothMouseY * 0.7

      const cosY = Math.cos(totalRotY)
      const sinY = Math.sin(totalRotY)
      const cosX = Math.cos(totalRotX)
      const sinX = Math.sin(totalRotX)
      const fov = 440
      const cx = width / 2
      const cy = height / 2
      const maxRadius = Math.hypot(cx, cy)

      // 1. Draw Inbound Light Sparks along Rays toward Center
      sparks.forEach((s) => {
        const t = 1 - ((time * s.speed * 0.2 + s.offset) % 1) // 1 (outer edge) -> 0 (center)
        const r = t * maxRadius
        const sx = cx + Math.cos(s.angle) * r
        const sy = cy + Math.sin(s.angle) * r

        ctx.beginPath()
        ctx.arc(sx, sy, 1.8 * (1 - t * 0.4), 0, Math.PI * 2)
        ctx.fillStyle = s.color
        ctx.globalAlpha = Math.sin(t * Math.PI) * 0.85
        ctx.fill()
      })
      ctx.globalAlpha = 1

      // 2. Project 3D Neural Nodes
      const projected = nodes.map((n) => {
        const x1 = n.x * cosY - n.z * sinY
        const z1 = n.z * cosY + n.x * sinY
        const y2 = n.y * cosX - z1 * sinX
        const z2 = z1 * cosX + n.y * sinX

        const scale = fov / (fov + z2 + 250)
        return {
          x: cx + x1 * scale,
          y: cy + y2 * scale,
          scale,
          color: n.color,
        }
      })

      // 3. Draw Synapses & Traveling Data Pulses
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const dx = projected[i].x - projected[j].x
          const dy = projected[i].y - projected[j].y
          const dist = Math.hypot(dx, dy)

          if (dist < 110) {
            const alpha = (1 - dist / 110) * 0.45
            ctx.strokeStyle = `rgba(192, 132, 252, ${alpha})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(projected[i].x, projected[i].y)
            ctx.lineTo(projected[j].x, projected[j].y)
            ctx.stroke()

            if ((i + j) % 6 === 0) {
              const pulseT = (time * 0.0014 + i * 0.19) % 1
              const px = projected[i].x + (projected[j].x - projected[i].x) * pulseT
              const py = projected[i].y + (projected[j].y - projected[i].y) * pulseT
              ctx.fillStyle = '#f9a8d4'
              ctx.beginPath()
              ctx.arc(px, py, 1.8, 0, Math.PI * 2)
              ctx.fill()
            }
          }
        }
      }

      // 4. Draw Glowing Neurons
      projected.forEach((p) => {
        const r = Math.max(1.6, 3.8 * p.scale)
        ctx.beginPath()
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.shadowColor = p.color
        ctx.shadowBlur = 12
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

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mouseRef.current = {
      x: (e.clientX - rect.left) / rect.width - 0.5,
      y: (e.clientY - rect.top) / rect.height - 0.5,
    }
  }

  const handleTimeUpdate = () => {
    const v = videoRef.current
    if (!v || !v.duration) return
    setProgress(Math.min(100, (v.currentTime / v.duration) * 100))
  }

  if (phase === 'done') return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] flex flex-col overflow-hidden bg-[#080512] text-white md:flex-row"
    >
      {/* LEFT SECTION: Interactive 3D Neural Network + Rays + Inbound Sparks + Text */}
      <div
        onMouseMove={handleMouseMove}
        className={`pointer-events-auto relative order-2 flex flex-1 flex-col items-center justify-center overflow-hidden bg-[#080512] px-8 text-center transition-transform duration-900 ease-[cubic-bezier(0.76,0,0.24,1)] md:order-1 md:h-screen ${
          phase === 'exit' ? '-translate-x-full' : 'translate-x-0'
        }`}
      >
        {/* Converging Rays from All Sides */}
        <div
          className="pointer-events-none absolute inset-0 opacity-65"
          style={{
            background:
              'repeating-conic-gradient(from 0deg at 50% 50%, rgba(168, 85, 247, 0.24) 0deg 4deg, transparent 4deg 14deg, rgba(236, 72, 153, 0.2) 14deg 18deg, transparent 18deg 28deg, rgba(56, 189, 248, 0.16) 28deg 31deg, transparent 31deg 45deg)',
            maskImage: 'radial-gradient(circle at 50% 50%, black 18%, rgba(0,0,0,0.65) 55%, transparent 88%)',
            WebkitMaskImage:
              'radial-gradient(circle at 50% 50%, black 18%, rgba(0,0,0,0.65) 55%, transparent 88%)',
          }}
        />

        {/* Central Core Glow & Crosshair Laser Beams */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.35),rgba(236,72,153,0.14)_38%,transparent_72%)]" />
        <div className="pointer-events-none absolute top-0 left-1/2 h-1/2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-pink-400/75 via-purple-400/30 to-transparent" />
        <div className="pointer-events-none absolute bottom-0 left-1/2 h-1/2 w-[2px] -translate-x-1/2 bg-gradient-to-t from-purple-400/75 via-pink-400/30 to-transparent" />
        <div className="pointer-events-none absolute top-1/2 left-0 h-[2px] w-1/2 -translate-y-1/2 bg-gradient-to-r from-sky-400/65 via-purple-400/30 to-transparent" />
        <div className="pointer-events-none absolute top-1/2 right-0 h-[2px] w-1/2 -translate-y-1/2 bg-gradient-to-l from-pink-400/65 via-purple-400/30 to-transparent" />

        {/* Interactive 3D Neural Network + Traveling Sparks Canvas */}
        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute inset-0 z-[5] h-full w-full opacity-95"
        />

        {/* Glass Halo + Clean "Welcome to Aleesha's Orbit" Typography */}
        <div className="relative z-10 flex flex-col items-center rounded-3xl px-8 py-6 backdrop-blur-[2px]">
          <span className="font-mono text-xs font-semibold tracking-[0.4em] text-pink-300 uppercase drop-shadow-[0_0_14px_rgba(244,114,182,0.9)] sm:text-sm">
            Welcome to
          </span>
          <h2 className="mt-3 bg-gradient-to-r from-white via-purple-100 to-pink-300 bg-clip-text text-4xl font-bold tracking-tight text-transparent drop-shadow-[0_0_35px_rgba(168,85,247,0.85)] sm:text-5xl lg:text-6xl">
            Aleesha&apos;s Orbit
          </h2>
          {/* Subtle Glowing Underline */}
          <div className="mt-4 h-[2px] w-32 rounded-full bg-gradient-to-r from-transparent via-pink-400 to-transparent shadow-[0_0_12px_#f472b6]" />
        </div>
      </div>

      {/* RIGHT SECTION: Video + AI HUD Top & Bottom Bars + Live Progress Line */}
      <div
        className={`pointer-events-auto relative order-1 flex h-[56vh] shrink-0 items-center justify-center overflow-hidden bg-[#080512] transition-transform duration-900 ease-[cubic-bezier(0.76,0,0.24,1)] md:order-2 md:h-screen md:w-auto ${
          phase === 'exit' ? 'translate-x-full' : 'translate-x-0'
        }`}
      >
        {/* Glowing Vertical Split Laser Seam */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-20 hidden w-[2px] bg-gradient-to-b from-purple-500/40 via-pink-400 to-purple-500/40 shadow-[0_0_20px_#f472b6] md:block" />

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
          ref={videoRef}
          src="/aleesha-intro.mp4"
          autoPlay
          muted
          playsInline
          onTimeUpdate={handleTimeUpdate}
          onEnded={triggerExit}
          className="h-full w-auto max-w-full object-contain"
        />

        {/* BOTTOM HUD BAR + LIVE PROGRESS BAR */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex h-[15%] flex-col justify-between border-t border-purple-400/25 bg-gradient-to-t from-[#120926] via-[#0b0716]/95 to-transparent">
          {/* Glowing Video Sync Progress Bar */}
          <div className="h-[2px] w-full bg-purple-950/80">
            <div
              style={{ width: `${progress}%` }}
              className="h-full bg-gradient-to-r from-sky-400 via-purple-400 to-pink-400 shadow-[0_0_10px_#f472b6] transition-all duration-150"
            />
          </div>

          <div className="my-auto flex items-center justify-between px-4">
            <div className="flex items-end gap-1">
              <span className="h-2 w-1 animate-pulse rounded-full bg-purple-400" />
              <span className="h-4 w-1 animate-bounce rounded-full bg-pink-400" />
              <span className="h-3 w-1 animate-pulse rounded-full bg-sky-400" />
              <span className="h-5 w-1 animate-bounce rounded-full bg-purple-300" />
              <span className="h-2.5 w-1 animate-pulse rounded-full bg-pink-400" />
              <span className="ml-2 font-mono text-[9px] tracking-[0.2em] text-purple-300/80 uppercase">
                NEURAL SYNC {Math.round(progress)}%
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
    </div>
  )
}
