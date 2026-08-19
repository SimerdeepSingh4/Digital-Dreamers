import React from 'react'
import { achievementVideos, achievementStats } from '../data/websiteData'
import { DesignArrow, DoodleBurst, DoodleStar, DoodleSpark, ScribbleCircle, DoodleDashes } from './DoodleIcons'
import StripedBanner from './StripedBanner'

export const AchievementsSection = () => {
  const renderStatIcon = (type) => {
    switch (type) {
      case 'eye':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 sm:w-7 sm:h-7">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        )
      case 'play':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 sm:w-7 sm:h-7">
            <polygon points="6 4 20 12 6 20 6 4" />
          </svg>
        )
      case 'heart':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 sm:w-7 sm:h-7">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        )
      case 'globe':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 sm:w-7 sm:h-7">
            <circle cx="12" cy="12" r="10" />
            <line x1="2" y1="12" x2="22" y2="12" />
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
          </svg>
        )
      default:
        return null
    }
  }

  return (
    <section id="achievements" className="relative min-h-screen bg-[#071911] text-white flex flex-col justify-between pt-16 sm:pt-20 overflow-hidden">
      
      {/* Top Header Row */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 w-full">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6">
          
          {/* Left Title & Subtext */}
          <div className="relative">
            <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl xl:text-[8rem] 2xl:text-[9rem] leading-[0.96] tracking-[-0.03em] uppercase select-none relative inline-block">
              <span className="relative inline-block text-[#f4f0e6]">
                CROSSED
                {/* White Decorative Burst */}
                <span className="absolute -top-3.5 -right-6 sm:-top-5 sm:-right-8 lg:-top-6 lg:-right-10 pointer-events-none">
                  <DoodleBurst className="w-6 h-6 sm:w-8 sm:h-8 lg:w-9 lg:h-9 text-[#f4f0e6] rotate-[24deg]" />
                </span>
              </span>
              <span className="block text-[#d4f15d]">1 MILLION+</span>
              <span className="block text-[#f4f0e6]">VIEWS</span>
            </h2>

            <div className="mt-6 flex items-start space-x-3 max-w-lg">
              <DesignArrow className="w-8 h-8 text-[#d4f15d] shrink-0" />
              <p className="font-sans text-neutral-300 text-sm sm:text-base leading-relaxed">
                Creating content that connects, engages, and delivers results that matter.
              </p>
            </div>
          </div>

          {/* Right: Journey Hand-drawn Scribble Badge */}
          <div className="pt-2">
            <div className="relative inline-flex items-center justify-center px-6 py-5 sm:px-8 sm:py-6 max-w-[300px] sm:max-w-[360px] md:max-w-[380px] rotate-[-10deg] my-2 sm:my-0">
              <ScribbleCircle className="absolute inset-0 w-full h-full text-[#d4f15d] scale-[1.25] pointer-events-none" />
              <div className="relative z-10 text-center">
                <p className="font-marker text-xs sm:text-sm lg:text-base text-[#d4f15d] uppercase leading-tight tracking-wide">
                  THANK YOU FOR BEING <br />
                  PART OF OUR JOURNEY!
                </p>
              </div>
              <div className="absolute -bottom-2 -left-2 sm:-bottom-1 sm:-left-1 text-[#d4f15d]">
                <DoodleStar className="w-8 h-8 sm:w-10 sm:h-10 rotate-[-12deg]" />
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Center 5 Fanned Phones Visual */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 w-full flex-1 py-8 relative flex items-center justify-center">
        
        {/* Yellow Polygon Background */}
        <div 
          className="absolute w-[92%] max-w-5xl h-[80%] bg-[#d4f15d] rounded-3xl shadow-2xl opacity-95"
          style={{
            clipPath: "polygon(10% 0%, 90% 0%, 100% 85%, 85% 100%, 15% 100%, 0% 85%)"
          }}
        />

        {/* Fanned 5 Phones Grid / Flex */}
        <div className="relative z-10 w-full max-w-5xl flex items-end justify-center gap-2 sm:gap-4 md:gap-6 px-2 py-6 overflow-x-auto sm:overflow-visible">
          {achievementVideos.map((video, idx) => {
            // Perspective transform styling for the fanned arc
            const transforms = [
              "sm:-rotate-12 sm:translate-y-6 hover:rotate-0 hover:-translate-y-2",
              "sm:-rotate-6 sm:translate-y-3 hover:rotate-0 hover:-translate-y-2",
              "sm:rotate-0 sm:-translate-y-4 hover:-translate-y-6 scale-105 sm:scale-110 z-20",
              "sm:rotate-6 sm:translate-y-3 hover:rotate-0 hover:-translate-y-2",
              "sm:rotate-12 sm:translate-y-6 hover:rotate-0 hover:-translate-y-2"
            ]

            return (
              <div
                key={video.id}
                className={`w-36 sm:w-44 md:w-52 shrink-0 aspect-[9/18] bg-black rounded-[28px] sm:rounded-[36px] p-2 sm:p-2.5 shadow-2xl border-2 sm:border-4 border-neutral-800 transition-all duration-500 cursor-pointer ${transforms[idx]}`}
              >
                <div className="w-full h-full rounded-[20px] sm:rounded-[28px] overflow-hidden bg-neutral-900 relative">
                  
                  {/* Video Thumbnail */}
                  <img
                    src={video.img}
                    alt={video.title}
                    className="w-full h-full object-cover"
                  />

                  {/* Dynamic Island Header */}
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-14 h-3 bg-black rounded-full" />
                  
                  {/* Video Info Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex flex-col justify-between p-3">
                    {/* Top Icons */}
                    <div className="flex items-center justify-between text-[10px] text-white/80 pt-1">
                      <span>11:11</span>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3">
                        <path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                      </svg>
                    </div>

                    {/* Bottom Caption & Views */}
                    <div>
                      <p className="font-sans text-[11px] sm:text-xs font-semibold text-white leading-tight drop-shadow-md">
                        {video.title}
                      </p>
                      
                      <div className="flex items-center space-x-1 text-[#d4f15d] font-bold text-xs sm:text-sm mt-1.5">
                        <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
                          <polygon points="5 3 19 12 5 21 5 3" />
                        </svg>
                        <span>{video.views}</span>
                      </div>
                    </div>

                  </div>

                </div>
              </div>
            )
          })}
        </div>

      </div>

      {/* Bottom 4 Stat Items Card (4-Corner Chamfered Container) */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 w-full pb-8 pt-4">
        <div 
          className="bg-[#f4f0e6] text-[#071911] px-6 py-6 sm:px-10 sm:py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 shadow-2xl items-center"
          style={{
            clipPath: "polygon(32px 0, calc(100% - 32px) 0, 100% 32px, 100% calc(100% - 32px), calc(100% - 32px) 100%, 32px 100%, 0 calc(100% - 32px), 0 32px)"
          }}
        >
          {achievementStats.map((stat, idx) => (
            <div 
              key={idx} 
              className={`flex items-center space-x-4 sm:space-x-5 ${
                idx > 0 ? 'lg:border-l lg:border-[#d4f15d]/60 lg:pl-6 xl:pl-8' : ''
              }`}
            >
              {/* Lime Icon Circle */}
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#d4f15d] text-[#071911] flex items-center justify-center shrink-0 shadow-md">
                {renderStatIcon(stat.icon)}
              </div>

              {/* Number & Label */}
              <div className="flex flex-col">
                <div className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] text-[#071911] leading-none font-black tracking-tight">
                  {stat.number}
                </div>
                <div className="w-10 sm:w-14 h-[2px] bg-[#d4f15d] mt-1.5 mb-1" />
                <div className="font-sans text-xs sm:text-[13px] font-medium text-neutral-800 tracking-wide">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Striped Green Banner Footer */}
      {/* <StripedBanner /> */}

    </section>
  )
}

export default AchievementsSection
