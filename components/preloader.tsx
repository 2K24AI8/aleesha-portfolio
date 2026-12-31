'use client'

import { useEffect, useRef, useState } from 'react'

export function Preloader() {
  const [phase, setPhase] = useState<'show' | 'exit' | 'done'>('show')
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('exit'), 2100)
    const t2 = setTimeout(() => setPhase('done'), 2800)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId: number
    let w = (canvas.width = window.innerWidth)
    let h = (canvas.height = window.innerHeight)

    const nodes = Array.from({ length: 65 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 1.1,
      vy: (Math.random() - 0.5) * 1.1,
      r: Math.random() * 2 + 1.5,
      color: Math.random() > 0.5 ? '#c084fc' : '#f472b6',
    }))

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        a.x += a.vx
        a.y += a.vy
        if (a.x < 0 || a.x > w) a.vx *= -1
        if (a.y < 0 || a.y > h) a.vy *= -1

        ctx.beginPath()
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2)
        ctx.fillStyle = a.color
        ctx.globalAlpha = 0.85
        ctx.fill()

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist < 150) {
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = '#a855f7'
            ctx.globalAlpha = (1 - dist / 150) * 0.5
            ctx.lineWidth = 1
            ctx.stroke()
          }
        }
      }
      animId = requestAnimationFrame(draw)
    }

    draw()
    return () => cancelAnimationFrame(animId)
  }, [])

  if (phase === 'done') return null

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#0c071a] text-white transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        phase === 'exit' ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 size-full" />

      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <span className="font-mono text-[11px] font-semibold tracking-[0.35em] text-pink-300/90 uppercase">
          Welcome To
        </span>
        <h2 className="mt-2 bg-gradient-to-r from-purple-200 via-pink-200 to-white bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-6xl">
          Aleesha&apos;s Orbit
        </h2>
        <p className="mt-2 font-mono text-xs tracking-widest text-purple-300/80">@theOrbitAI</p>
      </div>
    </div>
  )
}
