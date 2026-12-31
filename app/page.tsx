import { AskAI } from '@/components/ask-ai'
import { AuroraBackground } from '@/components/aurora-background'
import { Certificates } from '@/components/certificates'
import { Contact } from '@/components/contact'
import { CustomCursor } from '@/components/custom-cursor'
import { FloatingAssistant } from '@/components/floating-assistant'
import { Hero } from '@/components/hero'
import { Preloader } from '@/components/preloader'
import { Projects } from '@/components/projects'
import { SiteHeader } from '@/components/site-header'
import { Skills } from '@/components/skills'

export default function Page() {
  return (
    <>
      <CustomCursor />
      <Preloader />
      <AuroraBackground />
      <SiteHeader />
      <main>
        <Hero />

        {/* Deep Obsidian Dark Band for Featured Projects (with readable dark cards) */}
        <div className="bg-[#0e0a1a] text-white border-y border-purple-900/50 [&_article]:bg-[#18122b] [&_article]:border-purple-800/40 [&_article_h3]:text-white [&_article_p]:text-purple-200/80">
          <Projects />
        </div>

        {/* Soft Pastel Lavender Band for Tech Stack */}
        <div className="bg-[#fbf8ff]">
          <Skills />
        </div>

        {/* Deep Midnight Violet Band for Interactive AI Terminal */}
        <div className="bg-[#140e29] text-white border-y border-purple-900/50">
          <AskAI />
        </div>

        {/* Clean Soft Rose-Lavender Band for 27 Certificates */}
        <div className="bg-gradient-to-b from-[#fbf8ff] via-[#fdf2f8]/60 to-[#fbf8ff]">
          <Certificates />
        </div>
      </main>

      <Contact />

      {/* Giant Editorial Brand Watermark Footer */}
      <div className="overflow-hidden bg-[#0e0a1a] pt-8 pb-6 text-center select-none">
        <p className="font-bold tracking-tighter text-[15vw] leading-none bg-gradient-to-r from-purple-500/25 via-pink-500/25 to-purple-500/25 bg-clip-text text-transparent">
          theOrbitAI
        </p>
      </div>

      <FloatingAssistant />
    </>
  )
}
