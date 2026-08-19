import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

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

gsap.registerPlugin(ScrollTrigger)

export const App = () => {
  const [activeSection, setActiveSection] = useState('hero')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const lenisRef = useRef(null)

  // Scroll Progress Bar with Spring Physics
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  // Initialize Lenis & Synchronize with GSAP
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5
    })

    lenisRef.current = lenis

    // Sync Lenis scroll with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update)

    const updateTicker = (time) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(updateTicker)
    gsap.ticker.lagSmoothing(0)

    // Handle Scroll for Active Section & Back-to-Top Button
    const sections = ['hero', 'about', 'services', 'clients', 'work', 'achievements', 'testimonials', 'contact']

    const handleScroll = () => {
      const scrollPos = window.scrollY + 250

      if (window.scrollY > 450) {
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

    return () => {
      window.removeEventListener('scroll', handleScroll)
      gsap.ticker.remove(updateTicker)
      lenis.destroy()
    }
  }, [])

  const scrollToTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.5 })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <div className="bg-[#071911] text-white min-h-screen flex flex-col font-sans selection:bg-[#d4f15d] selection:text-[#071911] relative">

      {/* Top Neon Lime Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-[#d4f15d] origin-left z-50 shadow-[0_0_12px_#d4f15d]"
        style={{ scaleX }}
      />

      {/* Top Fixed Navbar */}
      <Navbar
        activeSection={activeSection}
        onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        isMenuOpen={isMobileMenuOpen}
        lenis={lenisRef.current}
      />

      {/* Mobile Slide-out Menu Drawer */}
      <MobileDrawer
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        activeSection={activeSection}
        lenis={lenisRef.current}
      />

      {/* Main Sections */}
      <main className="flex-1 flex flex-col gap-6">
        {/* 1. Hero Section */}
        <HeroSection lenis={lenisRef.current} />

        {/* 2. About Us Section */}
        <AboutSection />

        {/* 3. Our Services Section */}
        <ServicesSection />

        {/* 4. Past Clients Section */}
        <PastClientsSection />

        {/* 5. Selected Projects / Portfolio Section */}
        <PortfolioSection />

        {/* 6. Achievements Section */}
        <AchievementsSection />

        {/* 7. Client Perspective / Testimonial Section */}
        <TestimonialsSection />

        {/* 8. Connect With Us / Contact Section */}
        <ContactSection />

        {/* 9. Global Footer */}
        <Footer lenis={lenisRef.current} />
      </main>

      {/* Floating Back to Top Button with Spring Pop-In */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            whileHover={{ scale: 1.15, rotate: -5 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#d4f15d] text-[#071911] shadow-[0_4px_24px_rgba(212,241,93,0.35)] flex items-center justify-center cursor-pointer border border-[#d4f15d]"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" className="w-4 h-4 sm:w-5 sm:h-5">
              <polyline points="18 15 12 9 6 15" />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  )
}

export default App