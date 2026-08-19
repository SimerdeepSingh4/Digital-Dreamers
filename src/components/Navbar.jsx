import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from './DoodleIcons'

export const Navbar = ({ activeSection = "hero", onMenuToggle, isMenuOpen, lenis }) => {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLinkClick = (e, href) => {
    e.preventDefault()
    if (lenis) {
      lenis.scrollTo(href, { duration: 1.3 })
    } else {
      const el = document.querySelector(href)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const navLinks = [
    { name: "ABOUT US", href: "#about" },
    { name: "SERVICES", href: "#services" },
    { name: "WORK", href: "#work" },
    { name: "WHY US?", href: "#achievements" },
    { name: "CLIENTS", href: "#testimonials" },
    { name: "CONTACT US", href: "#contact" }
  ]

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-[#071911]/90 backdrop-blur-md border-b border-white/10 py-2 shadow-lg shadow-black/20' 
        : 'bg-transparent py-2.5 sm:py-3.5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo */}
        <a 
          href="#hero" 
          onClick={(e) => handleLinkClick(e, '#hero')}
          className="group flex flex-col leading-none select-none tracking-tight focus:outline-none cursor-pointer"
        >
          <span className="font-display text-2xl sm:text-3xl text-[#d4f15d] group-hover:text-white transition-colors duration-200">
            DIGITAL
          </span>
          <span className="font-display text-2xl sm:text-3xl text-[#d4f15d] group-hover:text-white transition-colors duration-200 -mt-1">
            DREAMERS
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center space-x-8 xl:space-x-12">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '')
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`relative font-sans text-xs xl:text-sm font-semibold tracking-wider transition-colors duration-200 py-1 cursor-pointer ${
                  isActive ? 'text-[#d4f15d]' : 'text-neutral-300 hover:text-[#d4f15d]'
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.span 
                    layoutId="activeNavLine"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#d4f15d] rounded-full"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
              </a>
            )
          })}
        </nav>

        {/* Mobile Hamburger Menu Button (hidden on desktop) */}
        <div className="flex items-center space-x-3 lg:hidden">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={onMenuToggle}
            aria-label="Toggle navigation menu"
            className={`w-11 h-11 rounded-full border border-neutral-400 hover:border-[#d4f15d] flex flex-col items-center justify-center space-y-1.5 transition-all duration-200 cursor-pointer ${
              isMenuOpen ? 'bg-[#d4f15d] border-[#d4f15d]' : 'bg-black/20 hover:bg-black/40'
            }`}
          >
            <span className={`w-5 h-[2px] transition-all duration-300 ${
              isMenuOpen ? 'rotate-45 translate-y-2 bg-[#071911]' : 'bg-neutral-200'
            }`} />
            <span className={`w-5 h-[2px] transition-all duration-300 ${
              isMenuOpen ? 'opacity-0 bg-[#071911]' : 'bg-neutral-200'
            }`} />
            <span className={`w-5 h-[2px] transition-all duration-300 ${
              isMenuOpen ? '-rotate-45 -translate-y-2 bg-[#071911]' : 'bg-neutral-200'
            }`} />
          </motion.button>
        </div>

      </div>
    </header>
  )
}

export default Navbar
