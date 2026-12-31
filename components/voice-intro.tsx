'use client'

import { useEffect, useState } from 'react'
import { Mic, Minimize2, Play, Square, Volume2 } from 'lucide-react'

const INTRO_TEXT =
  "Assalam-o-Alaikum and welcome to the Orbit AI! I'm Aleesha Mughal, a third-year Artificial Intelligence student at the University of Sindh with a 3.93 CGPA. I build LLM applications, NLP legal risk analyzers, and deep learning models — shipping real products, not just notebooks. Feel free to explore my projects, 27 verified certifications, or ask my AI assistant anything!"

export function VoiceIntro() {
  const [open, setOpen] = useState(true)
  const [speaking, setSpeaking] = useState(false)
  const [supported, setSupported] = useState(true)

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSupported(false)
    }
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel()
      }
    }
  }, [])

  const toggleVoice = () => {
    if (!supported) return

    if (speaking) {
      window.speechSynthesis.cancel()
      setSpeaking(false)
      return
    }

    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(INTRO_TEXT)

    // Pick a natural female English voice if available
    const voices = window.speechSynthesis.getVoices()
    const preferred =
      voices.find((v) => /female|samantha|zira|google uk english female|aria|jenny/i.test(v.name)) ||
      voices.find((v) => v.lang.startsWith('en'))
    if (preferred) utterance.voice = preferred

    utterance.rate = 0.98
    utterance.pitch = 1.08

    utterance.onstart = () => setSpeaking(true)
    utterance.onend = () => setSpeaking(false)
    utterance.onerror = () => setSpeaking(false)

    window.speechSynthesis.speak(utterance)
  }

  if (!supported) return null

  return (
    <div className="fixed bottom-5 left-5 z-50 max-w-xs sm:max-w-sm">
      {open ? (
        <div className="glass glow-card rounded-2xl p-4 shadow-xl transition-all">
          <div className="flex items-center justify-between gap-2 border-b border-border/70 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="flex size-7 items-center justify-center rounded-full bg-gradient-to-tr from-primary to-cyan text-primary-foreground">
                <Mic className="size-3.5" />
              </span>
              <div>
                <p className="text-xs font-semibold tracking-tight text-foreground">theOrbitAI Voice Intro</p>
                <p className="font-mono text-[10px] text-muted-foreground">
                  {speaking ? 'Speaking live...' : 'Click play to hear intro'}
                </p>
              </div>
            </div>

            <button
              onClick={() => setOpen(false)}
              aria-label="Minimize voice intro"
              className="rounded-lg p-1.5 text-muted-foreground transition hover:bg-secondary hover:text-foreground"
            >
              <Minimize2 className="size-3.5" />
            </button>
          </div>

          <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
            &ldquo;Hi! I&apos;m <span className="font-medium text-foreground">Aleesha Mughal</span>, BS AI student at
            University of Sindh. Hear a quick audio overview of my work.&rdquo;
          </p>

          {/* Animated Soundwave Bars */}
          <div className="mt-3 flex items-center justify-between gap-3">
            <button
              onClick={toggleVoice}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-cyan px-4 py-2 text-xs font-semibold text-primary-foreground shadow-md transition-transform hover:-translate-y-0.5"
            >
              {speaking ? (
                <>
                  <Square className="size-3 fill-current" /> Stop Intro
                </>
              ) : (
                <>
                  <Play className="size-3 fill-current" /> Play Voice Intro
                </>
              )}
            </button>

            <div className="flex h-5 items-end gap-1 pr-1" aria-hidden="true">
              {[0.4, 0.9, 0.6, 1, 0.5, 0.8, 0.45].map((h, idx) => (
                <span
                  key={idx}
                  style={{
                    height: speaking ? `${Math.round(h * 18)}px` : '4px',
                    transitionDelay: `${idx * 60}ms`,
                  }}
                  className={`w-1 rounded-full bg-gradient-to-t from-primary to-cyan transition-all duration-300 ${
                    speaking ? 'animate-pulse' : 'opacity-40'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setOpen(true)}
          className="glass glow-card inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold text-foreground shadow-lg transition-transform hover:-translate-y-0.5"
        >
          <Volume2 className="size-4 text-primary" />
          <span>Voice Intro</span>
        </button>
      )}
    </div>
  )
}
