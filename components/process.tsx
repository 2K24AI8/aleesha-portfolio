import { Cpu, Database, Rocket } from 'lucide-react'
import { Reveal, SectionHeading } from './reveal'

const steps = [
  {
    num: '01',
    icon: Database,
    title: 'Research & Data Curation',
    text: 'Defining the real-world problem, cleaning domain datasets, and structuring vector embeddings for high-precision retrieval.',
  },
  {
    num: '02',
    icon: Cpu,
    title: 'Model & RAG Architecture',
    text: 'Fine-tuning and orchestrating LLMs (Gemini, Flan-T5, LLaMA) with FAISS, LangChain, and neural networks for reliable accuracy.',
  },
  {
    num: '03',
    icon: Rocket,
    title: 'Full-Stack Ship & Design',
    text: 'Wrapping models inside fast APIs (FastAPI) and intuitive, aesthetically crafted interfaces (Next.js, Streamlit) ready for real users.',
  },
]

export function Process() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        eyebrow="Engineering workflow"
        title={
          <>
            From raw idea to <span className="text-gradient">shipped AI product.</span>
          </>
        }
        description="A disciplined three-stage pipeline that turns notebooks and research papers into working applications."
      />

      <div className="relative mt-14 grid gap-6 md:grid-cols-3">
        {/* Horizontal Connecting Gradient Line (Desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-12 right-12 left-12 hidden h-px bg-gradient-to-r from-primary/40 via-cyan/50 to-primary/40 md:block"
        />

        {steps.map((step, i) => {
          const Icon = step.icon
          return (
            <Reveal key={step.num} delay={i * 120} className="h-full">
              <div className="glass glow-card relative flex h-full flex-col gap-5 rounded-2xl p-7">
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-primary to-cyan text-primary-foreground shadow-md">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-2xl font-bold text-primary/25">{step.num}</span>
                </div>
                <h3 className="text-lg font-semibold tracking-tight text-foreground">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
