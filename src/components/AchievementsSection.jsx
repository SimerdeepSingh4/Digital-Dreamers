import React from 'react'
import { motion } from 'framer-motion'
import { achievementVideos, achievementStats } from '../data/websiteData'
import { DesignArrow, DoodleBurst, DoodleStar, ScribbleCircle } from './DoodleIcons'

export const AchievementsSection = () => {
  const renderStatIcon = (type) => {
    switch (type) {
      case 'eye':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="#071911" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 sm:w-7 sm:h-7">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        )
      case 'play':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="#071911" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 sm:w-7 sm:h-7">
            <polygon points="6 4 20 12 6 20 6 4" />
          </svg>
        )
      case 'heart':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="#071911" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 sm:w-7 sm:h-7">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        )
      case 'globe':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="#071911" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 sm:w-7 sm:h-7">
            <circle cx="12" cy="12" r="10" />
            <line x1="2" y1="12" x2="22" y2="12" />
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
          </svg>
        )
      default:
        return null
    }
  }

  const fannedContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.15
      }
    }
  }

  const phoneVariants = {
    hidden: { opacity: 0, y: 35, scale: 0.92 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] }
    }
  }

  return (
    <section id="achievements" className="relative min-h-screen bg-[#071911] text-white flex flex-col justify-between pt-14 sm:pt-18 overflow-hidden">
      
      {/* Main Row: Left Headline + Right 5 Fanned Phones Visual & Journey Badge */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 w-full flex-1 py-4 sm:py-6 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 xl:gap-8 items-center">
          
          {/* Left Column (Headline & Subtext) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 xl:col-span-5 flex flex-col items-start justify-center relative z-20"
          >
            <h2 className="font-display text-5xl sm:text-7xl lg:text-[4.5rem] xl:text-[5.5rem] 2xl:text-[6.8rem] leading-[0.92] tracking-[-0.03em] uppercase select-none relative inline-block">
              <span className="relative inline-block text-[#f4f0e6]">
                CROSSED
                {/* White Decorative Burst */}
                <motion.span 
                  animate={{ rotate: [24, 32, 24] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-3.5 -right-6 sm:-top-5 sm:-right-8 lg:-top-6 lg:-right-8 pointer-events-none"
                >
                  <DoodleBurst className="w-6 h-6 sm:w-8 sm:h-8 text-[#f4f0e6]" />
                </motion.span>
              </span>
              <span className="block text-[#d4f15d]">1 MILLION+</span>
              <span className="block text-[#f4f0e6]">VIEWS</span>
            </h2>

            <div className="mt-6 flex items-start space-x-3 max-w-sm">
              <DesignArrow className="w-7 h-7 text-[#d4f15d] shrink-0" />
              <p className="font-sans text-neutral-300 text-sm sm:text-base leading-relaxed">
                Creating content that connects, engages, and delivers results that matter.
              </p>
            </div>
          </motion.div>

          {/* Right Column: 5 Fanned Phones Visual on Lime Hexagon Backdrop + Journey Badge */}
          <div className="lg:col-span-7 xl:col-span-7 relative flex flex-col items-center justify-center pt-6 pb-2 sm:py-4">
            
            {/* Floating Journey Badge in Top-Right Corner */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, rotate: -15 }}
              whileInView={{ opacity: 1, scale: 1, rotate: -8 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="self-end mr-2 sm:mr-6 mb-[-14px] sm:mb-[-20px] z-30"
            >
              <div className="relative inline-flex items-center justify-center px-4 py-3 sm:px-6 sm:py-4 max-w-[220px] sm:max-w-[260px] md:max-w-[290px]">
                <ScribbleCircle className="absolute inset-0 w-full h-full text-[#d4f15d] scale-[1.25] pointer-events-none" />
                <div className="relative z-10 text-center">
                  <p className="font-marker text-[11px] sm:text-xs md:text-sm text-[#d4f15d] uppercase leading-tight tracking-wide">
                    THANK YOU FOR BEING <br />
                    PART OF OUR JOURNEY!
                  </p>
                </div>
                <div className="absolute -bottom-1 -left-2 text-[#d4f15d]">
                  <DoodleStar className="w-6 h-6 sm:w-8 sm:h-8 rotate-[-12deg]" />
                </div>
              </div>
            </motion.div>

            {/* Yellow / Lime Polygon Backdrop */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 0.95, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="absolute w-[98%] sm:w-[94%] h-[78%] sm:h-[84%] bg-[#d4f15d] rounded-2xl sm:rounded-3xl shadow-2xl top-[18%] left-[1%] sm:left-[3%]"
              style={{
                clipPath: "polygon(12% 0%, 88% 0%, 100% 80%, 86% 100%, 14% 100%, 0% 80%)"
              }}
            />

            {/* 5 Fanned Phones Arc */}
            <motion.div 
              variants={fannedContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="relative z-20 w-full flex items-end justify-center gap-1.5 sm:gap-2.5 md:gap-3 lg:gap-3.5 px-1 py-4 overflow-x-auto sm:overflow-visible"
            >
              {achievementVideos.map((video, idx) => {
                const transforms = [
                  "sm:-rotate-12 sm:translate-y-4 hover:rotate-0 hover:-translate-y-2 z-10",
                  "sm:-rotate-6 sm:translate-y-2 hover:rotate-0 hover:-translate-y-2 z-15",
                  "sm:rotate-0 sm:-translate-y-3 hover:-translate-y-5 scale-105 sm:scale-110 z-20",
                  "sm:rotate-6 sm:translate-y-2 hover:rotate-0 hover:-translate-y-2 z-15",
                  "sm:rotate-12 sm:translate-y-4 hover:rotate-0 hover:-translate-y-2 z-10"
                ]

                return (
                  <motion.div
                    key={video.id}
                    variants={phoneVariants}
                    whileHover={{ scale: 1.1, y: -6, zIndex: 40 }}
                    className={`w-28 sm:w-34 md:w-38 lg:w-36 xl:w-42 shrink-0 aspect-[9/18] bg-black rounded-[20px] sm:rounded-[26px] md:rounded-[30px] p-1.5 sm:p-2 shadow-2xl border-2 sm:border-3 border-neutral-800 transition-transform duration-300 cursor-pointer ${transforms[idx]}`}
                  >
                    <div className="w-full h-full rounded-[15px] sm:rounded-[20px] md:rounded-[24px] overflow-hidden bg-neutral-900 relative flex flex-col justify-between p-2 sm:p-3 text-white">
                      <img
                        loading="lazy"
                        decoding="async"
                        src={video.img}
                        alt={video.title}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/40 pointer-events-none" />

                      {/* Top Notch & Header */}
                      <div className="relative z-10 flex items-center justify-between text-[8px] sm:text-[9px] text-white/80 pt-0.5 sm:pt-1">
                        <span>11:11</span>
                        <span>...</span>
                      </div>

                      {/* Bottom Caption & Views */}
                      <div className="relative z-10">
                        <p className="font-serif text-[9px] sm:text-[10px] md:text-[11px] font-medium text-white leading-tight drop-shadow-md line-clamp-2">
                          {video.title}
                        </p>
                        <div className="flex items-center space-x-1 text-[#d4f15d] font-bold text-[10px] sm:text-xs mt-1">
                          <span>▷</span>
                          <span>{video.views}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>

          </div>

        </div>
      </div>

      {/* Bottom 4 Stat Items Card (4-Corner Chamfered Container) */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 w-full pb-8 pt-4">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#f4f0e6] text-[#071911] px-6 py-6 sm:px-10 sm:py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 shadow-2xl items-center"
          style={{
            clipPath: "polygon(32px 0, calc(100% - 32px) 0, 100% 32px, 100% calc(100% - 32px), calc(100% - 32px) 100%, 32px 100%, 0 calc(100% - 32px), 0 32px)"
          }}
        >
          {achievementStats.map((stat, idx) => (
            <motion.div 
              key={idx} 
              whileHover={{ scale: 1.03 }}
              className={`flex items-center space-x-4 sm:space-x-5 cursor-pointer ${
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
            </motion.div>
          ))}
        </motion.div>
      </div>

    </section>
  )
}

export default AchievementsSection
