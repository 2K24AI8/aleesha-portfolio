'use client'

import { useEffect, useRef, useState } from 'react'
import { Mic, Play, Sparkles, Square, Volume2, X } from 'lucide-react'

export function VoiceIntro() {
  const [modalOpen, setModalOpen] = useState(false)
  const [speaking, setSpeaking] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    const audio = new Audio('/intro.mp3')
    audio.onended = () => {
      setSpeaking(false)
      // Auto-close center modal smoothly once voice finishes
      setTimeout(() => setModalOpen(false), 600)
    }
    audio.onerror = () => setSpeaking(false)
    audioRef.current = audio

    return () => {
      audio.pause()
      audio.currentTime = 0
    }
  }, [])

  const openAndPlay = () => {
    setModalOpen(true)
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = 0
    audio
      .play()
      .then(() => setSpeaking(true))
      .catch(() => setSpeaking(false))
  }

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return
    if (speaking) {
      audio.pause()
      setSpeaking(false)
    } else {
      audio
        .play()
        .then(() => setSpeaking(true))
        .catch(() => setSpeaking(false))
    }
  }

  const closeModal = () => {
    const audio = audioRef.current
    if (audio) {
      audio.pause()
      audio.currentTime = 0
    }
    setSpeaking(false)
    setModalOpen(false)
  }

  return (
    <>
      {/* Sleek Floating Pill Button in Corner */}
      <button
        onClick={openAndPlay}
        className="glass glow-card fixed bottom-5 left-5 z-40 inline-flex items-center gap-2.5 rounded-full px-4 py-2.5 text-xs font-semibold text-foreground shadow-lg transition-transform hover:-translate-y-0.5"
      >
        <span className="flex size-6 items-center justify-center rounded-full bg-gradient-to-tr from-primary to-cyan text-primary-foreground">
          <Volume2 className="size-3.5" />
        </span>
        <span>Voice Intro</span>
      </button>

      {/* Center Pop-up Window when clicked */}
      {modalOpen && (
        <div
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-md transition-opacity"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass glow-card relative w-full max-w-md rounded-3xl p-7 text-center shadow-2xl"
          >
            <button
              onClick={closeModal}
              aria-label="Close voice intro"
              className="absolute top-4 right-4 rounded-full p-2 text-muted-foreground transition hover:bg-secondary hover:text-foreground"
            >
              <X className="size-4" />
            </button>

            <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-primary to-cyan p-0.5 shadow-lg">
              <img
                src="/aleesha.png"
                alt="Aleesha Mughal"
                className="size-full rounded-[14px] object-cover object-top bg-white"
              />
            </div>

            <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 font-mono text-[11px] font-medium text-primary">
              <Sparkles className="size-3" />
              <span>{speaking ? 'AI Guide Speaking...' : 'Paused'}</span>
            </div>

            <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground">
              Welcome to <span className="text-gradient">theOrbitAI</span>
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              &ldquo;Hey! So glad you stopped by. Here&apos;s a quick audio tour of Aleesha Mughal&apos;s AI projects,
              3.93 CGPA journey, and 27 verified credentials.&rdquo;
            </p>

            {/* Animated Center Soundwave Visualizer */}
            <div className="my-6 flex h-10 items-center justify-center gap-1.5" aria-hidden="true">
              {[0.35, 0.7, 1, 0.55, 0.9, 0.45, 0.85, 0.6, 0.95, 0.4, 0.75, 0.5].map((h, idx) => (
                <span
                  key={idx}
                  style={{
                    height: speaking ? `${Math.round(h * 36)}px` : '6px',
                    transitionDelay: `${idx * 45}ms`,
                  }}
                  className={`w-1.5 rounded-full bg-gradient-to-t from-primary to-cyan transition-all duration-300 ${
                    speaking ? 'animate-pulse' : 'opacity-35'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center justify-center gap-3">
              <button
                onClick={togglePlay}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-cyan px-6 py-2.5 text-xs font-semibold text-primary-foreground shadow-md transition-transform hover:-translate-y-0.5"
              >
                {speaking ? (
                  <>
                    <Square className="size-3.5 fill-current" /> Pause Voice
                  </>
                ) : (
                  <>
                    <Play className="size-3.5 fill-current" /> Resume Voice
                  </>
                )}
              </button>
              <button
                onClick={closeModal}
                className="rounded-full border border-border bg-secondary/70 px-5 py-2.5 text-xs font-medium text-foreground transition hover:bg-secondary"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
