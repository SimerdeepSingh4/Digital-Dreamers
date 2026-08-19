import React, { useMemo } from 'react'
import { motion } from 'framer-motion'
import { buildNormalizedStripPath, PAPER_GRAIN_URI } from '../utils/TornPaperStrip'
import { buildTornEdgePath } from '../utils/TornPaper'

export const Footer = ({ lenis }) => {
  const tornOuterPath = useMemo(
    () =>
      buildNormalizedStripPath(84, {
        toothCount: 130,
        minDepth: 0.015,
        maxDepth: 0.055,
        deepTearChance: 0.18,
      }),
    []
  )

  const tornInnerPath = useMemo(
    () =>
      buildNormalizedStripPath(84, {
        toothCount: 130,
        minDepth: 0.035,
        maxDepth: 0.08,
        deepTearChance: 0.18,
      }),
    []
  )

  const tornNoteOuterPath = useMemo(
    () => buildTornEdgePath(42, { topSteps: 40, sideSteps: 30 }),
    []
  )

  const tornNoteInnerPath = useMemo(
    () => buildTornEdgePath(88, { topSteps: 40, sideSteps: 30 }),
    []
  )

  const handleLinkClick = (e, href) => {
    e.preventDefault()
    if (lenis) {
      lenis.scrollTo(href, { duration: 1.4 })
    } else {
      const el = document.querySelector(href)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="relative w-full z-20 overflow-visible pt-6 sm:pt-8 md:pt-10">
      {/* SVG ClipPaths for Organic Torn Edges */}
      <svg width="0" height="0" className="absolute pointer-events-none">
        <defs>
          <clipPath id="footer-torn-strip-outer" clipPathUnits="objectBoundingBox">
            <path d={tornOuterPath} />
          </clipPath>
          <clipPath id="footer-torn-strip-inner" clipPathUnits="objectBoundingBox">
            <path d={tornInnerPath} />
          </clipPath>
          <clipPath id="footer-torn-note-outer" clipPathUnits="objectBoundingBox">
            <path d={tornNoteOuterPath} />
          </clipPath>
          <clipPath id="footer-torn-note-inner" clipPathUnits="objectBoundingBox">
            <path d={tornNoteInnerPath} />
          </clipPath>
        </defs>
      </svg>

      {/* Layer 1: Cream Torn Paper Frame */}
      <div
        className="relative w-full h-44 sm:h-40 md:h-40 bg-[#f4f0e6] drop-shadow-[0_-8px_16px_rgba(0,0,0,0.5)]"
        style={{
          clipPath: 'url(#footer-torn-strip-outer)',
          backgroundImage: `url("${PAPER_GRAIN_URI}")`,
        }}
      >
        {/* Layer 2: Striped Banner inside */}
        <div
          className="w-full h-full striped-banner shadow-[inset_0_3px_6px_rgba(0,0,0,0.3)]"
          style={{
            clipPath: 'url(#footer-torn-strip-inner)',
          }}
        />
      </div>

      {/* Floating Overlays */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 absolute inset-0 z-30 pointer-events-none flex items-center justify-center">
        {/* Left: Black Hand-Torn Paper Note */}
        <motion.div
          whileHover={{ scale: 1.05, rotate: 0 }}
          className="hidden md:block absolute left-4 lg:left-8 xl:left-12 top-1/2 -translate-y-[45%] p-1 sm:p-1.5 bg-[#f4f0e6] w-[180px] lg:w-[210px] shrink-0 transform -rotate-3 pointer-events-auto drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)] cursor-pointer"
          style={{
            clipPath: 'url(#footer-torn-note-outer)',
            backgroundImage: `url("${PAPER_GRAIN_URI}")`,
          }}
        >
          <div
            className="bg-black text-white p-3 sm:p-3.5 w-full h-full"
            style={{
              clipPath: 'url(#footer-torn-note-inner)',
            }}
          >
            <p className="font-marker text-xs sm:text-sm text-[#f4f0e6] uppercase leading-tight">
              YOUR STORY. <br />
              <span className="text-[#d4f15d]">OUR STRATEGY.</span> <br />
              REAL IMPACT.
            </p>
            <div className="w-12 sm:w-14 h-[2px] bg-[#d4f15d] mt-1.5 rounded-full" />
          </div>
        </motion.div>

        {/* Center: Perfectly Centered Footer Content with comfortable mobile spacing */}
        <div className="w-full max-w-3xl mx-auto flex flex-col items-center justify-center text-center space-y-1.5 sm:space-y-2 pt-8 sm:pt-9 md:pt-10 px-3 sm:px-4 pointer-events-auto">
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 text-[11px] sm:text-sm lg:text-[15px] font-display tracking-[0.08em] sm:tracking-[0.14em] text-[#071911] uppercase font-black leading-tight">
            <span>DIGITAL DREAMERS</span>
            <span className="opacity-40">•</span>
            <span>CREATIVE MEDIA & PRODUCTION</span>
            <span className="opacity-40">•</span>
            <span>MOHALI</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3.5 md:gap-4 text-[10px] sm:text-xs md:text-[13px] font-sans font-bold text-[#071911] uppercase tracking-wider leading-tight">
            <a href="#hero" onClick={(e) => handleLinkClick(e, '#hero')} className="hover:text-black hover:underline transition-all cursor-pointer">
              Home
            </a>
            <span className="opacity-40">•</span>
            <a href="#about" onClick={(e) => handleLinkClick(e, '#about')} className="hover:text-black hover:underline transition-all cursor-pointer">
              About
            </a>
            <span className="opacity-40">•</span>
            <a href="#services" onClick={(e) => handleLinkClick(e, '#services')} className="hover:text-black hover:underline transition-all cursor-pointer">
              Services
            </a>
            <span className="opacity-40">•</span>
            <a href="#clients" onClick={(e) => handleLinkClick(e, '#clients')} className="hover:text-black hover:underline transition-all cursor-pointer">
              Clients
            </a>
            <span className="opacity-40">•</span>
            <a href="#work" onClick={(e) => handleLinkClick(e, '#work')} className="hover:text-black hover:underline transition-all cursor-pointer">
              Portfolio
            </a>
            <span className="opacity-40">•</span>
            <a href="#contact" onClick={(e) => handleLinkClick(e, '#contact')} className="hover:text-black hover:underline transition-all cursor-pointer">
              Contact
            </a>
          </div>

          <p className="text-[9px] sm:text-xs font-sans font-semibold text-[#071911]/80 tracking-wide pt-0.5">
            © {new Date().getFullYear()} Digital Dreamers. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
