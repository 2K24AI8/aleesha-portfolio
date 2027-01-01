'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Play } from 'lucide-react'
import { cn } from '@/lib/utils'
import { projectFilters, projects, type Project } from '@/lib/data'
import { Modal } from './modal'
import { ProjectDemo } from './project-demos'
import { SectionHeading } from './reveal'

export function Projects() {
  const [filter, setFilter] = useState<(typeof projectFilters)[number]>('All')
  const [active, setActive] = useState<Project | null>(null)

  const visible = projects.filter(
    (p) => filter === 'All' || p.categories.includes(filter as Project['categories'][number]),
  )

  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Featured projects"
          title={
            <>
              Products, <span className="text-gradient">not notebooks.</span>
            </>
          }
          description="Every project ships with an interactive in-browser demo. Click one to try it."
        />

        {/* Sleek Single-Line Dark Glass Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter projects"
          className="flex w-fit max-w-full flex-wrap items-center gap-1.5 rounded-full border border-purple-400/25 bg-white/10 p-1.5 backdrop-blur-md"
        >
          {projectFilters.map((opt) => {
            const selected = filter === opt
            return (
              <button
                key={opt}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setFilter(opt)}
                className={cn(
                  'whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-200',
                  selected
                    ? 'bg-gradient-to-r from-violet-600 to-pink-600 text-white shadow-md'
                    : 'text-purple-200 hover:bg-white/10 hover:text-white',
                )}
              >
                {opt}
              </button>
            )
          })}
        </div>
      </div>

      <motion.ul layout className="mt-12 grid gap-4 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visible.map((project, i) => {
            const featured = project.id === 'contract'
            return (
              <motion.li
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className={cn(featured && 'md:col-span-2')}
              >
                <article
                  className={cn(
                    'glass glow-card flex h-full flex-col gap-6 rounded-2xl p-6 md:p-8',
                    featured && 'md:flex-row md:items-end md:justify-between',
                  )}
                >
                  <div className="flex flex-col gap-4">
                    <p className="font-mono text-xs uppercase tracking-widest text-cyan">{project.label}</p>
                    <h3
                      className={cn(
                        'font-semibold tracking-tight text-balance',
                        featured ? 'text-3xl md:text-4xl' : 'text-2xl',
                      )}
                    >
                      {project.title}
                    </h3>
                    <p className="max-w-2xl leading-relaxed text-muted-foreground text-pretty">{project.summary}</p>
                    <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
                      {project.tech.map((t) => (
                        <li
                          key={t}
                          className="rounded-md border border-purple-400/20 bg-white/10 px-2.5 py-1 font-mono text-xs text-purple-200"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-auto flex shrink-0 flex-wrap gap-2 md:mt-0">
                    <button
                      type="button"
                      onClick={() => setActive(project)}
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan to-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
                    >
                      <Play className="size-3.5" aria-hidden="true" />
                      Try Live Demo
                    </button>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/30 px-4 py-2 text-sm text-purple-100 transition-colors hover:border-pink-400 hover:text-white"
                      >
                        View Code on GitHub <ArrowUpRight className="size-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              </motion.li>
            )
          })}
        </AnimatePresence>
      </motion.ul>

      <Modal open={active !== null} onClose={() => setActive(null)} title={active?.title ?? ''} eyebrow="Live demo">
        {active && <ProjectDemo key={active.id} kind={active.id} />}
      </Modal>
    </section>
  )
}
