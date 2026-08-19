import React, { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { portfolioProjects } from '../data/websiteData'
import { ArrowUpRight, DoodleBurst, DoodleCurvedArrow } from './DoodleIcons'

export const PortfolioSection = () => {
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0)
  const [mobileReelIndex, setMobileReelIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  const touchStartX = useRef(0)
  const touchStartY = useRef(0)
  const mouseStartX = useRef(0)
  const isMouseDown = useRef(false)

  const project = portfolioProjects[currentProjectIndex]

  const nextProject = () => {
    setDirection(1)
    setCurrentProjectIndex((prev) => (prev + 1) % portfolioProjects.length)
    setMobileReelIndex(0)
  }

  const prevProject = () => {
    setDirection(-1)
    setCurrentProjectIndex((prev) => (prev - 1 + portfolioProjects.length) % portfolioProjects.length)
    setMobileReelIndex(0)
  }

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
    touchStartY.current = e.touches[0].clientY
  }

  const handleTouchEnd = (e) => {
    const deltaX = touchStartX.current - e.changedTouches[0].clientX
    const deltaY = touchStartY.current - e.changedTouches[0].clientY

    // Detect horizontal swipe if delta exceeds threshold and is mainly horizontal
    if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX > 0) {
        nextProject()
      } else {
        prevProject()
      }
    }
  }

  const handleMouseDown = (e) => {
    if (e.target.closest('button, a, input, textarea')) return
    isMouseDown.current = true
    mouseStartX.current = e.clientX
  }

  const handleMouseUp = (e) => {
    if (!isMouseDown.current) return
    isMouseDown.current = false
    const deltaX = mouseStartX.current - e.clientX
    if (Math.abs(deltaX) > 50) {
      if (deltaX > 0) {
        nextProject()
      } else {
        prevProject()
      }
    }
  }

  const nextMobileReel = (e) => {
    e?.stopPropagation()
    setMobileReelIndex((prev) => (prev + 1) % project.topReels.length)
  }

  const prevMobileReel = (e) => {
    e?.stopPropagation()
    setMobileReelIndex((prev) => (prev - 1 + project.topReels.length) % project.topReels.length)
  }

  const renderStatIcon = (iconName) => {
    switch (iconName) {
      case 'eye':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="#071911" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 sm:w-7 sm:h-7">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3.2" />
          </svg>
        )
      case 'heart':
        return (
          <svg viewBox="0 0 24 24" fill="#071911" className="w-6 h-6 sm:w-7 sm:h-7">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        )
      case 'send':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="#071911" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 sm:w-7 sm:h-7">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        )
      case 'user':
        return (
          <svg viewBox="0 0 24 24" fill="#071911" className="w-6 h-6 sm:w-7 sm:h-7">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        )
      default:
        return null
    }
  }

  const slideVariants = {
    enter: (dir) => ({
      opacity: 0,
      x: dir > 0 ? 35 : -35,
    }),
    center: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
    },
    exit: (dir) => ({
      opacity: 0,
      x: dir > 0 ? -35 : 35,
      transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
    }),
  }

  return (
    <section
      id="work"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      className="relative min-h-screen bg-[#071911] text-white flex flex-col justify-between pt-14 sm:pt-18 overflow-hidden select-none cursor-grab active:cursor-grabbing"
    >
      
      {/* Main Container */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-4 w-full flex-1 py-4 space-y-12 sm:space-y-16">
        
        {/* =========================================================
            TOP SECTION: 3 Columns (Title + Client Card + B/A Phones)
        ========================================================== */}
        <div className="flex flex-col lg:flex-row items-stretch justify-between gap-6 lg:gap-5 xl:gap-8 w-full">
          
          {/* Column 1: Huge SELECTED PROJECTS Title + Tag */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-[28%] xl:w-[32%] shrink-0 flex flex-col justify-between items-start pt-1 pointer-events-auto"
          >
            <div>
              <h2 className="font-display text-5xl sm:text-6xl lg:text-[5rem] xl:text-[6rem] 2xl:text-[8.3rem] leading-[0.98] tracking-[-0.01em] uppercase text-[#d4f15d] select-none">
                SELECTED <br />
                PROJECTS
              </h2>

              {/* Black Angled Tag Badge directly below title */}
              <div className="mt-4 sm:mt-5 flex items-center space-x-3">
                <motion.div 
                  whileHover={{ rotate: 0, scale: 1.05 }}
                  className="bg-[#0b120e] text-[#d4f15d] px-3.5 py-2 sm:px-4 sm:py-2.5 shadow-xl border border-neutral-800/90 flex items-center space-x-2 transform -rotate-3 transition-transform cursor-pointer"
                  style={{
                    clipPath: "polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 0 100%)"
                  }}
                >
                  <span className="font-marker text-xs sm:text-sm tracking-wide text-[#d4f15d]">
                    Real Work. Real Impact.
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#d4f15d] stroke-[2.5]" />
                </motion.div>

                {/* 3-Stroke Burst Underneath */}
                <motion.div 
                  animate={{ rotate: [100, 110, 100] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="text-white"
                >
                  <DoodleBurst className="w-6 h-6 sm:w-7 sm:h-7" />
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Column 2: Client Info Paper Card with Smooth Crossfade */}
          <div className="w-full lg:w-[36%] xl:w-[30%] flex">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div 
                key={project.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="bg-[#f4f0e6] text-[#071911] p-5 sm:p-6 lg:p-7 flex flex-col justify-between shadow-2xl w-full"
                style={{
                  clipPath: "polygon(0 0, calc(100% - 36px) 0, 100% 36px, 100% 100%, 0 100%)"
                }}
              >
                <div>
                  {/* Project Number */}
                  <div className="font-sans text-xs sm:text-sm font-black tracking-widest text-neutral-800 uppercase flex items-center space-x-2">
                    <span>{project.id}</span>
                    <div className="w-8 h-[2px] bg-neutral-800" />
                  </div>

                  {/* Client Name & Category */}
                  <h3 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] text-[#071911] leading-none uppercase mt-3 tracking-tight">
                    {project.clientName}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm font-extrabold uppercase tracking-wider text-neutral-800 mt-1">
                    {project.category}
                  </p>

                  {/* Description */}
                  <p className="font-sans text-xs sm:text-[13px] text-neutral-800 leading-relaxed mt-3 font-medium">
                    {project.description}
                  </p>

                  {/* Dashed Separator */}
                  <div className="border-b border-dashed border-neutral-400 my-4" />

                  {/* WHAT WE DID */}
                  <div>
                    <h4 className="font-sans text-xs font-black uppercase tracking-wider text-[#071911] mb-2.5">
                      WHAT WE DID
                    </h4>
                    <ul className="space-y-1.5 text-xs sm:text-[13px] text-neutral-900 font-sans font-semibold">
                      {project.deliverables.map((item, idx) => (
                        <li key={idx} className="flex items-center space-x-2">
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#071911] shrink-0" strokeWidth={2.8} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Corner Arrow */}
                <div className="flex justify-end pt-4">
                  <ArrowUpRight className="w-6 h-6 text-[#071911] stroke-[2.5]" />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Column 3: BEFORE & AFTER Feed Phone Mockups + Script Note */}
          <div className="w-full lg:w-[36%] xl:w-[38%] flex items-center justify-center lg:justify-end gap-3 sm:gap-4 xl:gap-5 relative">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={project.id + '-mockups'}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="flex items-center justify-center gap-3 sm:gap-4 xl:gap-5 w-full"
              >
                {/* BEFORE Phone */}
                <motion.div 
                  whileHover={{ y: -5, scale: 1.03 }}
                  className="relative flex flex-col items-center cursor-pointer"
                >
                  {/* Sticky Tape Badge */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-30 bg-[#d4f15d] text-[#071911] font-marker text-[11px] uppercase px-3 py-0.5 rounded-sm shadow-md transform -rotate-2">
                    BEFORE
                  </div>

                  {/* Curved indicator */}
                  <div className="absolute -top-7 right-8 hidden sm:block">
                    <DoodleCurvedArrow className="w-8 h-8 text-white -rotate-180" />
                  </div>

                  {/* iPhone Frame */}
                  <div className="w-38 sm:w-44 lg:w-42 xl:w-48 aspect-[9/18.5] bg-black rounded-[26px] sm:rounded-[32px] p-2 shadow-2xl border-3 border-neutral-700/80 relative overflow-hidden">
                    {/* Dynamic Island */}
                    <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-12 sm:w-14 h-2.5 bg-black rounded-full z-30" />
                    
                    {/* Feed Screen Image */}
                    <div className="w-full h-full rounded-[18px] sm:rounded-[24px] overflow-hidden bg-neutral-900">
                      <img
                        loading="lazy"
                        decoding="async"
                        src={project.beforeScreen}
                        alt={`${project.clientName} Before`}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>
                </motion.div>

                {/* AFTER Phone */}
                <motion.div 
                  whileHover={{ y: -5, scale: 1.03 }}
                  className="relative flex flex-col items-center cursor-pointer"
                >
                  {/* Sticky Tape Badge */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-30 bg-[#d4f15d] text-[#071911] font-marker text-[11px] uppercase px-3 py-0.5 rounded-sm shadow-md transform rotate-2">
                    AFTER
                  </div>

                  {/* Curved indicator */}
                  <div className="absolute -top-8 right-10 hidden sm:block">
                    <DoodleCurvedArrow className="w-8 h-8 text-white -rotate-180" />
                  </div>

                  {/* iPhone Frame */}
                  <div className="w-38 sm:w-44 lg:w-42 xl:w-48 aspect-[9/18.5] bg-black rounded-[26px] sm:rounded-[32px] p-2 shadow-2xl border-3 border-neutral-700/80 relative overflow-hidden">
                    {/* Dynamic Island */}
                    <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-12 sm:w-14 h-2.5 bg-black rounded-full z-30" />
                    
                    {/* Feed Screen Image */}
                    <div className="w-full h-full rounded-[18px] sm:rounded-[24px] overflow-hidden bg-neutral-900">
                      <img
                        loading="lazy"
                        decoding="async"
                        src={project.afterScreen}
                        alt={`${project.clientName} After`}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>
                </motion.div>

                {/* Handwritten Text on Right */}
                <div className="hidden 2xl:flex flex-col items-start text-left max-w-[120px] pl-1">
                  <span className="font-marker text-sm leading-tight text-[#f4f0e6] transform rotate-3">
                    Stronger <br />
                    Presence, <br />
                    <span className="text-[#d4f15d]">Better <br /> Results!</span>
                  </span>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  >
                    <DoodleBurst className="w-5 h-5 text-[#d4f15d] mt-1" />
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

        {/* =========================================================
            BOTTOM SECTION: RESULTS THAT MATTER + TOP PERFORMING CONTENT
        ========================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pt-4">
          
          {/* Left: RESULTS THAT MATTER (4 Top-Left & Top-Right Chamfered Stat Cards) */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-4">
            <div className="flex items-center space-x-2 text-[#d4f15d] mb-2">
              <span className="font-sans text-xs sm:text-sm font-black uppercase tracking-widest border-b-2 border-[#d4f15d] pb-0.5">
                RESULTS THAT MATTER
              </span>
              <DoodleCurvedArrow className="w-6 h-6 text-white rotate-[90deg] hidden sm:block" />
            </div>

            {/* 4 Cards Grid with Dual Chamfers */}
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div 
                key={project.id + '-stats'}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-3.5"
              >
                {project.stats.map((stat, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ y: -5, scale: 1.03 }}
                    className="bg-[#f4f0e6] text-[#071911] p-3.5 sm:p-4 flex flex-col items-center text-center justify-between shadow-xl min-h-[175px] sm:min-h-[185px] cursor-pointer"
                    style={{
                      clipPath: "polygon(16px 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%, 0 16px)"
                    }}
                  >
                    {/* Icon */}
                    <div className="text-[#071911] pt-1">
                      {renderStatIcon(stat.icon)}
                    </div>

                    {/* Value */}
                    <div className="font-display text-4xl sm:text-[2.6rem] text-[#071911] leading-none font-black tracking-tight my-1">
                      {stat.value}
                    </div>

                    {/* Label & Yellow Highlighter Underline */}
                    <div className="w-full flex flex-col items-center">
                      <div className="font-sans text-[10px] font-black uppercase tracking-wider text-neutral-800 leading-tight">
                        {stat.label}
                      </div>
                      {/* Yellow Highlighter Stroke */}
                      <div className="w-10 sm:w-12 h-1 bg-[#d4f15d] rounded-full mt-2" />
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: TOP PERFORMING CONTENT */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center space-x-3 text-white mb-6">
              <span className="font-sans text-xs sm:text-sm font-black uppercase tracking-widest text-[#d4f15d] border-b-2 border-[#d4f15d] pb-0.5">
                TOP PERFORMING CONTENT
              </span>
              <div className="text-white">
                <DoodleBurst className="w-6 h-6 rotate-12" />
              </div>
            </div>

            {/* Desktop View: 3 Mockup Phones */}
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div 
                key={project.id + '-reels'}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="hidden sm:flex flex-row items-center justify-center gap-4 md:gap-6 lg:gap-7 relative pt-2 pb-6"
              >
                
                {/* Phone 1 (Left - Tilted) */}
                <motion.div whileHover={{ scale: 1.05, y: -4 }} className="relative flex flex-col items-center group cursor-pointer">
                  {/* Floating Yellow Sticky Note & Arrow on Left */}
                  <div className="hidden sm:flex flex-col items-center absolute -left-10 lg:-left-12 top-1/3 z-30 pointer-events-none">
                    <div 
                      className="bg-[#d4f15d] text-[#071911] font-marker font-bold text-xs uppercase px-2.5 py-1.5 shadow-xl transform -rotate-6"
                      style={{
                        clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%)"
                      }}
                    >
                      {project.topReels[0]?.views} <br /> Views
                    </div>
                    <DoodleCurvedArrow className="w-7 h-7 text-white rotate-[40deg] mt-1" />
                  </div>

                  {/* iPhone Frame */}
                  <div className="w-40 sm:w-44 lg:w-44 xl:w-48 aspect-[9/18] bg-black rounded-[28px] sm:rounded-[34px] p-2 shadow-2xl border-3 border-neutral-700/80 transform sm:-rotate-2 sm:translate-y-2 hover:rotate-0 transition-transform duration-300 relative overflow-hidden">
                    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-2.5 bg-black rounded-full z-30" />
                    
                    <div className="w-full h-full rounded-[20px] sm:rounded-[26px] overflow-hidden bg-neutral-900 relative flex flex-col justify-between p-3 text-white">
                      <img
                        loading="lazy"
                        decoding="async"
                        src={project.topReels[0]?.bgImg}
                        alt={project.topReels[0]?.title}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40 pointer-events-none" />

                      {/* Bottom Views Badge */}
                      <div className="relative z-10 flex items-center justify-between pb-1 mt-auto">
                        <div className="bg-black/60 backdrop-blur-sm border border-white/10 px-2 py-0.5 rounded-full flex items-center space-x-1 text-[10px] text-[#f4f0e6] font-bold">
                          <span>👁</span>
                          <span>{project.topReels[0]?.views}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Phone 2 (Center - Prominent) */}
                <motion.div whileHover={{ scale: 1.1, y: -6 }} className="relative flex flex-col items-center group z-20 cursor-pointer">
                  <div className="w-42 sm:w-46 lg:w-46 xl:w-50 aspect-[9/18] bg-black rounded-[28px] sm:rounded-[34px] p-2 shadow-2xl border-3 border-neutral-700/80 transform sm:scale-105 hover:scale-110 transition-transform duration-300 relative overflow-hidden">
                    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-2.5 bg-black rounded-full z-30" />
                    
                    <div className="w-full h-full rounded-[20px] sm:rounded-[26px] overflow-hidden bg-neutral-900 relative flex flex-col justify-between p-3 text-white">
                      <img
                        loading="lazy"
                        decoding="async"
                        src={project.topReels[1]?.bgImg}
                        alt={project.topReels[1]?.title}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30 pointer-events-none" />

                      <div className="relative z-10 flex items-center justify-between text-[9px] text-neutral-300 opacity-80 pt-1">
                        <span>‹</span>
                        <span>...</span>
                      </div>

                      <div className="relative z-10 pb-1 mt-auto">
                        <div className="bg-black/60 backdrop-blur-sm border border-white/10 px-2 py-0.5 rounded-full inline-flex items-center space-x-1 text-[10px] text-[#f4f0e6] font-bold">
                          <span>👁</span>
                          <span>{project.topReels[1]?.views}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="hidden sm:flex flex-col items-center absolute left-1/2 -translate-x-1/2 -bottom-10 z-30 pointer-events-none">
                    <DoodleCurvedArrow className="w-5 h-5 text-white rotate-[180deg]" />
                    <div 
                      className="bg-[#d4f15d] text-[#071911] font-marker font-bold text-xs uppercase px-3 py-1 shadow-xl transform rotate-2"
                      style={{
                        clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%)"
                      }}
                    >
                      {project.topReels[1]?.views} Views
                    </div>
                  </div>
                </motion.div>

                {/* Phone 3 (Right - Tilted) */}
                <motion.div whileHover={{ scale: 1.05, y: -4 }} className="relative flex flex-col items-center group cursor-pointer">
                  <div className="w-40 sm:w-44 lg:w-44 xl:w-48 aspect-[9/18] bg-black rounded-[28px] sm:rounded-[34px] p-2 shadow-2xl border-3 border-neutral-700/80 transform sm:rotate-2 sm:translate-y-2 hover:rotate-0 transition-transform duration-300 relative overflow-hidden">
                    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-2.5 bg-black rounded-full z-30" />
                    
                    <div className="w-full h-full rounded-[20px] sm:rounded-[26px] overflow-hidden bg-neutral-900 relative flex flex-col justify-between p-3 text-white">
                      <img
                        loading="lazy"
                        decoding="async"
                        src={project.topReels[2]?.bgImg}
                        alt={project.topReels[2]?.title}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/40 pointer-events-none" />

                      <div className="relative z-10 flex items-center justify-between pb-1 mt-auto">
                        <div className="bg-black/60 backdrop-blur-sm border border-white/10 px-2 py-0.5 rounded-full flex items-center space-x-1 text-[10px] text-[#f4f0e6] font-bold">
                          <span>👁</span>
                          <span>{project.topReels[2]?.views}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="hidden sm:flex flex-col items-center absolute -right-10 lg:-right-12 top-1/3 z-30 pointer-events-none">
                    <div 
                      className="bg-[#d4f15d] text-[#071911] font-marker font-bold text-xs uppercase px-2.5 py-1.5 shadow-xl transform rotate-6"
                      style={{
                        clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%)"
                      }}
                    >
                      {project.topReels[2]?.views} <br /> Views
                    </div>
                    <DoodleCurvedArrow className="w-7 h-7 text-white -rotate-[80deg] mt-1" />
                  </div>
                </motion.div>

              </motion.div>
            </AnimatePresence>

            {/* Mobile View: Interactive Carousel */}
            <div className="flex sm:hidden flex-col items-center justify-center relative pt-2 pb-2">
              <AnimatePresence mode="wait">
                <motion.div 
                  key={mobileReelIndex + '-' + project.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="relative flex flex-col items-center w-full max-w-[260px]"
                >
                  
                  {/* Yellow Sticky Note on Mobile */}
                  <div className="absolute -top-3.5 right-3 z-30">
                    <div 
                      className="bg-[#d4f15d] text-[#071911] font-marker font-bold text-xs uppercase px-3 py-1 shadow-xl transform rotate-3"
                      style={{
                        clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%)"
                      }}
                    >
                      {project.topReels[mobileReelIndex]?.views} Views
                    </div>
                  </div>

                  {/* iPhone Frame */}
                  <div className="w-52 aspect-[9/18] bg-black rounded-[32px] p-2.5 shadow-2xl border-3 border-neutral-700/90 relative overflow-hidden">
                    <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-14 h-3 bg-black rounded-full z-30" />
                    
                    <div className="w-full h-full rounded-[24px] overflow-hidden bg-neutral-900 relative flex flex-col justify-between p-3.5 text-white">
                      <img
                        loading="lazy"
                        decoding="async"
                        src={project.topReels[mobileReelIndex]?.bgImg}
                        alt={project.topReels[mobileReelIndex]?.title}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/40 pointer-events-none" />

                      <div className="relative z-10 flex items-center justify-start pb-1 mt-auto">
                        <div className="bg-black/60 backdrop-blur-sm border border-white/10 px-2.5 py-0.5 rounded-full flex items-center space-x-1 text-[11px] text-[#f4f0e6] font-bold">
                          <span>👁</span>
                          <span>{project.topReels[mobileReelIndex]?.views}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Mobile Carousel Controls: Prev/Next Buttons + Dots */}
              <div className="flex items-center space-x-4 mt-5">
                <motion.button
                  whileTap={{ scale: 0.88 }}
                  onClick={prevMobileReel}
                  aria-label="Previous reel"
                  className="w-9 h-9 rounded-full bg-[#0b2419] border border-[#d4f15d]/40 text-[#d4f15d] flex items-center justify-center hover:bg-[#d4f15d] hover:text-[#071911] transition-all cursor-pointer shadow-md text-lg font-bold"
                >
                  ‹
                </motion.button>

                <div className="flex items-center space-x-2">
                  {project.topReels.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={(e) => {
                        e.stopPropagation()
                        setMobileReelIndex(idx)
                      }}
                      aria-label={`Go to reel ${idx + 1}`}
                      className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                        mobileReelIndex === idx ? 'w-6 bg-[#d4f15d]' : 'w-2.5 bg-neutral-600 hover:bg-neutral-400'
                      }`}
                    />
                  ))}
                </div>

                <motion.button
                  whileTap={{ scale: 0.88 }}
                  onClick={nextMobileReel}
                  aria-label="Next reel"
                  className="w-9 h-9 rounded-full bg-[#0b2419] border border-[#d4f15d]/40 text-[#d4f15d] flex items-center justify-center hover:bg-[#d4f15d] hover:text-[#071911] transition-all cursor-pointer shadow-md text-lg font-bold"
                >
                  ›
                </motion.button>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Project Selector Navigation Bar (Cream Strip) */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 w-full pb-8 pt-6">
        <div 
          className="bg-[#f4f0e6] text-[#071911] px-6 sm:px-10 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xl"
          style={{
            clipPath: "polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 0 100%)"
          }}
        >
          
          {/* Project Title Indicator */}
          <div className="flex items-center space-x-4">
            <span className="font-display text-3xl sm:text-4xl text-[#071911] font-black">
              {project.id}
            </span>
            <div className="w-[2.5px] h-8 bg-neutral-900" />
            <div>
              <span className="font-sans text-xs sm:text-sm font-black uppercase tracking-wider text-black block">
                {project.clientName}
              </span>
              <span className="font-sans text-xs text-neutral-600 font-medium">
                {project.tagline}
              </span>
            </div>
          </div>

          {/* Dots Pagination */}
          <div className="flex items-center space-x-3">
            {portfolioProjects.map((p, idx) => (
              <button
                key={p.id}
                onClick={(e) => {
                  e.stopPropagation()
                  setDirection(idx > currentProjectIndex ? 1 : -1)
                  setCurrentProjectIndex(idx)
                  setMobileReelIndex(0)
                }}
                aria-label={`View project ${p.clientName}`}
                className={`w-3.5 h-3.5 rounded-full transition-all duration-300 cursor-pointer ${
                  currentProjectIndex === idx
                    ? 'bg-[#071911] scale-125'
                    : 'border-2 border-[#071911] bg-transparent hover:bg-neutral-400'
                }`}
              />
            ))}
          </div>

          {/* Chamfered Next Project Button */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={(e) => {
              e.stopPropagation()
              nextProject()
            }}
            className="bg-[#d4f15d] text-[#071911] px-6 py-3 font-sans font-black text-xs sm:text-sm uppercase tracking-wider flex items-center space-x-3 hover:bg-black hover:text-[#d4f15d] transition-all shadow-md cursor-pointer group"
            style={{
              clipPath: "polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 0 100%)"
            }}
          >
            <span>NEXT PROJECT</span>
            <div className="w-6 h-6 rounded-full bg-[#071911] text-[#d4f15d] flex items-center justify-center text-xs group-hover:translate-x-0.5 transition-transform">
              ➔
            </div>
          </motion.button>

        </div>
      </div>

    </section>
  )
}

export default PortfolioSection
