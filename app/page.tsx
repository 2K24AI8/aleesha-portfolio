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
        <div className="border-y border-border/60 bg-secondary/45 backdrop-blur-sm">
          <Projects />
        </div>
        <Skills />
        <div className="border-y border-border/60 bg-accent/35 backdrop-blur-sm">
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
