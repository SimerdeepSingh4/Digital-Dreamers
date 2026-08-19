import React from 'react'
import { motion } from 'framer-motion'
import { CircularBadge, DoodleBurst, ArrowUpRight } from './DoodleIcons'
import { pastClients } from '../data/websiteData'

export const PastClientsSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1
      }
    }
  }

  const logoCellVariants = {
    hidden: { opacity: 0, scale: 0.88, y: 15 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
    }
  }

  return (
    <section id="clients" className="relative min-h-screen bg-[#071911] text-white flex flex-col justify-between pt-12 sm:pt-16 lg:pt-20 overflow-hidden">
      
      {/* Top Header Row */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 w-full mb-4 sm:mb-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
          
          {/* Left: Huge Title */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            <h2 className="font-display text-7xl sm:text-8xl md:text-9xl lg:text-[8.8rem] xl:text-[9.8rem] leading-[0.92] tracking-tight uppercase text-[#d4f15d] select-none">
              PAST <br />
              CLIENTS
            </h2>
            <motion.div
              animate={{ rotate: [18, 26, 18], scale: [1, 1.05, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-1 sm:-top-2 right-4 sm:right-10 pointer-events-none"
            >
              <DoodleBurst className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
            </motion.div>
          </motion.div>

          {/* Center: Mission & Subtitle */}
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 flex flex-col space-y-3 sm:space-y-4 pb-1 sm:pb-2"
          >
            <div>
              <span className="font-sans text-xs font-bold uppercase tracking-widest text-[#d4f15d] border-b-2 border-[#d4f15d] pb-0.5 inline-block">
                TRUSTED BY BRANDS
              </span>
            </div>
            <p className="font-sans text-sm sm:text-base lg:text-[16px] text-neutral-300 leading-snug">
              From startups to established brands, we&apos;ve had the privilege of working with amazing people and businesses.
            </p>
            <div className="flex items-center space-x-3 pt-1">
              <ArrowUpRight className="w-8 h-8 text-[#d4f15d] stroke-[2.5]" />
              <p className="font-sans text-xs sm:text-sm font-bold uppercase tracking-wider text-white leading-tight">
                DIFFERENT BRANDS. <br />
                <span className="text-[#d4f15d]">ONE GOAL – GROWTH.</span>
              </p>
            </div>
          </motion.div>

          {/* Right: Circular Rotating Badge */}
          <div className="lg:col-span-3 flex justify-start lg:justify-end items-end pb-1 sm:pb-2">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            >
              <CircularBadge 
                text="STRONGER BRANDS • STRONGER TOGETHER • " 
                subIcon="globe"
                bgColor="bg-transparent"
                textColor="text-[#d4f15d]"
                className="w-28 h-28 sm:w-32 sm:h-32 lg:w-36 lg:h-36 shadow-none"
              />
            </motion.div>
          </div>

        </div>
      </div>

      {/* Main Clients Grid Card */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 w-full flex-1 pb-16 sm:pb-20 relative">
        
        {/* The Giant Cream Card Container with Top-Right and Bottom-Left Chamfers */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="bg-[#f4f0e6] text-[#071911] rounded-none shadow-2xl grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 relative overflow-hidden divide-x divide-y divide-[#071911]/15"
          style={{
            clipPath: "polygon(0 0, calc(100% - 44px) 0, 100% 44px, 100% 100%, 44px 100%, 0 calc(100% - 44px))"
          }}
        >
          {pastClients.map((client) => (
            <motion.div 
              key={client.id}
              variants={logoCellVariants}
              className="bg-[#f4f0e6] p-5 sm:p-7 md:p-8 flex flex-col items-center justify-center text-center transition-colors duration-300 min-h-[140px] sm:min-h-[160px] group cursor-pointer hover:bg-white"
            >
              <motion.img 
                loading="lazy"
                decoding="async"
                whileHover={{ scale: 1.12 }}
                transition={{ duration: 0.3 }}
                src={client.logoImg} 
                alt={client.name}
                className="max-h-16 sm:max-h-20 w-auto max-w-[85%] object-contain filter contrast-110"
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Floating Bottom Badge: "And Many More... ↗" */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="absolute bottom-9 sm:bottom-11 left-8 sm:left-12 z-20"
        >
          <motion.div 
            whileHover={{ rotate: 0, scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            className="bg-[#0b2419] text-[#d4f15d] px-6 sm:px-8 py-3 shadow-xl border border-[#d4f15d]/40 flex items-center space-x-3 transform -rotate-3 transition-all duration-300 cursor-pointer"
            style={{
              clipPath: "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))"
            }}
          >
            <span className="font-hand font-bold text-lg sm:text-xl text-[#d4f15d]">
              And Many More...
            </span>
            <ArrowUpRight className="w-5 h-5 text-[#d4f15d] stroke-[2.5]" />
          </motion.div>
        </motion.div>

      </div>

    </section>
  )
}

export default PastClientsSection
