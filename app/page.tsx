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
        {/* Rich Dark Editorial Band for Featured Projects */}
        <div className="dark bg-[#140e24] text-[#f3effb] border-y border-purple-900/40">
          <Projects />
        </div>
        {/* Clean Pastel Lavender Band for Tech Stack */}
        <Skills />
        {/* Rich Dark Band for Interactive AI Terminal */}
        <div className="dark bg-[#140e24] text-[#f3effb] border-y border-purple-900/40">
          <AskAI />
        </div>
        {/* Clean Pastel Band for 27 Certificates */}
        <Certificates />
      </main>
      <Contact />
      <VoiceIntro />
      <FloatingAssistant />
    </>
  )
}
