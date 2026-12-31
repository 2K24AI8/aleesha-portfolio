'use client'

import { useEffect, useState } from 'react'

export function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [ring, setRing] = useState({ x: -100, y: -100 })
  const [hovering, setHovering] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let frameId: number
    let targetX = -100
    let targetY = -100
    let currentX = -100
    let currentY = -100

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX
      targetY = e.clientY
      setPos({ x: targetX, y: targetY })
      if (!visible) setVisible(true)

      const target = e.target as HTMLElement | null
      const isClickable = Boolean(target?.closest('a, button, input, textarea, [role="button"]'))
      setHovering(isClickable)
    }

    const animate = () => {
      currentX += (targetX - currentX) * 0.18
      currentY += (targetY - currentY) * 0.18
      setRing({ x: currentX, y: currentY })
      frameId = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMove)
    frameId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(frameId)
    }
  }, [visible])

  if (!visible) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden md:block" aria-hidden="true">
      {/* Trailing Glowing Orbital Ring */}
      <div
        style={{
          transform: `translate3d(${ring.x - (hovering ? 22 : 16)}px, ${ring.y - (hovering ? 22 : 16)}px, 0)`,
        }}
        className={`rounded-full border-2 transition-[width,height,border-color,background-color] duration-200 ${
          hovering
            ? 'size-11 border-pink-500 bg-pink-500/15 shadow-[0_0_20px_rgba(236,72,153,0.45)]'
            : 'size-8 border-purple-500/80 shadow-[0_0_12px_rgba(124,58,237,0.35)]'
        }`}
      />
      {/* Instant Center Dot */}
      <div
        style={{
          transform: `translate3d(${pos.x - 3}px, ${pos.y - 3}px, 0)`,
        }}
        className="fixed top-0 left-0 size-1.5 rounded-full bg-gradient-to-r from-purple-600 to-pink-500"
      />
    </div>
  )
}
