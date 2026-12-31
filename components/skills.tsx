'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Brain, Code2, Palette, Server, Sparkles } from 'lucide-react'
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

const spans: Record<SkillGroupId, string> = {
  languages: 'md:col-span-2',
  ai: 'md:col-span-4',
  genai: 'md:col-span-4',
  web: 'md:col-span-2',
  creative: 'md:col-span-6',
}

const tabs = ['All', ...skillGroups.map((g) => g.tab)] as const

export function Skills() {
  const [tab, setTab] = useState<string>('All')
  const visible = tab === 'All' ? skillGroups : skillGroups.filter((g) => g.tab === tab)

  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <div className="flex flex-col gap-8">
        <SectionHeading
          eyebrow="Tech stack"
          title={
            <>
              The <span className="text-gradient">toolkit</span> behind the builds.
            </>
          }
          description="Fifty-plus tools across languages, deep learning, generative AI, and shipping infrastructure."
        />
        <FilterTabs label="Skill categories" options={tabs} value={tab} onChange={setTab} />
      </div>

      <motion.ul layout className="mt-10 grid gap-4 md:grid-cols-6">
        <AnimatePresence mode="popLayout">
          {visible.map((group, i) => {
            const Icon = icons[group.id]
            return (
              <motion.li
                key={group.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className={cn(tab === 'All' ? spans[group.id] : 'md:col-span-6')}
              >
                <article className="glass glow-card flex h-full flex-col gap-5 rounded-2xl p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex flex-col gap-1.5">
                      <h3 className="text-lg font-semibold tracking-tight">{group.title}</h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">{group.description}</p>
                    </div>
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-secondary">
                      <Icon className="size-5 text-cyan" aria-hidden="true" />
                    </span>
                  </div>
                  <ul className="mt-auto flex flex-wrap gap-2" aria-label={group.title}>
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-border bg-background/60 px-3 py-1 text-xs text-foreground/90 transition-colors hover:border-primary/60 hover:text-foreground"
                      >
                        {item}
                      </li>
                    ))}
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
