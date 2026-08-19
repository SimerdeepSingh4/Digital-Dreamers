import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import ServicesSection from './components/ServicesSection'
import PastClientsSection from './components/PastClientsSection'
import PortfolioSection from './components/PortfolioSection'
import AchievementsSection from './components/AchievementsSection'
import TestimonialsSection from './components/TestimonialsSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import MobileDrawer from './components/MobileDrawer'

export const App = () => {
  const [activeSection, setActiveSection] = useState('hero')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)

  // Track active section on scroll
  useEffect(() => {
    const sections = ['hero', 'about', 'services', 'clients', 'work', 'achievements', 'testimonials', 'contact']

    const handleScroll = () => {
      const scrollPos = window.scrollY + 200

      if (window.scrollY > 500) {
        setShowScrollTop(true)
      } else {
        setShowScrollTop(false)
      }

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i])
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="bg-[#071911] text-white min-h-screen flex flex-col font-sans selection:bg-[#d4f15d] selection:text-[#071911]">

      {/* Top Fixed Navbar */}
      <Navbar
        activeSection={activeSection}
        onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        isMenuOpen={isMobileMenuOpen}
      />

      {/* Mobile Slide-out Menu Drawer */}
      <MobileDrawer
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        activeSection={activeSection}
      />

      {/* Main Sections (Replicating all 8 Design Templates) */}
      <main className="flex-1 flex flex-col gap-6">
        {/* 1. Hero Template */}
        <HeroSection />

        {/* 2. About Us Template */}
        <AboutSection />

        {/* 3. Our Services Template */}
        <ServicesSection />

        {/* 4. Past Clients Template */}
        <PastClientsSection />

        {/* 5. Selected Projects / Portfolio Template */}
        <PortfolioSection />

        {/* 6. Achievements Template (Crossed 1 Million+ Views) */}
        <AchievementsSection />

        {/* 7. Client Perspective / Testimonial Template */}
        <TestimonialsSection />

        {/* 8. Connect With Us / Contact Template */}
        <ContactSection />

        {/* 9. Global Footer with Framed Torn Strip & Agency Info */}
        <Footer />
      </main>

      {/* Floating Back to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-[#d4f15d] text-[#071911] shadow-2xl flex items-center justify-center hover:bg-white hover:scale-110 active:scale-95 transition-all duration-200 cursor-pointer"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5">
            <polyline points="18 15 12 9 6 15" />
          </svg>
        </button>
      )}

    </div>
  )
}

export default App