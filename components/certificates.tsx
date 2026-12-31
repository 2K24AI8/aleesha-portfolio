'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Award, BadgeCheck, ChevronDown, ChevronUp, Search, Sparkles } from 'lucide-react'
import { certFilters, certificates, links, type CertCategory } from '@/lib/data'
import { FilterTabs, SectionHeading } from './reveal'

const counts = certFilters.reduce(
  (acc, f) => {
    acc[f] = f === 'All' ? certificates.length : certificates.filter((c) => c.category === f).length
    return acc
  },
  {} as Record<(typeof certFilters)[number], number>,
)

function getIssuerStyle(issuer: string) {
  if (issuer.includes('Google')) {
    return {
      short: 'Google',
      bar: 'from-violet-600 via-purple-500 to-pink-500',
      badge: 'bg-purple-500/10 text-purple-700 border-purple-300/60',
    }
  }
  if (issuer.includes('IBM')) {
    return {
      short: 'IBM',
      bar: 'from-indigo-600 via-blue-600 to-violet-600',
      badge: 'bg-indigo-500/10 text-indigo-700 border-indigo-300/60',
    }
  }
  if (issuer === 'DeepLearning.AI') {
    return {
      short: 'DeepLearning.AI',
      bar: 'from-pink-600 via-rose-500 to-amber-500',
      badge: 'bg-pink-500/10 text-pink-700 border-pink-300/60',
    }
  }
  if (issuer.startsWith('Univ. of Virginia')) {
    return {
      short: 'UVA · Darden & BCG',
      bar: 'from-fuchsia-600 via-purple-600 to-indigo-600',
      badge: 'bg-fuchsia-500/10 text-fuchsia-700 border-fuchsia-300/60',
    }
  }
  return {
    short: 'HEC Pakistan',
    bar: 'from-emerald-600 via-teal-500 to-cyan-500',
    badge: 'bg-emerald-500/10 text-emerald-700 border-emerald-300/60',
  }
}

export function Certificates() {
  const [filter, setFilter] = useState<(typeof certFilters)[number]>('All')
  const [query, setQuery] = useState('')
  const [expanded, setExpanded] = useState(false)

  const filtered = certificates.filter((c) => {
    const matchesTab = filter === 'All' || c.category === (filter as CertCategory)
    const matchesSearch =
      !query.trim() ||
      c.title.toLowerCase().includes(query.toLowerCase()) ||
      c.issuer.toLowerCase().includes(query.toLowerCase())
    return matchesTab && matchesSearch
  })

  // Show top 6 by default when "All" is selected & not searching, so the section looks sleek & balanced
  const isDefaultView = filter === 'All' && !query.trim()
  const visible = isDefaultView && !expanded ? filtered.slice(0, 6) : filtered

  return (
    <section id="certificates" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      {/* Header Row */}
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          eyebrow="Licenses & verified credentials"
          title={
            <>
              <span className="text-gradient">27</span> industry certifications.
            </>
          }
          description="Verified coursework & specializations from Google, IBM, DeepLearning.AI, the University of Virginia, and HEC Pakistan."
        />
        <a
          href={links.linkedinCerts}
          target="_blank"
          rel="noreferrer"
          className="glass glow-card inline-flex w-fit shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-primary transition hover:-translate-y-0.5"
        >
          <Award className="size-4 text-cyan" />
          Verify All 27 on LinkedIn
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </a>
      </div>

      {/* Filter Tabs + Live Search Bar */}
      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <FilterTabs label="Filter certificates" options={certFilters} value={filter} onChange={setFilter} counts={counts} />

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Google, IBM, Keras..."
            aria-label="Search certificates"
            className="glass w-full rounded-full py-2 pr-4 pl-10 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
          />
        </div>
      </div>

      {/* Executive Credential Cards Grid */}
      <motion.ul layout className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((cert) => {
            const index = certificates.indexOf(cert) + 1
            const style = getIssuerStyle(cert.issuer)
            const isFeatured = index <= 6

            return (
              <motion.li
                key={cert.title}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
              >
                <a
                  href={links.linkedinCerts}
                  target="_blank"
                  rel="noreferrer"
                  className="glass glow-card group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6 transition-all"
                >
                  {/* Top Signature Gradient Ribbon */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-0 right-0 left-0 h-1 bg-gradient-to-r ${style.bar} opacity-80 transition-opacity group-hover:opacity-100`}
                  />

                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold ${style.badge}`}
                      >
                        <BadgeCheck className="size-3.5" aria-hidden="true" />
                        {style.short}
                      </span>

                      <div className="flex items-center gap-2">
                        {isFeatured && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-primary/15 to-cyan/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-primary">
                            <Sparkles className="size-2.5" /> TOP
                          </span>
                        )}
                        <span className="font-mono text-xs font-medium text-muted-foreground">
                          #{String(index).padStart(2, '0')}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-base font-semibold leading-snug tracking-tight text-foreground text-pretty group-hover:text-primary transition-colors">
                      {cert.title}
                    </h3>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-border/60 pt-3.5 text-xs text-muted-foreground">
                    <span className="truncate font-medium">{cert.issuer}</span>
                    <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-primary transition-transform group-hover:translate-x-0.5">
                      Credential <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              </motion.li>
            )
          })}
        </AnimatePresence>
      </motion.ul>

      {/* Expand / Collapse All 27 Button */}
      {isDefaultView && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="glass glow-card inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold text-foreground shadow-md transition-transform hover:-translate-y-0.5"
          >
            {expanded ? (
              <>
                Show Featured 6 Only <ChevronUp className="size-4 text-primary" />
              </>
            ) : (
              <>
                Explore All 27 Verified Certificates <ChevronDown className="size-4 text-primary" />
              </>
            )}
          </button>
        </div>
      )}
    </section>
  )
}
