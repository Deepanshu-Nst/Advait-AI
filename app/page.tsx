import Header from '@/components/header'
import HeroSection from '@/components/sections/hero'
import PhilosophySection from '@/components/sections/philosophy'
import TransformationSection from '@/components/sections/transformation'
import CapabilitiesSection from '@/components/sections/capabilities'
import IndustriesSection from '@/components/sections/industries'
import ApproachSection from '@/components/sections/approach'
import ContactSection from '@/components/sections/contact'
import FooterSection from '@/components/sections/footer'
import ParticleBackground from '@/components/particle-background'
import CursorGlow from '@/components/cursor-glow'

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-black relative">
      <ParticleBackground />
      <CursorGlow />
      <div className="fixed left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-[#00D1FF]/15 to-transparent -translate-x-1/2 pointer-events-none z-0" />
      
      <Header />
      <HeroSection />
      <PhilosophySection />
      <TransformationSection />
      <CapabilitiesSection />
      <IndustriesSection />
      <ApproachSection />
      
      <div className="relative z-10 bg-black/60 backdrop-blur-2xl">
        <ContactSection />
        <FooterSection />
      </div>
    </main>
  )
}
