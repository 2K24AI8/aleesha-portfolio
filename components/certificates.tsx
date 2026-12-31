'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, BadgeCheck } from 'lucide-react'
import { certFilters, certificates, links, type CertCategory } from '@/lib/data'
import { FilterTabs, SectionHeading } from './reveal'

const counts = certFilters.reduce(
  (acc, f) => {
    acc[f] = f === 'All' ? certificates.length : certificates.filter((c) => c.category === f).length
    return acc
  },
  {} as Record<(typeof certFilters)[number], number>,
)

function issuerShort(issuer: string) {
  if (issuer.startsWith('Univ. of Virginia')) return 'UVA'
  if (issuer.includes('HEC')) return 'HEC'
  if (issuer === 'DeepLearning.AI') return 'DL.AI'
  return issuer
}

export function Certificates() {
  const [filter, setFilter] = useState<(typeof certFilters)[number]>('All')
  const visible = certificates.filter((c) => filter === 'All' || c.category === (filter as CertCategory))

  return (
    <section id="certificates" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          eyebrow="Licenses & certifications"
          title={
            <>
              <span className="text-gradient">27</span> verified credentials.
            </>
          }
          description="Coursera certificates from Google, IBM, DeepLearning.AI, the University of Virginia, and HEC Pakistan — all verifiable on LinkedIn."
        />
        <a
          href={links.linkedinCerts}
          target="_blank"
          rel="noreferrer"
          className="inline-flex w-fit shrink-0 items-center gap-1.5 text-sm text-cyan underline-offset-4 hover:underline"
        >
          Verify all on LinkedIn <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </div>

      <div className="mt-8">
        <FilterTabs label="Filter certificates" options={certFilters} value={filter} onChange={setFilter} counts={counts} />
      </div>

      <motion.ul layout className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((cert) => {
            const index = certificates.indexOf(cert) + 1
            return (
              <motion.li
                key={cert.title}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
              >
                <a
                  href={links.linkedinCerts}
                  target="_blank"
                  rel="noreferrer"
                  className="glass glow-card group flex h-full flex-col gap-4 rounded-xl p-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary px-2.5 py-0.5 font-mono text-xs text-foreground/90">
                      <BadgeCheck className="size-3.5 text-live" aria-hidden="true" />
                      {issuerShort(cert.issuer)}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">#{String(index).padStart(2, '0')}</span>
                  </div>
                  <h3 className="text-sm font-medium leading-snug text-pretty">{cert.title}</h3>
                  <div className="mt-auto flex items-center justify-between gap-3 text-xs text-muted-foreground">
                    <span>{cert.issuer}</span>
                    <span className="inline-flex items-center gap-1 transition-colors group-hover:text-cyan">
                      Verify <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              </motion.li>
            )
          })}
        </AnimatePresence>
      </motion.ul>
    </section>
  )
}
