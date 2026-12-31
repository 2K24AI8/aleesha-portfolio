import { AskAI } from '@/components/ask-ai'
import { AuroraBackground } from '@/components/aurora-background'
import { Certificates } from '@/components/certificates'
import { Contact } from '@/components/contact'
import { FloatingAssistant } from '@/components/floating-assistant'
import { Hero } from '@/components/hero'
import { Projects } from '@/components/projects'
import { SiteHeader } from '@/components/site-header'
import { Skills } from '@/components/skills'
import { VoiceIntro } from '@/components/voice-intro'

export default function Page() {
  return (
    <>
      <AuroraBackground />
      <SiteHeader />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <AskAI />
        <Certificates />
      </main>
      <Contact />
      <VoiceIntro />
      <FloatingAssistant />
    </>
  )
}
