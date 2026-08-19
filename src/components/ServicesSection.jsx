import React from 'react'
import { motion } from 'framer-motion'
import { servicesList } from '../data/websiteData'
import { ArrowUpRight, DoodleBurst } from './DoodleIcons'

export const ServicesSection = () => {
  const topServices = servicesList.slice(0, 4)
  const bottomServices = servicesList.slice(4, 6)

  // Service Category Icons
  const renderIcon = (type) => {
    switch (type) {
      case 'clapper':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="M7 4v4M12 4v4M17 4v4" />
            <polygon points="10 11 15 14 10 17 10 11" fill="currentColor" />
          </svg>
        )
      case 'monitor':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
            <rect x="2" y="3" width="20" height="14" rx="2" />
            <line x1="8" y1="21" x2="16" y2="21" />
            <line x1="12" y1="17" x2="12" y2="21" />
            <polygon points="10 8 15 10 10 12 10 8" fill="currentColor" />
          </svg>
        )
      case 'camera':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
            <circle cx="12" cy="13" r="4" />
          </svg>
        )
      case 'pen':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
            <path d="M12 19l7-7 3 3-7 7-3-3z" />
            <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
            <circle cx="12" cy="12" r="2" fill="currentColor" />
          </svg>
        )
      case 'code':
        return (
          <span className="font-mono font-bold text-sm leading-none">&lt;/&gt;</span>
        )
      case 'meta':
        return (
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
            <path d="M12 13.5c-1.8 0-3.2-1.4-3.2-3.2 0-1.7 1.4-3.2 3.2-3.2s3.2 1.4 3.2 3.2c0 1.7-1.4 3.2-3.2 3.2zm6.2-7.8C16.6 4.3 14.4 3.5 12 3.5s-4.6.8-6.2 2.2C3.6 7.4 2.5 9.8 2.5 12.5s1.1 5.1 3.3 6.8c1.6 1.4 3.8 2.2 6.2 2.2s4.6-.8 6.2-2.2c2.2-1.7 3.3-4.1 3.3-6.8s-1.1-5.1-3.3-6.8z" />
          </svg>
        )
      default:
        return null
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1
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
    <section id="services" className="relative bg-[#071911] text-white">

      {/* Main Content Area */}
      <div className="min-h-screen max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col justify-center pt-20 sm:pt-24 pb-10 sm:pb-12">

        {/* Header Row: Title & Subtitle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-8 pb-4 lg:pb-6 mb-6 lg:mb-3">

          {/* Section Heading with Burst */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative inline-block"
          >
            <h2 className="font-['Anton'] text-6xl sm:text-8xl md:text-9xl lg:text-[8rem] xl:text-[9.2rem] 2xl:text-[10rem] tracking-tight uppercase text-[#d4f15d] leading-[0.82] select-none">
              OUR SERVICES
            </h2>
            <motion.div
              animate={{ rotate: [12, 20, 12] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-8 hidden sm:block pointer-events-none"
            >
              <DoodleBurst className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
            </motion.div>
          </motion.div>

          {/* Subtitle with Arrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-md lg:max-w-xl lg:pb-2 flex flex-col items-start"
          >
            <p className="font-sans text-sm sm:text-base lg:text-[17px] xl:text-[18px] text-neutral-200 leading-[1.45]">
              From content that connects to campaigns that convert, we offer end-to-end creative and digital solutions to help your brand stand out and grow.
            </p>
            <ArrowUpRight className="w-6 h-6 sm:w-7 sm:h-7 text-[#d4f15d] mt-2" strokeWidth={2.5} />
          </motion.div>

        </div>

        {/* Top 4 Cards Grid with Staggered Entrance */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-4.5 lg:gap-5 mb-4 lg:mb-5"
        >
          {topServices.map((service, idx) => (
            <motion.div
              key={service.id}
              variants={cardVariants}
              whileHover={{ y: -7, scale: 1.02 }}
              transition={{ duration: 0.25 }}
              className="bg-[#f4f0e6] text-[#071911] p-4 sm:p-4.5 lg:p-5 flex flex-col justify-between shadow-xl relative group overflow-hidden cursor-pointer"
              style={{
                clipPath: "polygon(0 0, calc(100% - 28px) 0, 100% 28px, 100% 100%, 0 100%)"
              }}
            >

              {/* Card Top: Number & Icon */}
              <div>
                <div className="flex items-center justify-between pb-2">
                  <div className="flex flex-col">
                    <span className="font-['Anton'] text-lg sm:text-xl lg:text-2xl text-[#071911] leading-none">
                      {service.id}
                    </span>
                    <div className="w-6 h-[2px] bg-[#071911] mt-1" />
                  </div>

                  {/* Icon Circle in Lime */}
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#d4f15d] text-[#071911] flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                    {renderIcon(service.iconType)}
                  </div>
                </div>

                {/* Title & Subtitle */}
                <h3 className="font-['Anton'] text-xl sm:text-2xl lg:text-[23px] text-[#071911] leading-[0.92] uppercase mt-2">
                  {service.title}
                </h3>
                <p className="font-sans text-[11px] sm:text-xs italic font-medium text-neutral-600 mt-0.5">
                  {service.subtitle}
                </p>

                {/* Description */}
                <p className="font-sans text-xs sm:text-[13px] text-neutral-800 leading-relaxed mt-2">
                  {service.description}
                </p>
              </div>

              {/* Bottom Cutout Asset with Floating Bobbing */}
              <div className="relative mt-4 sm:mt-5 h-28 sm:h-32 lg:h-36 flex items-end -mx-4 -mb-4 sm:-mx-4.5 sm:-mb-4.5 lg:-mx-5 lg:-mb-5">
                {/* Yellow-Green irregular polygon */}
                <div
                  className="absolute left-0 bottom-0 w-[74%] h-full bg-[#d4f15d]"
                  style={{
                    clipPath: "polygon(0 32%, 100% 0%, 100% 100%, 0 100%)"
                  }}
                />

                {/* Product/Illustration cutout with subtle floating oscillation */}
                <motion.img
                  animate={{ y: [-3, 3, -3] }}
                  transition={{ duration: 3 + idx * 0.5, repeat: Infinity, ease: "easeInOut" }}
                  src={service.image}
                  alt={service.title}
                  className="relative z-10 w-[78%] h-full object-contain object-bottom transition-transform duration-300 group-hover:scale-108 pl-3"
                />

                {/* Corner Arrow */}
                <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-20 pointer-events-none">
                  <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6 text-[#071911] stroke-[2.5] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </div>

            </motion.div>
          ))}
        </motion.div>

        {/* Bottom 2 Wide Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-4.5 lg:gap-5"
        >

          {/* Card 05: Website Development */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -5, scale: 1.01 }}
            transition={{ duration: 0.25 }}
            className="lg:col-span-8 bg-[#f4f0e6] text-[#071911] p-3.5 sm:p-4 lg:p-4.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl group cursor-pointer"
            style={{
              clipPath: "polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 0 100%)"
            }}
          >
            <div className="flex items-start sm:items-center space-x-3.5">
              <span className="font-['Anton'] text-xl sm:text-2xl text-[#071911] underline underline-offset-4">
                05
              </span>
              <div>
                <h3 className="font-['Anton'] text-xl sm:text-2xl lg:text-3xl text-[#071911] leading-none uppercase">
                  {bottomServices[0].title}
                </h3>
                <p className="font-sans text-xs text-neutral-600 mt-0.5">
                  {bottomServices[0].subtitle}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3.5 max-w-sm">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#d4f15d] text-[#071911] flex items-center justify-center shrink-0 shadow-md group-hover:scale-110 transition-transform">
                {renderIcon(bottomServices[0].iconType)}
              </div>
              <p className="font-sans text-xs sm:text-[13px] text-neutral-800 leading-snug">
                {bottomServices[0].description}
              </p>
            </div>

            <div className="self-end sm:self-center">
              <ArrowUpRight className="w-5 h-5 text-[#071911] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform stroke-[2.5]" />
            </div>
          </motion.div>

          {/* Card 06: Meta Ads */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -5, scale: 1.01 }}
            transition={{ duration: 0.25 }}
            className="lg:col-span-4 bg-[#f4f0e6] text-[#071911] p-3.5 sm:p-4 lg:p-4.5 flex items-center justify-between gap-4 shadow-xl group cursor-pointer"
            style={{
              clipPath: "polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 0 100%)"
            }}
          >
            <div className="flex items-center space-x-3.5">
              <span className="font-['Anton'] text-xl sm:text-2xl text-[#071911] underline underline-offset-4">
                06
              </span>
              <div>
                <h3 className="font-['Anton'] text-xl sm:text-2xl lg:text-3xl text-[#071911] leading-none uppercase">
                  {bottomServices[1].title}
                </h3>
                <p className="font-sans text-xs text-neutral-600 mt-0.5">
                  {bottomServices[1].subtitle}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#d4f15d] text-[#071911] flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                {renderIcon(bottomServices[1].iconType)}
              </div>
              <ArrowUpRight className="w-5 h-5 text-[#071911] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform stroke-[2.5]" />
            </div>
          </motion.div>

        </motion.div>

      </div>

    </section>
  )
}

export default ServicesSection
