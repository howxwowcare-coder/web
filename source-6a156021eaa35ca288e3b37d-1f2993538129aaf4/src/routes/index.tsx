import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState, useRef } from 'react'
import { Navbar } from '@/components/Navbar'
import { HeroSection } from '@/components/HeroSection'
import { ServicesSection } from '@/components/ServicesSection'
import { GrowthSection } from '@/components/GrowthSection'
import { WhyUsSection } from '@/components/WhyUsSection'
import { PortfolioSection } from '@/components/PortfolioSection'
import { TestimonialsSection } from '@/components/TestimonialsSection'
import { ContactSection } from '@/components/ContactSection'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { Footer } from '@/components/Footer'

export const Route = createFileRoute('/')({
  component: HomePage,
})

// Loading screen
function LoadingScreen({ done }: { done: boolean }) {
  return (
    <div
      className={`fixed inset-0 z-[9999] bg-[#050508] flex flex-col items-center justify-center gap-6 transition-all duration-700 ${
        done ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00d4ff] to-[#7b2fff] flex items-center justify-center text-white font-black text-sm shadow-[0_0_30px_rgba(0,212,255,0.4)]">
          JDW
        </div>
        <span className="text-white font-black text-xl tracking-wider">JUSTDOWOW</span>
      </div>

      {/* Loading bar */}
      <div className="w-48 h-0.5 rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#00d4ff] to-[#7b2fff] transition-all duration-700"
          style={{ width: done ? '100%' : '60%' }}
        />
      </div>

      <p className="text-white/30 text-xs tracking-widest uppercase">Loading Experience</p>
    </div>
  )
}

// Cursor glow effect
function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (glowRef.current) {
        glowRef.current.style.left = e.clientX + 'px'
        glowRef.current.style.top = e.clientY + 'px'
      }
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])

  return (
    <div
      ref={glowRef}
      className="cursor-glow hidden md:block"
      style={{ position: 'fixed', pointerEvents: 'none', zIndex: 9997 }}
    />
  )
}

function HomePage() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 1200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <LoadingScreen done={loaded} />
      <CursorGlow />
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <GrowthSection />
        <WhyUsSection />
        <PortfolioSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
