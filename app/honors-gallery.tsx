'use client'

import { useState } from 'react'
import { Eye, Trophy, X } from 'lucide-react'

const proofs = [
  { title: 'Best Cadet Certificate', year: '2022', image: '/best-cadet.jpg' },
  { title: 'Champions in Football', year: '2021–22', image: '/football-champion.jpg' },
  { title: 'Inter-House Hockey (2020–21)', year: '2020–21', image: '/hockey-2021.jpg' },
  { title: 'Inter-House Hockey (2019–20)', year: '2019–20', image: '/hockey-2020.jpg' },
  { title: 'Global Hippo Olympiad', year: '2021', image: '/hippo-olympiad.jpg' },
  { title: 'Kangaroo Linguistic Contest', year: '2020', image: '/kangaroo-contest.jpg' },
  { title: 'DigiSkills Graphic Design', year: '2021', image: '/digiskills-design.jpg' },
  { title: 'DigiSkills Freelancing', year: '2021', image: '/digiskills-freelancing.jpg' },
  { title: 'Bazm-e-Adab & Sports', year: '2014', image: '/bazm-adab-sports.jpg' },
]

export function HonorsGallery() {
  const [open, setOpen] = useState(false)
  const [idx, setIdx] = useState(0)

  return (
    <div className="mx-auto max-w-6xl px-6 pb-16">
      <div className="glass glow-card flex flex-col items-center justify-between gap-4 rounded-2xl p-6 sm:flex-row">
        <div className="flex items-center gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600">
            <Trophy className="size-5" />
          </span>
          <div>
            <h3 className="text-base font-semibold text-foreground">Verified Leadership, Sports &amp; Merit Archive</h3>
            <p className="text-xs text-muted-foreground">
              Click to view original Best Cadet Award, Football/Hockey Championships &amp; Olympiad certificates
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setIdx(0)
            setOpen(true)
          }}
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-primary to-cyan px-5 py-2.5 text-xs font-semibold text-white shadow-md transition-transform hover:-translate-y-0.5"
        >
          <Eye className="size-4" />
          View All 9 Original Certificates
        </button>
      </div>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-3xl border border-border bg-background p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div>
                <p className="font-mono text-[11px] uppercase text-primary">{proofs[idx].year}</p>
                <h4 className="text-lg font-semibold text-foreground">{proofs[idx].title}</h4>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full p-2 text-muted-foreground hover:bg-secondary"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="mt-4 flex max-h-[55vh] items-center justify-center overflow-hidden rounded-2xl bg-secondary/40 p-2">
              <img
                src={proofs[idx].image}
                alt={proofs[idx].title}
                className="max-h-[52vh] w-auto rounded-xl object-contain"
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {proofs.map((p, i) => (
                <button
                  key={p.title}
                  type="button"
                  onClick={() => setIdx(i)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                    idx === i
                      ? 'bg-gradient-to-r from-primary to-cyan text-white'
                      : 'border border-border bg-secondary text-foreground hover:bg-secondary/80'
                  }`}
                >
                  {p.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
