import { DimensionShowcase } from '@/components/dimension-showcase'
import { OrbitShowcase } from '@/components/orbit-showcase'
import { HonorsGallery } from './honors-gallery'
import { AboutJourney } from '@/components/about-journey'
import { AskAI } from '@/components/ask-ai'
import { AuroraBackground } from '@/components/aurora-background'
import { Certificates } from '@/components/certificates'
import { Contact } from '@/components/contact'
import { CustomCursor } from '@/components/custom-cursor'
import { FloatingAssistant } from '@/components/floating-assistant'
import { Hero } from '@/components/hero'
import { Highlights } from '@/components/highlights'
import { Preloader } from '@/components/preloader'
import { Process } from '@/components/process'
import { Projects } from '@/components/projects'
import { ScrollProgress } from '@/components/scroll-progress'
import { SiteHeader } from '@/components/site-header'
import { Skills } from '@/components/skills'
import { TechMarquee } from '@/components/tech-marquee'

export default function Page() {
  return (
    <>
      <ScrollProgress />
      <CustomCursor />
      <Preloader />
      <AuroraBackground />
      <SiteHeader />
      <main>
        <Hero />
        <Highlights />
        <TechMarquee />
        <OrbitShowcase />

        {/* Cadet-to-AI About & Education Timeline */}
        <div className="bg-gradient-to-b from-[#fbf8ff] via-[#f5f0ff]/60 to-[#fbf8ff]">
          <AboutJourney />
          <HonorsGallery />
        </div>

        <div className="bg-[#0e0a1a] text-white border-y border-purple-900/50 [&_article]:bg-[#18122b] [&_article]:border-purple-800/40 [&_article_h3]:text-white [&_article_p]:text-purple-200/80 [&_div[role=tablist]]:w-fit [&_div[role=tablist]]:flex-nowrap [&_div[role=tablist]]:bg-white/10 [&_div[role=tablist]]:border-purple-400/25 [&_button[role=tab]]:whitespace-nowrap [&_button[role=tab]]:text-purple-200 [&_button[role=tab][aria-selected=true]]:text-white">
          <Projects />
        </div>

        <div className="bg-[#fbf8ff]">
          <Skills />
          <DimensionShowcase />
        </div>

        <div className="border-t border-purple-200/70 bg-gradient-to-b from-[#f5f0ff]/70 to-[#fbf8ff]">
          <Process />
        </div>

        <div className="bg-[#140e29] text-white border-y border-purple-900/50">
          <AskAI />
        </div>

        <div className="bg-gradient-to-b from-[#fbf8ff] via-[#fdf2f8]/60 to-[#fbf8ff]">
          <Certificates />
        </div>
      </main>

      <Contact />

      <div className="overflow-hidden bg-[#0e0a1a] pt-8 pb-6 text-center select-none">
        <p className="font-bold tracking-tighter text-[15vw] leading-none bg-gradient-to-r from-purple-500/25 via-pink-500/25 to-purple-500/25 bg-clip-text text-transparent">
          theOrbitAI
        </p>
      </div>

      <FloatingAssistant />
    </>
  )
}
