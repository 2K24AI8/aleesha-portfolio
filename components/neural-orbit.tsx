'use client'

import { useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'

const LAYERS = [
  { x: 110, count: 3 },
  { x: 170, count: 5 },
  { x: 230, count: 5 },
  { x: 290, count: 3 },
]

type Node = { id: string; x: number; y: number; layer: number }
type Edge = { id: string; from: Node; to: Node }

const nodes: Node[] = LAYERS.flatMap((layer, li) => {
  const gap = 46
  const start = 200 - ((layer.count - 1) * gap) / 2
  return Array.from({ length: layer.count }, (_, i) => ({
    id: `${li}-${i}`,
    x: layer.x,
    y: start + i * gap,
    layer: li,
  }))
})

const edges: Edge[] = nodes.flatMap((from) =>
  nodes.filter((to) => to.layer === from.layer + 1).map((to) => ({ id: `${from.id}>${to.id}`, from, to })),
)

const pulseEdges = edges.filter((_, i) => i % 3 === 0)

export function NeuralOrbit() {
  const reduce = useReducedMotion()
  const [hovered, setHovered] = useState<string | null>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [14, -14]), { stiffness: 120, damping: 18 })
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 120, damping: 18 })

  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-md [perspective:1000px]"
      onPointerMove={(e) => {
        if (reduce) return
        const rect = e.currentTarget.getBoundingClientRect()
        mx.set((e.clientX - rect.left) / rect.width - 0.5)
        my.set((e.clientY - rect.top) / rect.height - 0.5)
      }}
      onPointerLeave={() => {
        mx.set(0)
        my.set(0)
        setHovered(null)
      }}
    >
      <motion.svg
        viewBox="0 0 400 400"
        className="size-full overflow-visible"
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        role="img"
        aria-label="Animated neural network surrounded by orbiting rings"
        initial={reduce ? false : { opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.2, 0.7, 0.2, 1] }}
      >
        <defs>
          <linearGradient id="edge-grad" x1="0" x2="1">
            <stop offset="0%" stopColor="var(--cyan)" />
            <stop offset="100%" stopColor="var(--primary)" />
          </linearGradient>
          <radialGradient id="core-glow">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
          </radialGradient>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <circle cx="200" cy="200" r="150" fill="url(#core-glow)" />

        <g className="spin-slow" style={{ ['--spin-duration' as string]: '60s' }}>
          <ellipse cx="200" cy="200" rx="188" ry="188" fill="none" stroke="var(--border)" strokeDasharray="2 6" />
          <circle cx="388" cy="200" r="4" fill="var(--cyan)" filter="url(#glow)" />
        </g>
        <g className="spin-slow spin-reverse" style={{ ['--spin-duration' as string]: '34s' }}>
          <ellipse cx="200" cy="200" rx="168" ry="70" fill="none" stroke="color-mix(in oklab, var(--primary) 45%, transparent)" transform="rotate(-24 200 200)" />
          <circle cx="47" cy="268" r="5" fill="var(--primary)" filter="url(#glow)" />
        </g>
        <g className="spin-slow" style={{ ['--spin-duration' as string]: '26s' }}>
          <ellipse cx="200" cy="200" rx="160" ry="60" fill="none" stroke="color-mix(in oklab, var(--cyan) 35%, transparent)" transform="rotate(30 200 200)" />
          <circle cx="338" cy="280" r="3.5" fill="var(--cyan)" filter="url(#glow)" />
        </g>

        <g>
          {edges.map((e) => {
            const active = hovered !== null && (e.from.id === hovered || e.to.id === hovered)
            return (
              <line
                key={e.id}
                x1={e.from.x}
                y1={e.from.y}
                x2={e.to.x}
                y2={e.to.y}
                stroke={active ? 'url(#edge-grad)' : 'color-mix(in oklab, var(--foreground) 12%, transparent)'}
                strokeWidth={active ? 1.6 : 0.8}
                style={{ transition: 'stroke-width 0.3s' }}
              />
            )
          })}
        </g>

        {!reduce &&
          pulseEdges.map((e, i) => (
            <circle key={`p-${e.id}`} r="2.2" fill={i % 2 ? 'var(--primary)' : 'var(--cyan)'} filter="url(#glow)">
              <animateMotion
                dur={`${2.2 + (i % 5) * 0.35}s`}
                begin={`${(i * 0.37) % 2.5}s`}
                repeatCount="indefinite"
                path={`M${e.from.x},${e.from.y} L${e.to.x},${e.to.y}`}
              />
            </circle>
          ))}

        {nodes.map((n) => {
          const isHovered = hovered === n.id
          return (
            <g key={n.id} onPointerEnter={() => setHovered(n.id)} className="cursor-crosshair">
              <circle cx={n.x} cy={n.y} r="14" fill="transparent" />
              <circle
                cx={n.x}
                cy={n.y}
                r={isHovered ? 8 : 6}
                fill="var(--background)"
                stroke={n.layer % 2 ? 'var(--primary)' : 'var(--cyan)'}
                strokeWidth="1.6"
                filter={isHovered ? 'url(#glow)' : undefined}
                style={{ transition: 'r 0.25s' }}
              />
              <circle cx={n.x} cy={n.y} r="2" fill={n.layer % 2 ? 'var(--primary)' : 'var(--cyan)'} />
            </g>
          )
        })}
      </motion.svg>

      <p className="glass absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 font-mono text-xs text-muted-foreground">
        hover a neuron · forward pass running
      </p>
    </div>
  )
}
