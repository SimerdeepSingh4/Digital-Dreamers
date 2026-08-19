import React from 'react'
import { motion } from 'framer-motion'
import { testimonials } from '../data/websiteData'
import { CircularBadge, DesignArrow, DoodleBurst, DoodleStar, LargeQuoteMarks, DoodleCurvedArrow, ScribbleCircle } from './DoodleIcons'

export const TestimonialsSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.15
      }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  }

  return (
    <section id="testimonials" className="relative min-h-screen bg-[#071911] text-white flex flex-col justify-between pt-16 sm:pt-20 overflow-hidden">

      {/* Top Header Row: Title, Hero Quote, Stats, Badge */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 w-full pt-4 pb-8 border-b border-neutral-800/80">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 lg:gap-10 xl:gap-14 w-full">

          {/* Left Title Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-auto shrink-0 relative"
          >
            <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl xl:text-[8rem] 2xl:text-[9rem] leading-[0.98] tracking-[-0.03em] uppercase select-none relative inline-block">
              <span className="relative inline-block text-[#f4f0e6]">
                CLIENT
                {/* White Decorative Burst */}
                <motion.span
                  animate={{ rotate: [24, 34, 24] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-3.5 -right-6 sm:-top-5 sm:-right-8 lg:-top-6 lg:-right-10 pointer-events-none"
                >
                  <DoodleBurst className="w-6 h-6 sm:w-8 sm:h-8 lg:w-9 lg:h-9 text-[#f4f0e6]" />
                </motion.span>
              </span>
              <span className="block text-[#d4f15d]">PERSPECTIVE</span>
            </h2>

            <div className="mt-4 sm:mt-5 flex items-center gap-3 max-w-md">
              <DesignArrow className="w-5 h-5 sm:w-6 sm:h-6 text-[#d4f15d] shrink-0" />
              <p className="font-sans text-xs sm:text-sm lg:text-base text-neutral-300">
                Real stories. Real results. Real partnerships.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Quote + Badge & Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:flex-1 flex flex-col justify-between space-y-6 sm:space-y-8 lg:pl-6 xl:pl-10"
          >

            {/* Top Row: Quote Block + Vertical Divider + Circular Badge */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 w-full">

              {/* Quote Block */}
              <div className="flex items-start gap-2 sm:gap-3 flex-1">
                <span className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#d4f15d] leading-none select-none -mt-2">
                  “
                </span>
                <p className="font-sans text-sm sm:text-base lg:text-lg text-white font-medium leading-snug">
                  Our clients&apos; success <br className="hidden sm:block" />
                  is a reflection of our <br className="hidden sm:block" />
                  dedication and passion.
                </p>
                <span className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#d4f15d] leading-none select-none self-end -mb-2 ml-1">
                  ”
                </span>
              </div>

              {/* Vertical Divider */}
              <div className="hidden lg:block w-px h-16 bg-[#d4f15d]/40 mx-2 xl:mx-6 shrink-0" />

              {/* Circular Badge */}
              <div className="shrink-0 self-center sm:self-auto">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <CircularBadge
                    text="STRONGER BRANDS • STRONGER TOGETHER • "
                    subIcon="globe"
                    bgColor="bg-transparent"
                    textColor="text-[#d4f15d]"
                    className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 drop-shadow-lg"
                  />
                </motion.div>
              </div>

            </div>

            {/* Bottom Stats Row with Vertical Divider Lines */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-0 pt-6 border-t border-neutral-800/80 w-full">
              {/* Stat 1 */}
              <div className="flex flex-col sm:pr-4 lg:pr-6">
                <span className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#d4f15d] leading-none font-black tracking-tight">
                  75+
                </span>
                <span className="font-sans text-[11px] sm:text-xs text-neutral-300 mt-1.5 font-medium whitespace-nowrap">
                  Happy Clients
                </span>
              </div>

              {/* Stat 2 */}
              <div className="flex flex-col sm:border-l sm:border-[#d4f15d]/40 sm:px-4 lg:px-6">
                <span className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#d4f15d] leading-none font-black tracking-tight">
                  10M+
                </span>
                <span className="font-sans text-[11px] sm:text-xs text-neutral-300 mt-1.5 font-medium whitespace-nowrap">
                  People Reached
                </span>
              </div>

              {/* Stat 3 */}
              <div className="flex flex-col sm:border-l sm:border-[#d4f15d]/40 sm:px-4 lg:px-6">
                <span className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#d4f15d] leading-none font-black tracking-tight">
                  3500+
                </span>
                <span className="font-sans text-[11px] sm:text-xs text-neutral-300 mt-1.5 font-medium whitespace-nowrap">
                  Content Pieces Created
                </span>
              </div>

              {/* Stat 4 */}
              <div className="flex flex-col sm:border-l sm:border-[#d4f15d]/40 sm:pl-4 lg:pl-6">
                <span className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#d4f15d] leading-none font-black tracking-tight">
                  10+
                </span>
                <span className="font-sans text-[11px] sm:text-xs text-neutral-300 mt-1.5 font-medium whitespace-nowrap">
                  Countries Served
                </span>
              </div>
            </div>

          </motion.div>

        </div>
      </div>

      {/* 5 Testimonial Cards Row */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 w-full flex-1 py-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5"
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.id}
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.25 }}
              className="bg-[#f4f0e6] text-[#071911] p-5 sm:p-6 flex flex-col justify-between shadow-2xl relative group cursor-pointer"
              style={{
                clipPath: "polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 0 100%)"
              }}
            >

              {/* Card Header: Stars & Quote Icon */}
              <div>
                <div className="flex items-center justify-between pb-3">
                  {/* 5 Stars */}
                  <div className="flex items-center space-x-0.5 text-black">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                    ))}
                  </div>

                  <LargeQuoteMarks className="w-6 h-6 text-[#071911] opacity-70" />
                </div>

                {/* Highlight Title */}
                <h3 className="font-display text-xl sm:text-2xl text-[#071911] leading-tight uppercase font-black">
                  {t.highlight}
                </h3>

                {/* Quote Text */}
                <p className="font-sans text-xs sm:text-[13px] text-neutral-800 leading-relaxed mt-2.5 font-medium">
                  {t.text}
                </p>
              </div>

              {/* Card Footer: Client Info */}
              <div className="flex items-center space-x-3 pt-5 mt-4 border-t border-neutral-300">
                <div className="w-9 h-9 rounded-full bg-[#071911] text-[#d4f15d] flex items-center justify-center font-serif text-xs font-bold shrink-0">
                  {t.logoLetter}
                </div>

                <div className="overflow-hidden">
                  <h4 className="font-display text-base text-[#071911] leading-none truncate uppercase">
                    {t.client}
                  </h4>
                  <p className="font-sans text-[11px] text-neutral-600 font-semibold truncate mt-0.5">
                    {t.industry}
                  </p>
                </div>
              </div>

            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Bottom Row: Journey Note, Relationship Pledge, Outline "THANK YOU!" */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 w-full pb-8 pt-2">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">

          {/* Left: Journey Hand-drawn Scribble Badge */}
          <div className="relative flex items-center">
            <motion.div
              whileHover={{ scale: 1.05, rotate: -5 }}
              className="relative inline-flex items-center justify-center px-6 py-5 sm:px-8 sm:py-6 max-w-[300px] sm:max-w-[360px] md:max-w-[380px] rotate-[-10deg] my-2 sm:my-0 cursor-pointer"
            >
              <ScribbleCircle className="absolute inset-0 w-full h-full text-[#d4f15d] scale-[1.3] pointer-events-none" />
              <div className="relative z-10 text-center">
                <p className="font-marker text-xs sm:text-sm lg:text-base text-[#d4f15d] uppercase leading-tight tracking-wide">
                  THANK YOU FOR BEING <br />
                  PART OF OUR JOURNEY!
                </p>
              </div>
              <div className="absolute -bottom-2 -left-2 sm:-bottom-1 sm:-left-1 text-[#d4f15d]">
                <DoodleStar className="w-8 h-8 sm:w-10 sm:h-10 rotate-[-12deg]" />
              </div>
              <div className="absolute -top-5 -right-12 hidden sm:block pl-3 shrink-0">
                <DoodleCurvedArrow className="w-12 h-16 lg:w-20 lg:h-20 text-[#d4f15d] -rotate-20 -scale-x-100" />
              </div>
            </motion.div>
          </div>

          {/* Center: Long-term relationships */}
          <div className="text-center lg:text-left relative">
            <motion.div
              animate={{ rotate: [30, 40, 30] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-5 right-4 sm:right-6 lg:right-5 pointer-events-none"
            >
              <DoodleBurst className="w-8 h-8 sm:w-10 sm:h-10 text-[#f4f0e6]" />
            </motion.div>
            <p className="font-sans text-sm sm:text-base text-neutral-300">
              We don&apos;t just deliver services, <br />
              <span className="font-bold text-[#d4f15d]">we build long-term relationships.</span>
            </p>
          </div>

          {/* Right: Giant Outline Typography "THANK YOU!" */}
          <div className="select-none">
            <span
              className="font-display text-5xl sm:text-7xl md:text-8xl tracking-tight uppercase"
              style={{
                WebkitTextStroke: "2px #1c3628",
                color: "transparent",
              }}
            >
              THANK YOU!
            </span>
          </div>

        </div>
      </div>

    </section>
  )
}

export default TestimonialsSection
