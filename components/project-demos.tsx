'use client'

import { useMemo, useState } from 'react'
import { Activity, AlertTriangle, BookOpen, Car, CheckCircle2, RotateCcw, Search } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { DemoKind } from '@/lib/data'

const pill =
  'rounded-full border border-border px-3 py-1 text-xs transition-colors hover:border-primary hover:text-primary'

const SAMPLE_CLAUSE =
  'The Client shall indemnify the Provider against all losses. This Agreement will automatically renew for successive one-year terms, and the Provider may terminate at any time without notice. Late payments incur a penalty of 5% per week.'

const RISK_RULES = [
  { pattern: /indemnif/i, label: 'One-sided indemnification', level: 'High' },
  { pattern: /automatically renew|auto-renew/i, label: 'Automatic renewal', level: 'Medium' },
  { pattern: /terminate.*without notice|without notice/i, label: 'Termination without notice', level: 'High' },
  { pattern: /penalty|liquidated damages/i, label: 'Penalty clause', level: 'Medium' },
  { pattern: /unlimited liability/i, label: 'Unlimited liability', level: 'High' },
  { pattern: /exclusive/i, label: 'Exclusivity restriction', level: 'Low' },
  { pattern: /non-compete/i, label: 'Non-compete obligation', level: 'Medium' },
] as const

function ContractDemo() {
  const [text, setText] = useState(SAMPLE_CLAUSE)
  const [result, setResult] = useState<(typeof RISK_RULES)[number][] | null>(null)

  const score = result
    ? Math.min(100, result.reduce((sum, r) => sum + (r.level === 'High' ? 35 : r.level === 'Medium' ? 20 : 10), 0))
    : 0

  return (
    <div className="flex flex-col gap-4">
      <label htmlFor="clause" className="text-sm text-muted-foreground">
        Paste a contract clause
      </label>
      <textarea
        id="clause"
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={5}
        className="w-full resize-none rounded-xl border border-border bg-background p-4 text-sm leading-relaxed focus:border-primary focus:outline-none"
      />
      <button
        type="button"
        onClick={() => setResult(RISK_RULES.filter((r) => r.pattern.test(text)))}
        className="w-fit rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground"
      >
        Analyze clause
      </button>
      {result && (
        <div className="flex flex-col gap-3 rounded-xl border border-border bg-background p-4" aria-live="polite">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Overall risk score</span>
            <span className="font-mono text-3xl text-primary">{score}/100</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-muted">
            <div className="h-full bg-primary transition-all duration-700" style={{ width: `${score}%` }} />
          </div>
          {result.length === 0 ? (
            <p className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="size-4 text-primary" aria-hidden="true" /> No risky patterns detected.
            </p>
          ) : (
            <ul className="flex flex-col gap-2">
              {result.map((r) => (
                <li key={r.label} className="flex items-center justify-between gap-3 text-sm">
                  <span className="flex items-center gap-2">
                    <AlertTriangle className="size-4 text-primary" aria-hidden="true" />
                    {r.label}
                  </span>
                  <span className="text-xs uppercase tracking-wider text-muted-foreground">{r.level}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}

const TRAFFIC_SCENES = [
  {
    id: 'rush',
    name: 'Peak Rush Hour',
    fps: 34,
    detections: [
      { label: 'Car', conf: 0.94, top: '24%', left: '14%', w: '24%', h: '26%' },
      { label: 'Truck', conf: 0.89, top: '20%', left: '54%', w: '28%', h: '32%' },
      { label: 'Bike', conf: 0.82, top: '58%', left: '34%', w: '14%', h: '22%' },
      { label: 'Car', conf: 0.76, top: '56%', left: '62%', w: '22%', h: '25%' },
      { label: 'Car', conf: 0.64, top: '34%', left: '40%', w: '15%', h: '18%' },
      { label: 'Bike', conf: 0.51, top: '64%', left: '16%', w: '12%', h: '19%' },
      { label: 'Car', conf: 0.42, top: '18%', left: '38%', w: '13%', h: '15%' },
    ],
  },
  {
    id: 'highway',
    name: 'Highway Flow',
    fps: 41,
    detections: [
      { label: 'Car', conf: 0.92, top: '28%', left: '22%', w: '22%', h: '24%' },
      { label: 'Truck', conf: 0.87, top: '22%', left: '58%', w: '26%', h: '30%' },
      { label: 'Car', conf: 0.68, top: '55%', left: '44%', w: '20%', h: '22%' },
      { label: 'Bike', conf: 0.46, top: '60%', left: '20%', w: '12%', h: '18%' },
    ],
  },
  {
    id: 'night',
    name: 'Low-Traffic Lane',
    fps: 45,
    detections: [
      { label: 'Car', conf: 0.91, top: '34%', left: '36%', w: '24%', h: '26%' },
      { label: 'Bike', conf: 0.58, top: '58%', left: '58%', w: '13%', h: '20%' },
    ],
  },
] as const

function TrafficDemo() {
  const [sceneIdx, setSceneIdx] = useState(0)
  const [confThreshold, setConfThreshold] = useState(0.4)

  const scene = TRAFFIC_SCENES[sceneIdx]
  const active = useMemo(
    () => scene.detections.filter((d) => d.conf >= confThreshold),
    [scene, confThreshold],
  )

  const counts = useMemo(
    () => ({
      cars: active.filter((d) => d.label === 'Car').length,
      trucks: active.filter((d) => d.label === 'Truck').length,
      bikes: active.filter((d) => d.label === 'Bike').length,
    }),
    [active],
  )

  const density =
    active.length >= 5 ? 'HIGH / CONGESTED' : active.length >= 3 ? 'MODERATE' : 'LOW / CLEAR'

  return (
    <div className="flex flex-col gap-4">
      {/* Scene Selector */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {TRAFFIC_SCENES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSceneIdx(idx)}
              className={cn(
                pill,
                sceneIdx === idx && 'border-primary bg-primary text-primary-foreground hover:text-primary-foreground',
              )}
            >
              {s.name}
            </button>
          ))}
        </div>
        <span className="font-mono text-xs text-muted-foreground">YOLOv8n · {scene.fps} FPS</span>
      </div>

      {/* Simulated YOLOv8 Detection Frame + ROI Line */}
      <div className="relative h-56 w-full overflow-hidden rounded-xl border border-border bg-[#0b0716] p-3 text-white">
        {/* Perspective Road Lanes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(168,85,247,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(168,85,247,0.2) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        {/* ROI Counting Line */}
        <div className="pointer-events-none absolute inset-x-4 top-1/2 flex -translate-y-1/2 items-center justify-between border-t-2 border-dashed border-pink-400/80 pt-1">
          <span className="font-mono text-[10px] tracking-wider text-pink-300 uppercase">ROI Counting Line</span>
          <span className="font-mono text-[10px] text-purple-200">conf ≥ {confThreshold.toFixed(2)}</span>
        </div>

        {/* Bounding Boxes */}
        {active.map((box, i) => (
          <div
            key={`${scene.id}-${i}`}
            style={{ top: box.top, left: box.left, width: box.w, height: box.h }}
            className="absolute rounded border-2 border-emerald-400 bg-emerald-400/10 transition-all duration-300"
          >
            <span className="absolute -top-4 left-0 whitespace-nowrap rounded bg-emerald-400 px-1 py-0.2 font-mono text-[9px] font-bold text-black">
              {box.label} {box.conf.toFixed(2)}
            </span>
          </div>
        ))}
      </div>

      {/* Confidence Threshold Slider */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <label htmlFor="yolo-conf">YOLOv8 Confidence Threshold</label>
          <span className="font-mono text-primary">{confThreshold.toFixed(2)}</span>
        </div>
        <input
          id="yolo-conf"
          type="range"
          min={0.25}
          max={0.85}
          step={0.05}
          value={confThreshold}
          onChange={(e) => setConfThreshold(parseFloat(e.target.value))}
          className="accent-primary"
        />
      </div>

      {/* Live Telemetry Metrics */}
      <div className="grid grid-cols-2 gap-3 rounded-xl border border-border bg-background p-4 sm:grid-cols-4" aria-live="polite">
        <div className="flex flex-col">
          <span className="text-[11px] text-muted-foreground">Total Vehicles</span>
          <span className="mt-0.5 flex items-center gap-1.5 font-mono text-xl font-semibold text-primary">
            <Car className="size-4" aria-hidden="true" /> {active.length}
          </span>
        </div>
        <div className="flex flex-col">
          <span className="text-[11px] text-muted-foreground">Breakdown</span>
          <span className="mt-1 font-mono text-xs">
            {counts.cars}C · {counts.bikes}B · {counts.trucks}T
          </span>
        </div>
        <div className="col-span-2 flex flex-col sm:items-end">
          <span className="text-[11px] text-muted-foreground">Traffic Density Status</span>
          <span className="mt-0.5 flex items-center gap-1.5 font-mono text-sm font-semibold text-primary">
            <Activity className="size-4" aria-hidden="true" /> {density}
          </span>
        </div>
      </div>
    </div>
  )
}

const ALL_SKILLS = ['Python', 'Statistics', 'SQL', 'Deep Learning', 'NLP', 'APIs', 'UI/UX', 'Figma', 'Cloud', 'Research']

const CAREERS = [
  { title: 'NLP Engineer', skills: ['Python', 'NLP', 'Deep Learning', 'APIs'], salary: '$95k – $140k' },
  { title: 'Data Scientist', skills: ['Python', 'Statistics', 'SQL', 'Research'], salary: '$85k – $130k' },
  { title: 'ML Engineer', skills: ['Python', 'Deep Learning', 'Cloud', 'APIs'], salary: '$100k – $150k' },
  { title: 'AI Product Designer', skills: ['UI/UX', 'Figma', 'Research', 'NLP'], salary: '$80k – $120k' },
]

function CareerDemo() {
  const [selected, setSelected] = useState<string[]>(['Python', 'NLP'])

  const ranked = useMemo(
    () =>
      CAREERS.map((c) => {
        const have = c.skills.filter((s) => selected.includes(s))
        return {
          ...c,
          match: Math.round((have.length / c.skills.length) * 100),
          missing: c.skills.filter((s) => !selected.includes(s)),
        }
      }).sort((a, b) => b.match - a.match),
    [selected],
  )

  return (
    <div className="flex flex-col gap-5">
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 text-sm text-muted-foreground">Select your skills</legend>
        <div className="flex flex-wrap gap-2">
          {ALL_SKILLS.map((s) => {
            const on = selected.includes(s)
            return (
              <button
                key={s}
                type="button"
                aria-pressed={on}
                onClick={() => setSelected((prev) => (on ? prev.filter((x) => x !== s) : [...prev, s]))}
                className={cn(pill, on && 'border-primary bg-primary text-primary-foreground hover:text-primary-foreground')}
              >
                {s}
              </button>
            )
          })}
        </div>
      </fieldset>
      <ul className="flex flex-col gap-3" aria-live="polite">
        {ranked.map((c) => (
          <li key={c.title} className="flex flex-col gap-2 rounded-xl border border-border bg-background p-4">
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-medium">{c.title}</span>
              <span className="font-mono text-2xl text-primary">{c.match}%</span>
            </div>
            <div className="h-1 overflow-hidden rounded-full bg-muted">
              <div className="h-full bg-primary transition-all duration-500" style={{ width: `${c.match}%` }} />
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {c.missing.length ? `Missing: ${c.missing.join(', ')}` : 'All core skills covered'} · Salary {c.salary}
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}

const BOOKS = [
  { title: 'Deep Learning', author: 'Goodfellow et al.' },
  { title: 'Pattern Recognition and ML', author: 'Christopher Bishop' },
  { title: 'Speech and Language Processing', author: 'Jurafsky & Martin' },
  { title: 'Hands-On Machine Learning', author: 'Aurélien Géron' },
  { title: 'Artificial Intelligence: A Modern Approach', author: 'Russell & Norvig' },
]

function LibraryDemo() {
  const [query, setQuery] = useState('')
  const [issued, setIssued] = useState<string[]>(['Deep Learning'])
  const visible = BOOKS.filter((b) => `${b.title} ${b.author}`.toLowerCase().includes(query.toLowerCase()))

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-background">
      <div className="flex items-center gap-2 border-b border-border px-4 py-2 text-xs text-muted-foreground">
        <span className="size-2.5 rounded-full bg-muted" />
        <span className="size-2.5 rounded-full bg-muted" />
        <span className="size-2.5 rounded-full bg-muted" />
        <span className="ml-2">library.py — cefpython window</span>
      </div>
      <div className="flex flex-col gap-4 p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <label htmlFor="book-search" className="sr-only">Search books</label>
          <input
            id="book-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search title or author"
            className="w-full rounded-lg border border-border bg-card py-2 pl-9 pr-3 text-sm focus:border-primary focus:outline-none"
          />
        </div>
        <p className="text-xs text-muted-foreground">
          {BOOKS.length - issued.length} available · {issued.length} issued
        </p>
        <ul className="flex flex-col divide-y divide-border">
          {visible.map((b) => {
            const out = issued.includes(b.title)
            return (
              <li key={b.title} className="flex items-center justify-between gap-3 py-3">
                <span className="flex items-start gap-3">
                  <BookOpen className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span className="flex flex-col">
                    <span className="text-sm">{b.title}</span>
                    <span className="text-xs text-muted-foreground">{b.author}</span>
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => setIssued((prev) => (out ? prev.filter((t) => t !== b.title) : [...prev, b.title]))}
                  className={cn(pill, 'shrink-0', out && 'border-primary text-primary')}
                >
                  {out ? 'Return' : 'Issue'}
                </button>
              </li>
            )
          })}
          {visible.length === 0 && <li className="py-3 text-sm text-muted-foreground">No books found.</li>}
        </ul>
      </div>
    </div>
  )
}

const WORDS = ['TRANSFORMER', 'EMBEDDING', 'GRADIENT', 'TOKENIZER', 'NEURON', 'ATTENTION', 'PYTHON', 'VECTOR']
const MAX_MISSES = 6
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

function HangmanDemo() {
  const [word, setWord] = useState(WORDS[0])
  const [guesses, setGuesses] = useState<string[]>([])

  const misses = guesses.filter((g) => !word.includes(g)).length
  const won = word.split('').every((l) => guesses.includes(l))
  const lost = misses >= MAX_MISSES
  const over = won || lost

  function reset() {
    const options = WORDS.filter((w) => w !== word)
    setWord(options[Math.floor(Math.random() * options.length)])
    setGuesses([])
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">Theme: AI vocabulary</p>
        <p className="text-sm">
          Lives{' '}
          <span className="font-mono text-2xl text-primary">{MAX_MISSES - misses}</span>
        </p>
      </div>
      <div className="flex gap-1" aria-hidden="true">
        {Array.from({ length: MAX_MISSES }).map((_, i) => (
          <span key={i} className={cn('h-1.5 flex-1 rounded-full', i < misses ? 'bg-destructive' : 'bg-primary')} />
        ))}
      </div>
      <p className="flex flex-wrap justify-center gap-2 font-mono text-4xl tracking-widest" aria-label="Word to guess">
        {word.split('').map((l, i) => (
          <span key={i} className="w-7 border-b border-border text-center">
            {guesses.includes(l) || lost ? l : '\u00A0'}
          </span>
        ))}
      </p>
      <p className="sr-only" aria-live="polite">
        {won ? 'You won!' : lost ? `Out of lives. The word was ${word}.` : ''}
      </p>
      {over ? (
        <div className="flex flex-col items-center gap-3 text-center">
          <p className="font-mono text-2xl">{won ? 'Model converged. You win.' : `The word was ${word}.`}</p>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground"
          >
            <RotateCcw className="size-4" aria-hidden="true" /> Play again
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-7 gap-1.5 sm:grid-cols-9">
          {ALPHABET.map((l) => {
            const used = guesses.includes(l)
            return (
              <button
                key={l}
                type="button"
                disabled={used}
                onClick={() => setGuesses((prev) => [...prev, l])}
                className={cn(
                  'rounded-md border border-border py-2 text-sm transition-colors hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-30',
                  used && word.includes(l) && 'border-primary bg-primary text-primary-foreground disabled:opacity-100',
                )}
              >
                {l}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

export function ProjectDemo({ kind }: { kind: DemoKind }) {
  return (
    <div className="flex flex-col gap-5">
      <p className="rounded-lg border border-border bg-background px-3 py-2 text-xs leading-relaxed text-muted-foreground">
        Interactive browser preview — a lightweight simulation of the original Python project.
      </p>
      {kind === 'contract' && <ContractDemo />}
      {kind === 'traffic' && <TrafficDemo />}
      {kind === 'career' && <CareerDemo />}
      {kind === 'library' && <LibraryDemo />}
      {kind === 'hangman' && <HangmanDemo />}
    </div>
  )
}
