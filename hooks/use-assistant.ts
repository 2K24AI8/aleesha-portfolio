'use client'

import { useEffect, useRef, useState } from 'react'
import { answerQuestion } from '@/lib/data'

export type AssistantLine = { role: 'user' | 'ai'; text: string }

const GREETING: AssistantLine = {
  role: 'ai',
  text: "Hi — I'm Aleesha's AI. Ask about her CGPA, projects, skills, certifications, or availability.",
}

export function useAssistant() {
  const [lines, setLines] = useState<AssistantLine[]>([GREETING])
  const [typing, setTyping] = useState<string | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [lines, typing])

  useEffect(() => {
    if (typing === null) return
    const full = answerQuestion(lines[lines.length - 1].text)
    if (typing.length >= full.length) {
      setLines((prev) => [...prev, { role: 'ai', text: full }])
      setTyping(null)
      return
    }
    const t = setTimeout(() => setTyping(full.slice(0, typing.length + 3)), 12)
    return () => clearTimeout(t)
  }, [typing, lines])

  function ask(question: string) {
    const q = question.trim().slice(0, 300)
    if (!q || typing !== null) return false
    setLines((prev) => [...prev, { role: 'user', text: q }])
    setTyping('')
    return true
  }

  return { lines, typing, busy: typing !== null, ask, scrollRef }
}
