'use client'

import { motion, useReducedMotion } from 'motion/react'
import { cn } from '@/lib/utils'

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay: delay / 1000, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow: string
  title: React.ReactNode
  description?: string
  className?: string
}) {
  return (
    <Reveal className={cn('flex flex-col gap-4 md:max-w-2xl', className)}>
      <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-cyan">
        <span className="h-px w-6 bg-cyan" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="text-4xl font-semibold leading-[1.05] tracking-tighter text-balance md:text-6xl">{title}</h2>
      {description && <p className="leading-relaxed text-muted-foreground text-pretty">{description}</p>}
    </Reveal>
  )
}

export function FilterTabs<T extends string>({
  options,
  value,
  onChange,
  label,
  counts,
}: {
  options: readonly T[]
  value: T
  onChange: (v: T) => void
  label: string
  counts?: Partial<Record<T, number>>
}) {
  return (
    <div role="group" aria-label={label} className="glass flex w-fit flex-wrap gap-1 rounded-full p-1">
      {options.map((opt) => {
        const active = value === opt
        return (
          <button
            key={opt}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(opt)}
            className={cn(
              'relative rounded-full px-4 py-1.5 text-sm transition-colors',
              active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {active && (
              <motion.span
                layoutId={`${label}-pill`}
                className="absolute inset-0 rounded-full border border-primary/40 bg-primary/15"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                aria-hidden="true"
              />
            )}
            <span className="relative flex items-center gap-1.5">
              {opt}
              {counts?.[opt] !== undefined && (
                <span className="font-mono text-xs text-muted-foreground">{counts[opt]}</span>
              )}
            </span>
          </button>
        )
      })}
    </div>
  )
}
