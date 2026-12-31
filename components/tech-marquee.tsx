'use client'

import { Sparkles } from 'lucide-react'

const ITEMS = [
  'Python',
  'PyTorch',
  'Gemini AI',
  'LangChain',
  'FAISS Vector Search',
  'FastAPI',
  'Hugging Face Transformers',
  'RAG Pipelines',
  'Next.js',
  'TensorFlow & Keras',
  'Vibe Coding',
  'UI/UX & Graphic Design',
]

export function TechMarquee() {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-purple-200/70 bg-gradient-to-r from-[#f5f0ff] via-[#fdf2f8] to-[#f5f0ff] py-3.5 select-none"
    >
      <div className="marquee-track flex w-max items-center gap-8">
        {[...ITEMS, ...ITEMS].map((item, idx) => (
          <div key={idx} className="flex items-center gap-3 font-mono text-xs font-medium tracking-wide text-foreground/80">
            <Sparkles className="size-3.5 text-cyan" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
