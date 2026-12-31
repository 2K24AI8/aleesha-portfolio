'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Award, BadgeCheck, GraduationCap, Pause, Play } from 'lucide-react'
import { links, stats } from '@/lib/data'
import { Reveal } from './reveal'

const statIcons = [GraduationCap, BadgeCheck, Award]

export function Hero() {
  const [playing, setPlaying] = useState(false)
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

  return (
    <section id="top" className="relative overflow-hidden">
      {/* Bold Violet-to-Rose Studio Hero */}
      <div className="relative bg-gradient-to-br from-[#230c4e] via-[#5b21b6] to-[#be185d] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_45%,rgba(244,114,182,0.35),transparent_58%)]"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 pt-16 pb-24 md:pt-24 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Left Typography */}
          <div className="flex flex-col gap-6">
            <Reveal>
              <p className="inline-flex w-fit items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                <span className="relative flex size-2" aria-hidden="true">
                  <span className="live-ping absolute inset-0 rounded-full bg-emerald-400" />
                  <span className="relative size-2 rounded-full bg-emerald-400" />
                </span>
                Open to Remote Jobs, AI Internships, Research &amp; Freelance
              </p>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="text-5xl font-bold leading-[0.98] tracking-tight text-white sm:text-6xl md:text-7xl">
                Hi, I&apos;m Aleesha,
                <span className="mt-1 block bg-gradient-to-r from-pink-200 via-purple-100 to-white bg-clip-text text-transparent">
                  AI &amp; ML Engineer
                </span>
              </h1>
            </Reveal>

            <Reveal delay={150}>
              <p className="max-w-xl text-base leading-relaxed text-purple-100/90 md:text-lg">
                3rd Year BS AI Student at University of Sindh ·{' '}
                <span className="font-semibold text-white">Vibe Coder &amp; Graphic Designer</span>. Dream in code,
                build in reality — shipping LLM apps, NLP legal risk analyzers, and deep learning products.
              </p>
            </Reveal>

            <Reveal delay={220} className="flex flex-wrap items-center gap-3 pt-1">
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

          {/* Right Portrait + Clean Neural Orbital Rings */}
          <Reveal delay={180} className="relative mx-auto flex w-full max-w-[360px] items-center justify-center py-4">
            {/* Outer Rotating Neural Ring */}
            <div
              aria-hidden="true"
              style={{ ['--spin-duration' as string]: '20s' }}
              className="spin-slow pointer-events-none absolute -inset-5 rounded-full border border-dashed border-pink-300/50"
            >
              <span className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-pink-300 shadow-[0_0_12px_#f9a8d4]" />
              <span className="absolute -bottom-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-purple-200 shadow-[0_0_12px_#e9d5ff]" />
            </div>

            {/* Inner Counter-Rotating Ring */}
            <div
              aria-hidden="true"
              style={{ ['--spin-duration' as string]: '14s' }}
              className="spin-slow spin-reverse pointer-events-none absolute -inset-2 rounded-full border border-white/25"
            >
              <span className="absolute top-1/2 -left-1.5 size-2.5 -translate-y-1/2 rounded-full bg-emerald-300 shadow-[0_0_10px_#6ee7b7]" />
              <span className="absolute top-1/2 -right-1.5 size-2.5 -translate-y-1/2 rounded-full bg-sky-300 shadow-[0_0_10px_#7dd3fc]" />
            </div>

            {/* Clean Portrait Card */}
            <div className="relative z-10 w-full max-w-[310px] overflow-hidden rounded-3xl border-2 border-white/35 bg-white/15 p-2 shadow-2xl backdrop-blur-md">
              <img
                src="/aleesha.png"
                alt="Aleesha Mughal — theOrbitAI"
                className="aspect-[4/4.5] w-full rounded-2xl object-cover object-top"
              />
            </div>

            {/* Circular Play/Pause Audio Button */}
            <button
              onClick={toggleAudio}
              aria-label={playing ? 'Pause voice intro' : 'Play voice intro'}
              className={`group absolute -right-1 -bottom-1 z-20 flex size-20 flex-col items-center justify-center gap-1 rounded-full border-2 border-white/50 bg-[#181028]/95 text-white shadow-2xl backdrop-blur-md transition-transform hover:scale-105 ${
                playing ? 'ring-4 ring-pink-400/40' : ''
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

      {/* Metrics Strip */}
      <div className="mx-auto max-w-6xl px-6 py-16">
        <ul className="grid gap-4 md:grid-cols-3">
          {stats.map((s, i) => {
            const Icon = statIcons[i]
            return (
              <li key={s.label}>
                <Reveal delay={i * 100} className="h-full">
                  <div className="glass glow-card flex h-full flex-col gap-4 rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{s.label}</span>
                      <Icon className="size-5 text-cyan" aria-hidden="true" />
                    </div>
                    <p className="text-2xl font-semibold tracking-tight text-balance text-foreground">{s.value}</p>
                    <p className="text-sm leading-relaxed text-muted-foreground">{s.detail}</p>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
