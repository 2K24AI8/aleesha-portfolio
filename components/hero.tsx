'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, GraduationCap, MapPin, Pause, Play, Sparkles, Zap } from 'lucide-react'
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
    const speed = deleting ? 42 : 78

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
    setTilt({ rx: -y * 12, ry: x * 12 })
  }

  const resetTilt = () => setTilt({ rx: 0, ry: 0 })

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="relative bg-gradient-to-br from-[#230c4e] via-[#5b21b6] to-[#be185d] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_45%,rgba(244,114,182,0.38),transparent_58%)]"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 pt-16 pb-24 md:pt-24 lg:grid-cols-[1.18fr_0.82fr]">
          <div className="flex flex-col gap-6">
            <Reveal>
              <p className="inline-flex w-fit items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                <span className="relative flex size-2" aria-hidden="true">
                  <span className="live-ping absolute inset-0 rounded-full bg-emerald-400" />
                  <span className="relative size-2 rounded-full bg-emerald-400" />
                </span>
                Open to Remote Roles, AI Internships &amp; Freelance
              </p>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="text-5xl font-bold leading-[1.02] tracking-tight text-white sm:text-6xl md:text-7xl">
                Hi, I&apos;m Aleesha,
                <span className="mt-2 block min-h-[1.15em] bg-gradient-to-r from-pink-200 via-purple-100 to-sky-200 bg-clip-text text-3xl font-bold text-transparent sm:text-5xl">
                  {displayed}
                  <span className="ml-1 inline-block h-[0.9em] w-[3px] animate-pulse bg-pink-300 align-middle" />
                </span>
              </h1>
            </Reveal>
            <Reveal delay={140} className="flex flex-col gap-3">
              <p className="inline-flex w-fit items-center gap-2 rounded-xl border border-pink-300/30 bg-white/10 px-3.5 py-1.5 font-mono text-xs text-pink-200">
                <Sparkles className="size-3.5 text-pink-300" />
                Dream in code, build in reality.
              </p>
              <p className="max-w-xl text-base leading-relaxed text-purple-100/95 md:text-lg">
                I architect <span className="font-semibold text-white">LLM apps, legal RAG pipelines,</span> and{' '}
                <span className="font-semibold text-white">deep learning models</span> — shipping real, intuitive
                products instead of static notebooks.
              </p>
            </Reveal>

            <Reveal delay={190} className="flex flex-wrap gap-2.5 text-xs text-purple-100">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 backdrop-blur-sm">
                <GraduationCap className="size-3.5 text-pink-300" /> 3rd Year BS AI · Univ. of Sindh
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 backdrop-blur-sm">
                <Zap className="size-3.5 text-amber-300" /> 3.93 CGPA · PM Laptop Scholar
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 backdrop-blur-sm">
                <MapPin className="size-3.5 text-sky-300" /> Pakistan · Remote Ready
              </span>
            </Reveal>

            <Reveal delay={240} className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#2e1065] shadow-lg transition-transform hover:-translate-y-0.5"
              >
                Explore My Work <ArrowDownRight className="size-4" />
              </a>
              <a
                href={links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white/20"
              >
                GitHub (@2K24AI8) <ArrowUpRight className="size-4" />
              </a>
              <a
                href={links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white/20"
              >
                LinkedIn <ArrowUpRight className="size-4" />
              </a>
            </Reveal>
          </div>

          <Reveal delay={180} className="relative mx-auto flex w-full max-w-[370px] items-center justify-center py-6">
            <div
              aria-hidden="true"
              style={{ ['--spin-duration' as string]: '22s' }}
              className="spin-slow pointer-events-none absolute -inset-5 rounded-full border border-dashed border-pink-300/45"
            >
              <span className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-pink-300 shadow-[0_0_12px_#f9a8d4]" />
              <span className="absolute -bottom-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-sky-300 shadow-[0_0_12px_#7dd3fc]" />
            </div>

            <div className="pointer-events-none absolute -left-4 top-8 z-20 hidden items-center gap-2 rounded-2xl border border-white/30 bg-[#181028]/85 px-3.5 py-2 text-xs font-medium text-white shadow-xl backdrop-blur-md sm:flex">
              <span className="size-2 rounded-full bg-pink-400 animate-ping" />
              <span>⚡ Shipping Legal RAG</span>
            </div>

            <div className="pointer-events-none absolute -left-3 bottom-6 z-20 hidden items-center gap-2 rounded-2xl border border-white/30 bg-[#181028]/85 px-3.5 py-2 text-xs text-purple-100 shadow-xl backdrop-blur-md sm:flex">
              <div className="flex h-4 items-end gap-0.5" aria-hidden="true">
                {[0.4, 0.9, 0.6, 1, 0.5, 0.85].map((h, idx) => (
                  <span
                    key={idx}
                    style={{
                      height: playing ? `${Math.round(h * 16)}px` : '4px',
                      transitionDelay: `${idx * 65}ms`,
                    }}
                    className={`w-1 rounded-full bg-gradient-to-t from-pink-400 to-sky-300 transition-all duration-200 ${
                      playing ? 'animate-pulse' : 'opacity-45'
                    }`}
                  />
                ))}
              </div>
              <span className="font-mono text-[10px]">{playing ? 'AI Voice Live' : '@theOrbitAI'}</span>
            </div>

            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={resetTilt}
              style={{ transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
              className="relative z-10 w-full max-w-[310px] overflow-hidden rounded-3xl border-2 border-white/35 bg-white/15 p-2 shadow-[0_20px_60px_rgba(236,72,153,0.4)] backdrop-blur-md transition-transform duration-200 ease-out"
            >
              <img
                src="/aleesha.png"
                alt="Aleesha Mughal — theOrbitAI"
                className="aspect-[4/4.5] w-full rounded-2xl object-cover object-top"
              />
            </div>

            <button
              onClick={toggleAudio}
              aria-label={playing ? 'Pause voice intro' : 'Play voice intro'}
              className={`group absolute -right-1 -bottom-1 z-20 flex size-20 flex-col items-center justify-center gap-1 rounded-full border-2 border-white/50 bg-[#181028]/95 text-white shadow-2xl backdrop-blur-md transition-transform hover:scale-105 ${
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
      </div>
    </section>
  )
}
