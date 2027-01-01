'use client'

import { useEffect, useRef, useState } from 'react'
import { Brain, Code2, Cpu, Layers, Sparkles } from 'lucide-react'

const pillars = [
  {
    id: 'llm',
    tab: 'LLM & RAG Agents',
    num: '01',
    title: 'Intelligent RAG Pipelines & AI Agents.',
    description:
      'Architecting retrieval-augmented generation systems with FAISS vector search, LangChain, and Gemini AI — turning raw legal and enterprise documents into instant, cited intelligence.',
    highlights: ['FAISS Vector Indexing', 'Context-Aware Legal Auditing', 'FastAPI Production Endpoints'],
    color: '#c084fc',
    icon: Brain,
  },
  {
    id: 'ml',
    tab: 'Deep Learning & NLP',
    num: '02',
    title: 'Predictive Models & Semantic NLP.',
    description:
      'Training neural networks, Transformer embeddings, and predictive ML systems in PyTorch and TensorFlow that solve real academic, career, and analytical problems.',
    highlights: ['Sentence Transformers', 'PyTorch & Keras Pipelines', 'Real-Time Inference UI'],
    color: '#f472b6',
    icon: Cpu,
  },
  {
    id: 'design',
    tab: 'Vibe Coding & UI/UX',
    num: '03',
    title: 'Full-Stack Shipping & Aesthetic Design.',
    description:
      'Bridging AI engineering with human-centered interface design — shipping clean Next.js, Streamlit, and desktop apps that look as refined as they perform.',
    highlights: ['Next.js & Tailwind CSS', 'Interactive Prototypes', 'Brand & Visual Systems'],
    color: '#38bdf8',
    icon: Code2,
  },
]

export function OrbitShowcase() {
  const [activeIdx, setActiveIdx] = useState(0)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const activeColorRef = useRef(pillars[0].color)

  useEffect(() => {
    activeColorRef.current = pillars[activeIdx].color
  }, [activeIdx])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId: number
    let angleY = 0
    let angleX = 0.25
    let targetMouseX = 0
    let targetMouseY = 0

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const size = 360
    canvas.width = size * dpr
    canvas.height = size * dpr
    ctx.scale(dpr, dpr)

    const numPoints = 150
    const points: { x: number; y: number; z: number }[] = []
    const phi = Math.PI * (3 - Math.sqrt(5))
    for (let i = 0; i < numPoints; i++) {
      const y = 1 - (i / (numPoints - 1)) * 2
      const radius = Math.sqrt(1 - y * y)
      const theta = phi * i
      points.push({
        x: Math.cos(theta) * radius,
        y,
        z: Math.sin(theta) * radius,
      })
    }

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      if (rect.width > 0) {
        targetMouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.8
        targetMouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.8
      }
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })

    const render = () => {
      ctx.clearRect(0, 0, size, size)
      const cx = size / 2
      const cy = size / 2
      const R = 122

      angleY += 0.006 + targetMouseX * 0.015
      angleX += (0.25 + targetMouseY * 0.5 - angleX) * 0.05

      const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, R + 35)
      grad.addColorStop(0, 'rgba(168, 85, 247, 0.32)')
      grad.addColorStop(0.6, 'rgba(236, 72, 153, 0.12)')
      grad.addColorStop(1, 'rgba(14, 10, 26, 0)')
      ctx.fillStyle = grad
      ctx.beginPath()
      ctx.arc(cx, cy, R + 35, 0, Math.PI * 2)
      ctx.fill()

      const projected = points.map((p) => {
        const x1 = p.x * Math.cos(angleY) - p.z * Math.sin(angleY)
        const z1 = p.z * Math.cos(angleY) + p.x * Math.sin(angleY)
        const y2 = p.y * Math.cos(angleX) - z1 * Math.sin(angleX)
        const z2 = z1 * Math.cos(angleX) + p.y * Math.sin(angleX)

        const scale = 280 / (280 + z2 * R)
        return {
          px: cx + x1 * R * scale,
          py: cy + y2 * R * scale,
          z: z2,
          scale,
        }
      })
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const a = projected[i]
          const b = projected[j]
          if (a.z < -0.2 && b.z < -0.2) continue
          const dist = Math.hypot(a.px - b.px, a.py - b.py)
          if (dist < 42) {
            ctx.beginPath()
            ctx.moveTo(a.px, a.py)
            ctx.lineTo(b.px, b.py)
            ctx.strokeStyle = activeColorRef.current
            ctx.globalAlpha = (1 - dist / 42) * (a.z > 0 ? 0.45 : 0.14)
            ctx.lineWidth = 0.9
            ctx.stroke()
          }
        }
      }

      for (const pt of projected) {
        ctx.beginPath()
        ctx.arc(pt.px, pt.py, pt.z > 0 ? 2.3 * pt.scale : 1.3, 0, Math.PI * 2)
        ctx.fillStyle = pt.z > 0 ? '#ffffff' : activeColorRef.current
        ctx.globalAlpha = pt.z > 0 ? 0.9 : 0.3
        ctx.fill()
      }

      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(-0.35)
      ctx.scale(1, 0.32)
      ctx.beginPath()
      ctx.arc(0, 0, R + 34, 0, Math.PI * 2)
      ctx.strokeStyle = activeColorRef.current
      ctx.globalAlpha = 0.55
      ctx.lineWidth = 1.6
      ctx.setLineDash([8, 6])
      ctx.stroke()
      ctx.restore()

      ctx.globalAlpha = 1
      animId = requestAnimationFrame(render)
    }

    render()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', onMouseMove)
    }
  }, [])

  const current = pillars[activeIdx]
  const Icon = current.icon

  return (
    <section className="relative overflow-hidden border-y border-purple-900/50 bg-[#0b0716] py-24 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_50%,rgba(124,58,237,0.22),transparent_55%)]"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mb-12 flex flex-col gap-3">
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-pink-300">
            <Layers className="size-3.5" />
            3D Orbit Core · One Creative &amp; AI Partner
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Ideas into{' '}
            <span className="bg-gradient-to-r from-purple-300 via-pink-300 to-sky-300 bg-clip-text text-transparent">
              intelligent impact.
            </span>
          </h2>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative mx-auto flex size-[320px] items-center justify-center sm:size-[360px]">
            <canvas ref={canvasRef} className="size-full" />
            <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-purple-400/30 bg-[#160f2b]/90 px-4 py-1.5 font-mono text-[11px] text-purple-200 backdrop-blur-md">
              <span className="mr-1.5 inline-block size-2 rounded-full bg-pink-400 animate-ping" />
              Interactive 3D Orbit · Move Cursor
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="relative overflow-hidden rounded-3xl border border-purple-400/25 bg-[#160f2b]/90 p-7 shadow-[0_0_50px_-15px_rgba(168,85,247,0.4)] backdrop-blur-xl sm:p-9">
              <span
                aria-hidden="true"
                className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-sky-400"
              />

              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-purple-400/25 bg-purple-500/15 px-3.5 py-1 font-mono text-xs font-semibold text-pink-300">
                  <Sparkles className="size-3.5" />
                  {current.tab}
                </span>
                <span className="font-mono text-2xl font-bold text-purple-400/40">{current.num}</span>
              </div>

              <div className="mt-5 flex items-start gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-violet-600 to-pink-600 text-white shadow-lg">
                  <Icon className="size-6" />
                </span>
                <div>
                  <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">{current.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-purple-200/85 sm:text-base">
                    {current.description}
                  </p>
                </div>
              </div>

              <ul className="mt-6 flex flex-wrap gap-2 border-t border-purple-400/15 pt-5">
                {current.highlights.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-purple-400/25 bg-white/5 px-3.5 py-1.5 font-mono text-xs text-purple-100"
                  >
                    ✦ {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-3 gap-2 rounded-2xl border border-purple-400/20 bg-white/5 p-1.5 backdrop-blur-md">
              {pillars.map((p, i) => {
                const isActive = i === activeIdx
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActiveIdx(i)}
                    className={`rounded-xl px-3 py-2.5 text-center font-mono text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-violet-600 to-pink-600 text-white shadow-md'
                        : 'text-purple-300/75 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {p.tab}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
