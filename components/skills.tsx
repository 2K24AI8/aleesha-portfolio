'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Brain, Code2, Palette, Search, Server, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'
import { skillGroups, type SkillGroupId } from '@/lib/data'
import { FilterTabs, SectionHeading } from './reveal'

const icons: Record<SkillGroupId, typeof Code2> = {
  languages: Code2,
  ai: Brain,
  genai: Sparkles,
  web: Server,
  creative: Palette,
}

const groupStyles: Record<
  SkillGroupId,
  { span: string; bar: string; iconBg: string; iconColor: string; pillHover: string }
> = {
  languages: {
    span: 'md:col-span-2',
    bar: 'from-violet-600 to-purple-500',
    iconBg: 'bg-violet-500/10 border-violet-300/60',
    iconColor: 'text-violet-600',
    pillHover: 'hover:border-violet-500 hover:bg-violet-500/10 hover:text-violet-900',
  },
  ai: {
    span: 'md:col-span-4',
    bar: 'from-purple-600 via-fuchsia-500 to-pink-500',
    iconBg: 'bg-fuchsia-500/10 border-fuchsia-300/60',
    iconColor: 'text-fuchsia-600',
    pillHover: 'hover:border-fuchsia-500 hover:bg-fuchsia-500/10 hover:text-fuchsia-900',
  },
  genai: {
    span: 'md:col-span-4',
    bar: 'from-pink-600 via-rose-500 to-purple-600',
    iconBg: 'bg-pink-500/10 border-pink-300/60',
    iconColor: 'text-pink-600',
    pillHover: 'hover:border-pink-500 hover:bg-pink-500/10 hover:text-pink-900',
  },
  web: {
    span: 'md:col-span-2',
    bar: 'from-indigo-600 to-violet-500',
    iconBg: 'bg-indigo-500/10 border-indigo-300/60',
    iconColor: 'text-indigo-600',
    pillHover: 'hover:border-indigo-500 hover:bg-indigo-500/10 hover:text-indigo-900',
  },
  creative: {
    span: 'md:col-span-6',
    bar: 'from-purple-600 via-pink-500 to-amber-500',
    iconBg: 'bg-purple-500/10 border-purple-300/60',
    iconColor: 'text-purple-600',
    pillHover: 'hover:border-purple-500 hover:bg-purple-500/10 hover:text-purple-900',
  },
}

const CORE_SKILLS = new Set([
  'Python',
  'PyTorch',
  'TensorFlow',
  'Hugging Face Transformers',
  'LangChain',
  'Google Gemini API',
  'RAG',
  'FAISS Vector Search',
  'FastAPI',
  'Next.js',
  'Figma',
])

const tabs = ['All', ...skillGroups.map((g) => g.tab)] as const

export function Skills() {
  const [tab, setTab] = useState<string>('All')
  const [query, setQuery] = useState('')

  const visible = skillGroups
    .filter((g) => tab === 'All' || g.tab === tab)
    .map((g) => ({
      ...g,
      filteredItems: query.trim()
        ? g.items.filter((item) => item.toLowerCase().includes(query.toLowerCase()))
        : g.items,
    }))
    .filter((g) => g.filteredItems.length > 0)

  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Tech stack"
            title={
              <>
                The <span className="text-gradient">toolkit</span> behind the builds.
              </>
            }
            description="Fifty-plus tools across languages, deep learning, generative AI, and shipping infrastructure. Highlighted pills mark core daily drivers."
          />

          {/* Live Skill Search Input */}
          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Find Python, PyTorch, RAG..."
              aria-label="Search skills"
              className="glass w-full rounded-full py-2.5 pr-4 pl-10 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
          </div>
        </div>

        <FilterTabs label="Skill categories" options={tabs} value={tab} onChange={setTab} />
      </div>

      <motion.ul layout className="mt-10 grid gap-5 md:grid-cols-6">
        <AnimatePresence mode="popLayout">
          {visible.map((group, i) => {
            const Icon = icons[group.id]
            const style = groupStyles[group.id]
            return (
              <motion.li
                key={group.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className={cn(tab === 'All' && !query.trim() ? style.span : 'md:col-span-6')}
              >
                <article className="glass glow-card relative flex h-full flex-col gap-6 overflow-hidden rounded-2xl p-6 md:p-7">
                  {/* Top Category Gradient Accent Line */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-0 right-0 left-0 h-1 bg-gradient-to-r ${style.bar}`}
                  />

                  <div className="flex items-start justify-between gap-4">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-2.5">
                        <h3 className="text-lg font-semibold tracking-tight text-foreground">{group.title}</h3>
                        <span className="rounded-full bg-secondary px-2.5 py-0.5 font-mono text-[11px] font-medium text-muted-foreground">
                          {group.filteredItems.length}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-muted-foreground">{group.description}</p>
                    </div>

                    <span
                      className={cn(
                        'flex size-11 shrink-0 items-center justify-center rounded-2xl border shadow-sm',
                        style.iconBg,
                      )}
                    >
                      <Icon className={cn('size-5', style.iconColor)} aria-hidden="true" />
                    </span>
                  </div>

                  <ul className="mt-auto flex flex-wrap gap-2" aria-label={group.title}>
                    {group.filteredItems.map((item) => {
                      const isCore = CORE_SKILLS.has(item)
                      return (
                        <li
                          key={item}
                          className={cn(
                            'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-200 hover:-translate-y-0.5',
                            isCore
                              ? 'border-primary/40 bg-gradient-to-r from-primary/10 to-cyan/10 text-foreground shadow-xs'
                              : 'border-border bg-white/80 text-foreground/85',
                            style.pillHover,
                          )}
                        >
                          {isCore && (
                            <span
                              className="size-1.5 rounded-full bg-gradient-to-r from-primary to-cyan"
                              aria-hidden="true"
                            />
                          )}
                          <span>{item}</span>
                        </li>
                      )
                    })}
                  </ul>
                </article>
              </motion.li>
            )
          })}
        </AnimatePresence>
      </motion.ul>
    </section>
  )
}
