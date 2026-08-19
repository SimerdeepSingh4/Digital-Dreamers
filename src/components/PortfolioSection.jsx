import React, { useState } from 'react'
import { portfolioProjects } from '../data/websiteData'
import { ArrowUpRight, DoodleBurst, DoodleCurvedArrow, ScribbleArrow, DoodleSpark, PostItTag } from './DoodleIcons'
import StripedBanner from './StripedBanner'

export const PortfolioSection = () => {
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0)
  const project = portfolioProjects[currentProjectIndex]

  const nextProject = () => {
    setCurrentProjectIndex((prev) => (prev + 1) % portfolioProjects.length)
  }

  const prevProject = () => {
    setCurrentProjectIndex((prev) => (prev - 1 + portfolioProjects.length) % portfolioProjects.length)
  }

  const renderStatIcon = (iconName) => {
    switch (iconName) {
      case 'eye':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        )
      case 'heart':
        return (
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        )
      case 'send':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        )
      case 'user':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        )
      default:
        return null
    }
  }

  return (
    <section id="work" className="relative min-h-screen bg-[#071911] text-white flex flex-col justify-between pt-16 sm:pt-20 overflow-hidden">
      
      {/* Top Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6">
          
          {/* Main Title & Real Impact Badge */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <h2 className="font-display text-6xl sm:text-8xl md:text-9xl leading-[0.82] tracking-tight uppercase text-[#d4f15d] select-none">
              SELECTED <br />
              PROJECTS
            </h2>

            {/* Black Tag Badge */}
            <div className="relative">
              <div 
                className="bg-[#0b120e] text-[#d4f15d] px-4 py-2.5 shadow-xl border border-neutral-800 flex items-center space-x-2 transform -rotate-3"
                style={{
                  clipPath: "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%)"
                }}
              >
                <span className="font-marker text-sm sm:text-base tracking-wide">
                  Real Work. Real Impact.
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#d4f15d]" />
              </div>
              <div className="absolute -right-5 -top-3 hidden sm:block">
                <DoodleBurst className="w-6 h-6 text-white rotate-45" />
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Main Showcase Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 py-4 space-y-10">
        
        {/* Top Half: Project Info Card + Before/After Feed Phones */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          
          {/* Left: Project Info Paper Card */}
          <div className="lg:col-span-5 flex">
            <div 
              className="bg-[#f4f0e6] text-[#071911] p-6 sm:p-8 flex flex-col justify-between shadow-2xl w-full"
              style={{
                clipPath: "polygon(0 0, calc(100% - 36px) 0, 100% 36px, 100% 100%, 0 100%)"
              }}
            >
              <div>
                {/* Project Number */}
                <div className="font-sans text-sm font-bold tracking-widest text-neutral-800 uppercase flex items-center space-x-2">
                  <span>{project.id}</span>
                  <div className="w-8 h-[2px] bg-neutral-800" />
                </div>

                {/* Client Name & Category */}
                <h3 className="font-display text-4xl sm:text-5xl text-[#071911] leading-none uppercase mt-3">
                  {project.clientName}
                </h3>
                <p className="font-sans text-xs sm:text-sm font-bold uppercase tracking-wider text-neutral-700 mt-1">
                  {project.category}
                </p>

                {/* Description */}
                <p className="font-sans text-xs sm:text-sm text-neutral-800 leading-relaxed mt-4">
                  {project.description}
                </p>

                {/* Dotted separator */}
                <div className="border-b border-dashed border-neutral-400 my-5" />

                {/* WHAT WE DID */}
                <div>
                  <h4 className="font-sans text-xs font-extrabold uppercase tracking-wider text-[#071911] mb-3">
                    WHAT WE DID
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-neutral-900 font-sans">
                    {project.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-center space-x-2">
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#071911] shrink-0" strokeWidth={2.5} />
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
            </div>
          </div>

          {/* Right: BEFORE & AFTER Feed Phone Mockups */}
          <div className="lg:col-span-7 flex flex-col md:flex-row items-center justify-center gap-6 sm:gap-8 relative py-4">
            
            {/* BEFORE Phone */}
            <div className="relative flex flex-col items-center">
              {/* Sticky Tape Badge */}
              <div className="absolute -top-3 left-6 z-20 bg-[#d4f15d] text-[#071911] font-sans font-extrabold text-[11px] uppercase tracking-wider px-3 py-1 rounded-sm shadow-md transform -rotate-2">
                BEFORE
              </div>

              {/* Curved indicator */}
              <div className="absolute -top-6 right-8 hidden sm:block">
                <DoodleCurvedArrow className="w-8 h-8 text-white -rotate-45" />
              </div>

              {/* iPhone Frame */}
              <div className="w-56 sm:w-64 aspect-[9/18.5] bg-black rounded-[36px] p-2.5 shadow-2xl border-4 border-neutral-700/80 relative overflow-hidden">
                {/* Dynamic Island */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 w-20 h-4 bg-black rounded-full z-30" />
                
                {/* Feed Screen Image */}
                <div className="w-full h-full rounded-[26px] overflow-hidden bg-neutral-900">
                  <img
                    src={project.beforeScreen}
                    alt={`${project.clientName} Before`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            {/* AFTER Phone */}
            <div className="relative flex flex-col items-center">
              {/* Sticky Tape Badge */}
              <div className="absolute -top-3 left-6 z-20 bg-[#d4f15d] text-[#071911] font-sans font-extrabold text-[11px] uppercase tracking-wider px-3 py-1 rounded-sm shadow-md transform rotate-1">
                AFTER
              </div>

              {/* Curved indicator */}
              <div className="absolute -top-6 right-8 hidden sm:block">
                <DoodleCurvedArrow className="w-8 h-8 text-white rotate-12" />
              </div>

              {/* iPhone Frame */}
              <div className="w-56 sm:w-64 aspect-[9/18.5] bg-black rounded-[36px] p-2.5 shadow-2xl border-4 border-[#d4f15d]/50 relative overflow-hidden">
                {/* Dynamic Island */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 w-20 h-4 bg-black rounded-full z-30" />
                
                {/* Feed Screen Image */}
                <div className="w-full h-full rounded-[26px] overflow-hidden bg-neutral-900">
                  <img
                    src={project.afterScreen}
                    alt={`${project.clientName} After`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            {/* Handwritten Text on Right */}
            <div className="hidden xl:flex flex-col items-center text-center max-w-[140px] pl-2">
              <span className="font-marker text-lg sm:text-xl leading-tight text-white transform rotate-3">
                Stronger Presence, <br />
                <span className="text-[#d4f15d]">Better Results!</span>
              </span>
              <DoodleBurst className="w-8 h-8 text-[#d4f15d] mt-2 rotate-45" />
            </div>

          </div>

        </div>

        {/* Bottom Half: RESULTS THAT MATTER (4 Stat Cards) + TOP PERFORMING CONTENT (3 Phones) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4">
          
          {/* Left: 4 Metric Stat Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center space-x-2 text-[#d4f15d]">
              <span className="font-sans text-xs font-bold uppercase tracking-widest border-b border-[#d4f15d] pb-0.5">
                RESULTS THAT MATTER
              </span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5 text-[#d4f15d]">
                <path d="M7 10l5 5 5-5" />
              </svg>
            </div>

            {/* 4 Cards Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-3 sm:gap-4">
              {project.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="bg-[#f4f0e6] text-[#071911] p-3.5 sm:p-4 flex flex-col items-center text-center justify-between shadow-xl min-h-[140px]"
                  style={{
                    clipPath: "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)"
                  }}
                >
                  {/* Icon */}
                  <div className="text-[#071911] mb-1">
                    {renderStatIcon(stat.icon)}
                  </div>

                  {/* Value */}
                  <div className="font-display text-3xl sm:text-4xl text-[#071911] leading-none my-1">
                    {stat.value}
                  </div>

                  {/* Label */}
                  <div className="font-sans text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-neutral-700 leading-tight">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: TOP PERFORMING CONTENT (3 Phones) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center space-x-2 text-white">
              <span className="font-sans text-xs font-bold uppercase tracking-widest text-[#d4f15d]">
                TOP PERFORMING CONTENT
              </span>
              <div className="w-12 h-[1px] bg-[#d4f15d]" />
            </div>

            {/* 3 Reels Phone Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 items-center">
              {project.topReels.map((reel, idx) => (
                <div key={idx} className="relative flex flex-col items-center group">
                  
                  {/* Yellow Post-It Views Badge */}
                  <div className="absolute -top-3 right-4 z-20 bg-[#d4f15d] text-[#071911] font-sans font-bold text-xs uppercase px-2.5 py-1 rounded-sm shadow-md transform rotate-2">
                    {reel.viewsLabel}
                  </div>

                  {/* Mini iPhone Screen */}
                  <div className="w-full max-w-[190px] aspect-[9/16] bg-black rounded-[28px] p-2 shadow-xl border-2 border-neutral-700 relative overflow-hidden group-hover:scale-105 transition-transform duration-300">
                    <div className="w-full h-full rounded-[20px] overflow-hidden bg-neutral-900 relative">
                      <img
                        src={reel.bgImg}
                        alt={reel.title}
                        className="w-full h-full object-cover"
                      />
                      
                      {/* Dark overlay with title */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-3">
                        <p className="font-sans text-[11px] font-medium text-white leading-snug line-clamp-2">
                          {reel.title}
                        </p>
                        <div className="flex items-center space-x-1 text-[#d4f15d] text-[10px] mt-1 font-bold">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                            <circle cx="12" cy="12" r="3" />
                          </svg>
                          <span>{reel.views}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Project Selector Navigation Bar (Cream Strip) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-6 pt-4">
        <div className="bg-[#f4f0e6] text-[#071911] px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
          
          {/* Project Title Indicator */}
          <div className="flex items-center space-x-3">
            <span className="font-display text-2xl sm:text-3xl text-[#071911]">
              {project.id}
            </span>
            <div className="w-[2px] h-6 bg-neutral-400" />
            <div>
              <span className="font-sans text-xs font-extrabold uppercase tracking-wider text-black block">
                {project.clientName}
              </span>
              <span className="font-sans text-[11px] text-neutral-600">
                {project.tagline}
              </span>
            </div>
          </div>

          {/* Dots Pagination */}
          <div className="flex items-center space-x-2.5">
            {portfolioProjects.map((p, idx) => (
              <button
                key={p.id}
                onClick={() => setCurrentProjectIndex(idx)}
                aria-label={`View project ${p.clientName}`}
                className={`w-3.5 h-3.5 rounded-full transition-all duration-300 ${
                  currentProjectIndex === idx
                    ? 'bg-[#071911] scale-125'
                    : 'border-2 border-[#071911] bg-transparent hover:bg-neutral-400'
                }`}
              />
            ))}
          </div>

          {/* Next / Prev Project Button */}
          <div className="flex items-center space-x-2">
            <button
              onClick={prevProject}
              aria-label="Previous project"
              className="p-2 rounded-full border border-neutral-400 hover:bg-neutral-200 text-[#071911] transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <button
              onClick={nextProject}
              className="bg-[#d4f15d] text-[#071911] px-5 py-2 font-sans font-bold text-xs uppercase tracking-wider flex items-center space-x-2 hover:bg-black hover:text-[#d4f15d] transition-all shadow-md"
              style={{
                clipPath: "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 0 100%)"
              }}
            >
              <span>NEXT PROJECT</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>

        </div>
      </div>

      {/* Striped Green Banner Footer */}
      {/* <StripedBanner /> */}

    </section>
  )
}

export default PortfolioSection
