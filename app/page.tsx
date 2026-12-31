import { AskAI } from '@/components/ask-ai'
import { AuroraBackground } from '@/components/aurora-background'
import { Certificates } from '@/components/certificates'
import { Contact } from '@/components/contact'
import { FloatingAssistant } from '@/components/floating-assistant'
import { Hero } from '@/components/hero'
import { Preloader } from '@/components/preloader'
import { Projects } from '@/components/projects'
import { SiteHeader } from '@/components/site-header'
import { Skills } from '@/components/skills'
import { VoiceIntro } from '@/components/voice-intro'

export default function Page() {
  return (
    <>
      <Preloader />
      <AuroraBackground />
      <SiteHeader />
      <main>
        <Hero />
        {/* Soft Rose-Lavender Contrasting Section for Projects */}
        <div className="border-y border-purple-200/80 bg-gradient-to-b from-[#f3e8ff]/75 via-[#fce7f3]/55 to-[#f3e8ff]/75">
          <Projects />
        </div>
        <Skills />
        {/* Soft Violet-Indigo Contrasting Section for Ask AI */}
        <div className="border-y border-purple-200/80 bg-gradient-to-b from-[#ede9fe]/75 via-[#f5f3ff]/65 to-[#ede9fe]/75">
          <AskAI />
        </div>
        <Certificates />
      </main>
      <Contact />
      <VoiceIntro />
      <FloatingAssistant />
    </>
  )
}
