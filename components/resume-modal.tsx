'use client'

import { Award, Download, FileText, Globe, GraduationCap, Mail, ShieldCheck, Sparkles, X } from 'lucide-react'
import { links } from '@/lib/data'

interface ResumeModalProps {
  open: boolean
  onClose: () => void
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  if (!open) return null

  return (
    <div
      id="printable-resume-root"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-md print:static print:block print:bg-white print:p-0"
    >
      <div
        id="printable-resume"
        onClick={(e) => e.stopPropagation()}
        className="relative my-8 w-full max-w-3xl overflow-hidden rounded-3xl border border-purple-200 bg-white text-slate-900 shadow-2xl print:my-0 print:max-w-none print:rounded-none print:border-none print:shadow-none"
      >
        {/* Top Action Bar (Hidden when printing/saving PDF) */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-6 py-3.5 print:hidden">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-purple-700">
            <FileText className="size-4" /> Executive Curriculum Vitae · theOrbitAI
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-600 to-pink-600 px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:opacity-95"
            >
              <Download className="size-3.5" /> Save / Print as PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV"
              className="rounded-full p-1.5 text-slate-500 hover:bg-slate-200/70 hover:text-slate-900"
            >
              <X className="size-5" />
            </button>
          </div>
        </div>

        {/* Printable 1-Page Executive Résumé */}
        <div className="max-h-[80vh] overflow-y-auto p-8 sm:p-10 print:max-h-none print:overflow-visible print:p-6">
          {/* Header */}
          <div className="flex flex-col justify-between gap-4 border-b-2 border-purple-600/20 pb-6 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Aleesha Mughal</h2>
              <p className="mt-1 text-sm font-semibold text-purple-700">
                AI &amp; ML Engineer · LLM &amp; RAG Architect · Vibe Coder &amp; UI Designer
              </p>
              <p className="mt-1 text-xs text-slate-500">
                3rd Year BS Artificial Intelligence · University of Sindh, Jamshoro · Sindh, Pakistan
              </p>
            </div>

            <div className="flex flex-col gap-1 text-xs text-slate-600 sm:text-right">
              <span className="inline-flex items-center gap-1.5 sm:justify-end">
                <Mail className="size-3.5 text-purple-600" /> cadetaleesha@gmail.com
              </span>
              <span className="inline-flex items-center gap-1.5 sm:justify-end">
                <Globe className="size-3.5 text-purple-600" /> aleesha-portfolio-ruddy.vercel.app
              </span>
              <span className="font-mono text-[11px] text-slate-500">
                GitHub: @2K24AI8 · LinkedIn: aleesha-mughal
              </span>
            </div>
          </div>

          {/* Summary */}
          <div className="mt-5">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-purple-700">
              Professional Summary
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
              Disciplined AI &amp; Machine Learning builder and Best Cadet Awardee maintaining a 3.93 / 3.92 CGPA in BS
              Artificial Intelligence. Experienced in shipping end-to-end LLM applications, legal RAG risk analyzers,
              NLP pipelines, and clean user interfaces. Open to remote AI/ML roles, research internships, and freelance
              engineering.
            </p>
          </div>

          {/* Core Projects */}
          <div className="mt-6">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-purple-700">
              Featured AI &amp; Software Builds
            </h3>
            <div className="mt-2.5 grid gap-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-bold text-slate-900">AI Contract Risk Analyzer (Flagship RAG System)</p>
                  <span className="font-mono text-[11px] text-purple-700">Python · Gemini AI · FAISS · FastAPI</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Built an AI-powered legal contract risk analyzer using retrieval-augmented generation (RAG), FAISS
                  vector search, and Gemini AI to detect hidden legal clauses, score risks, and export structured PDF
                  audit reports.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                  <p className="text-sm font-bold text-slate-900">AI Career Predictor</p>
                  <p className="mt-0.5 font-mono text-[10px] text-purple-700">Sentence Transformers · NLP · FastAPI</p>
                  <p className="mt-1 text-xs text-slate-600">
                    Semantic recommendation engine matching student skills and interests with career paths, skill gaps,
                    and salary insights.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                  <p className="text-sm font-bold text-slate-900">Hybrid Library Management System</p>
                  <p className="mt-0.5 font-mono text-[10px] text-purple-700">Python · pywebview · HTML/CSS</p>
                  <p className="mt-1 text-xs text-slate-600">
                    Desktop application embedding a modern responsive web interface inside a native Python engine.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Education & Honors Grid */}
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-purple-700">
                <GraduationCap className="size-4" /> Education
              </h3>
              <ul className="mt-2.5 space-y-2.5 text-xs">
                <li>
                  <p className="font-bold text-slate-900">BS in Artificial Intelligence (2024 – 2027)</p>
                  <p className="text-slate-600">University of Sindh, Jamshoro · CGPA: 3.93 (Yr 1) | 3.92 (Yr 2)</p>
                </li>
                <li>
                  <p className="font-bold text-slate-900">Intermediate — Medical Science (Grade: A1)</p>
                  <p className="text-slate-600">Bakhtawar Cadet College for Girls</p>
                </li>
                <li>
                  <p className="font-bold text-slate-900">Matriculation — Science (Grade: A1)</p>
                  <p className="text-slate-600">Bakhtawar Cadet College for Girls</p>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-purple-700">
                <Award className="size-4" /> Honors &amp; Credentials
              </h3>
              <ul className="mt-2.5 space-y-1.5 text-xs text-slate-700">
                <li className="flex items-start gap-1.5">
                  <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-purple-600" />
                  <span>
                    <strong>PM Youth Laptop Scheme 2025:</strong> National Merit Awardee
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-purple-600" />
                  <span>
                    <strong>Best Cadet Award &amp; Sports Champion:</strong> Bakhtawar Cadet College
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <Sparkles className="mt-0.5 size-3.5 shrink-0 text-purple-600" />
                  <span>
                    <strong>27+ Verified Certifications:</strong> Google, IBM, DeepLearning.AI, UVA &amp; HEC Pakistan
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Technical Skills */}
          <div className="mt-6 border-t border-slate-200 pt-4">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-purple-700">Technical Skills</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
              <strong>AI &amp; GenAI:</strong> Python, PyTorch, TensorFlow, Hugging Face Transformers, LangChain, Gemini
              API, RAG, FAISS Vector Search, NLP, Prompt Engineering · <strong>Web &amp; Tools:</strong> FastAPI,
              Next.js, React, Streamlit, Git/GitHub, Docker, Figma, UI/UX Design
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
