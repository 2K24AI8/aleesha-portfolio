'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Pause, Play } from 'lucide-react'
import { links } from '@/lib/data'
import { Reveal } from './reveal'

const ROLES = [
  'AI & ML Engineer',
  'LLM & RAG Architect',
  'Vibe Coder & Builder',
  'UI/UX & Graphic Designer',
]

export function Hero() {
  const [playing, setPlaying] = useState(false)
  const [roleIdx, setRoleIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    const audio = new Audio('/intro.mp3')
    audio.onended = () => setPlaying(false)
    audio.onerror = () => setPlaying(false)
    audioRef.current = audio

    return () => {
      audio.pause()
      audio.currentTime = 0
    }
  }, [])

  useEffect(() => {
    const current = ROLES[roleIdx]
    const speed = deleting ? 40 : 75

    const timer = setTimeout(() => {
      if (!deleting && displayed.length < current.length) {
        setDisplayed(current.slice(0, displayed.length + 1))
      } else if (!deleting && displayed.length === current.length) {
        setTimeout(() => setDeleting(true), 1600)
      } else if (deleting && displayed.length > 0) {
        setDisplayed(current.slice(0, displayed.length - 1))
      } else if (deleting && displayed.length === 0) {
        setDeleting(false)
        setRoleIdx((prev) => (prev + 1) % ROLES.length)
      }
    }, speed)

    return () => clearTimeout(timer)
  }, [displayed, deleting, roleIdx])

  const toggleAudio = () => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      setPlaying(false)
    } else {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false))
    }
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ rx: -y * 10, ry: x * 10 })
  }

  const resetTilt = () => setTilt({ rx: 0, ry: 0 })

  return (
    <section id="top" className="relative overflow-hidden bg-[#0b0716] text-white">
      {/* Ambient Cosmic Glow & Subtle Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_45%,rgba(168,85,247,0.28),rgba(236,72,153,0.12)_42%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(168,85,247,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(168,85,247,0.2) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 pt-16 pb-24 md:pt-24 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Left Column: Clean Editorial Typography */}
        <div className="flex flex-col gap-6">
          <Reveal>
            <p className="inline-flex w-fit items-center gap-2.5 rounded-full border border-purple-400/30 bg-white/5 px-4 py-1.5 text-xs font-medium text-purple-100 backdrop-blur-md">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="live-ping absolute inset-0 rounded-full bg-emerald-400" />
                <span className="relative size-2 rounded-full bg-emerald-400" />
              </span>
              Open to Remote AI Jobs, Internships or Freelance
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="text-5xl font-bold leading-[1.03] tracking-tight text-white sm:text-6xl md:text-7xl">
              Hi, I&apos;m Aleesha,
              <span className="mt-2 block min-h-[1.2em] bg-gradient-to-r from-purple-300 via-pink-300 to-sky-300 bg-clip-text text-3xl font-bold text-transparent sm:text-5xl">
                {displayed}
                <span className="ml-1 inline-block h-[0.85em] w-[3px] animate-pulse bg-pink-400 align-middle" />
              </span>
            </h1>
          </Reveal>

          <Reveal delay={150}>
            <p className="max-w-lg text-base leading-relaxed text-purple-200/85 md:text-lg">
              3rd Year BS AI Student at University of Sindh ·{' '}
              <span className="font-semibold text-white">Vibe Coder &amp; Graphic Designer</span>. Dream in code,
              build in reality — shipping LLM apps, legal RAG pipelines, and deep learning products.
            </p>
          </Reveal>

          <Reveal delay={220} className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-pink-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_25px_rgba(168,85,247,0.45)] transition-transform hover:-translate-y-0.5"
            >
              Explore My Work <ArrowDownRight className="size-4" />
            </a>
            <a
              href={links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-white/5 px-5 py-3 text-sm font-medium text-purple-100 backdrop-blur-md transition hover:border-pink-400/50 hover:bg-white/10 hover:text-white"
            >
              GitHub (@2K24AI8) <ArrowUpRight className="size-4" />
            </a>
            <a
              href={links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-white/5 px-5 py-3 text-sm font-medium text-purple-100 backdrop-blur-md transition hover:border-pink-400/50 hover:bg-white/10 hover:text-white"
            >
              LinkedIn <ArrowUpRight className="size-4" />
            </a>
          </Reveal>
        </div>

        {/* Right Column: Clean Luxury Video + Orbital Ring + PLAY INTRO */}
        <Reveal delay={180} className="relative mx-auto flex w-full max-w-[350px] items-center justify-center py-4">
          {/* Outer Rotating Orbital Ring */}
          <div
            aria-hidden="true"
            style={{ ['--spin-duration' as string]: '22s' }}
            className="spin-slow pointer-events-none absolute -inset-5 rounded-full border border-dashed border-purple-400/45"
          >
            <span className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-pink-400 shadow-[0_0_12px_#f472b6]" />
            <span className="absolute -bottom-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-purple-300 shadow-[0_0_12px_#d8b4fe]" />
          </div>

          {/* Clean Borderless Portrait Video */}
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={resetTilt}
            style={{ transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
            className="relative z-10 w-full max-w-[290px] overflow-hidden rounded-[2rem] border border-purple-400/35 bg-[#0b0716] shadow-[0_25px_70px_-15px_rgba(168,85,247,0.55)] transition-transform duration-200 ease-out"
          >
            <video
              src="/aleesha-hero.mp4"
              poster="/aleesha.png"
              autoPlay
              loop
              muted
              playsInline
              className="aspect-[9/14] w-full object-cover object-top"
            />
          </div>

          {/* Circular Play/Pause Audio Button */}
          <button
            onClick={toggleAudio}
            aria-label={playing ? 'Pause voice intro' : 'Play voice intro'}
            className={`group absolute right-0 bottom-2 z-20 flex size-20 flex-col items-center justify-center gap-1 rounded-full border-2 border-purple-300/50 bg-[#160f2b]/95 text-white shadow-[0_0_25px_rgba(236,72,153,0.45)] backdrop-blur-md transition-transform hover:scale-105 ${
              playing ? 'ring-4 ring-pink-400/50' : ''
            }`}
          >
            {playing ? (
              <Pause className="size-5 fill-current text-pink-400" />
            ) : (
              <Play className="size-5 translate-x-0.5 fill-current text-pink-400" />
            )}
            <span className="font-mono text-[9px] font-semibold tracking-wider uppercase text-purple-200">
              {playing ? 'PAUSE' : 'PLAY INTRO'}
            </span>
          </button>
        </Reveal>
      </div>
    </section>
  )
}
