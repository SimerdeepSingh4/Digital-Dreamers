import React from 'react'
import { motion } from 'framer-motion'
import { teamMembers } from '../data/websiteData'
import {
  DesignArrow,
  ArrowUpRight,
  CircularBadge,
  DoodleBurst,
  DoodleCurvedArrow,
} from './DoodleIcons'

export const HeroSection = ({ lenis }) => {
  const handleNavClick = (e, targetId) => {
    e.preventDefault()
    if (lenis) {
      lenis.scrollTo(targetId, { duration: 1.3 })
    } else {
      const el = document.querySelector(targetId)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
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

  const titleLineVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
    }
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen lg:h-screen lg:max-h-screen overflow-hidden bg-[#071911] text-white flex flex-col justify-between pt-16 sm:pt-20 pb-6 lg:pb-0"
    >
      {/* Main hero — 50/50 poster layout */}
      <div className="mx-auto flex flex-1 w-full max-w-[1536px] items-center px-4 sm:px-8 lg:px-10 py-4 lg:py-2">
        <div className="grid w-full grid-cols-1 items-center lg:grid-cols-12 gap-8 lg:gap-4">

          {/* LEFT — large condensed editorial headline */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="relative z-30 flex flex-col justify-center lg:col-span-6"
          >
            <h1 className="font-display text-[clamp(2.55rem,7vw,7rem)] font-black uppercase leading-[1.05] text-[#d4f15d]">
              <motion.span variants={titleLineVariants} className="block whitespace-nowrap">
                WE DON&apos;T JUST
              </motion.span>

              <motion.span variants={titleLineVariants} className="block whitespace-nowrap">
                CREATE CONTENT,
              </motion.span>

              <motion.span variants={titleLineVariants} className="block whitespace-nowrap">
                WE BUILD <span className="text-[#82dc52]">DIGITAL</span>
              </motion.span>

              <motion.span variants={titleLineVariants} className="block whitespace-nowrap text-[#82dc52]">
                DREAMS.
              </motion.span>
            </h1>

            {/* Description */}
            <motion.div
              variants={titleLineVariants}
              className="mt-3.5 sm:mt-5 flex max-w-[500px] items-start gap-3 sm:gap-3.5"
            >
              <DesignArrow
                className="mt-0.5 h-7 w-7 sm:h-9 sm:w-9 shrink-0 text-[#d4f15d]"
              />

              <p className="font-sans text-xs leading-[1.42] text-neutral-200 sm:text-sm lg:text-[15px]">
                A creative marketing agency helping brands stand out,
                connect deeper, and grow faster in the digital world.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={titleLineVariants}
              className="mt-4 sm:mt-6 flex flex-row flex-wrap gap-2.5 sm:gap-4"
            >
              <motion.a
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                href="#work"
                onClick={(e) => handleNavClick(e, '#work')}
                className="group flex-1 sm:flex-none inline-flex min-h-11 sm:min-h-12 items-center justify-center gap-2.5 sm:gap-3.5 bg-[#d4f15d] px-4 sm:px-6 py-2.5 sm:py-3 font-sans text-[11px] sm:text-xs font-extrabold uppercase tracking-wide text-[#071911] transition-colors hover:bg-white sm:min-w-[200px] cursor-pointer"
              >
                <span>SEE OUR WORK</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </motion.a>

              <motion.a
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                href="#services"
                onClick={(e) => handleNavClick(e, '#services')}
                className="group flex-1 sm:flex-none inline-flex min-h-11 sm:min-h-12 items-center justify-center gap-2.5 sm:gap-3.5 border border-[#d4f15d] bg-transparent px-4 sm:px-6 py-2.5 sm:py-3 font-sans text-[11px] sm:text-xs font-extrabold uppercase tracking-wide text-[#d4f15d] transition-colors hover:bg-[#d4f15d] hover:text-[#071911] sm:min-w-[200px] cursor-pointer"
              >
                <span>EXPLORE SERVICES</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* RIGHT — responsive overlapping cut-out collage */}
          <div className="relative z-10 mt-4 sm:mt-6 lg:mt-0 w-full flex justify-center lg:justify-end lg:col-span-6">
            <div className="relative w-full max-w-[370px] sm:max-w-[440px] md:max-w-[480px] lg:max-w-[580px] xl:max-w-[620px] aspect-[4/4.5] select-none">

              {/* Lime irregular poster shape */}
              <div
                className="absolute left-[4%] top-[22%] h-[68%] w-[92%] bg-[#d4f15d]"
                style={{
                  clipPath:
                    'polygon(25% 0%, 88% 10%, 100% 15%, 95% 70%, 87% 91%, 24% 84%, 8% 55%, 8% 35%)',
                  transform: 'rotate(1.5deg)',
                }}
              />

              {/* Doodles with gentle floating animation */}
              <motion.div
                animate={{ rotate: [28, 34, 28] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute right-[10%] top-[10%] z-50 pointer-events-none"
              >
                <DoodleBurst className="h-8 w-8 sm:h-10 sm:w-10 text-white" />
              </motion.div>

              <motion.div
                animate={{ rotate: [-45, -39, -45] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-[20%] top-[10%] z-50 pointer-events-none"
              >
                <DoodleBurst className="h-7 w-7 sm:h-9 sm:w-9 text-white" />
              </motion.div>

              <motion.div
                animate={{ rotate: [50, 56, 50] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute right-[1%] bottom-[35%] z-50 pointer-events-none"
              >
                <DoodleBurst className="h-7 w-7 sm:h-9 sm:w-9 text-white" />
              </motion.div>

              <motion.div
                animate={{ y: [-2, 2, -2] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-[20%] left-[5%] z-50 pointer-events-none"
              >
                <DoodleCurvedArrow className="h-16 w-16 sm:h-22 sm:w-22 rotate-[55deg] text-white" />
              </motion.div>

              {/* =======================================================
                  BACK ROW PORTRAITS
              ======================================================== */}

              {/* Sagrika (Top Left) */}
              <img
                src={teamMembers[0].image}
                alt={teamMembers[0].name}
                className="absolute -top-[10%] left-[2%] z-10 h-[64%] w-auto object-contain object-top scale-[1.4] origin-top grayscale contrast-[1.25] drop-shadow-[0_0_2px_rgba(255,255,255,0.7)] drop-shadow-[0_12px_18px_rgba(0,0,0,0.5)] transition-transform duration-500 hover:scale-[1.42]"
              />

              {/* Bharti (Top Center) */}
              <img
                src={teamMembers[1].image}
                alt={teamMembers[1].name}
                className="absolute -top-[15%] left-[48%] z-10 h-[86%] w-auto object-contain object-top scale-[1.4] origin-top grayscale contrast-[1.25] drop-shadow-[0_0_2px_rgba(255,255,255,0.7)] drop-shadow-[0_12px_18px_rgba(0,0,0,0.5)] transition-transform duration-500 hover:scale-[1.42]"
              />

              {/* Rohit (Top Right) */}
              <img
                src={teamMembers[2].image}
                alt={teamMembers[2].name}
                className="absolute top-[10%] right-[-1%] z-10 h-[64%] w-auto object-contain grayscale contrast-[1.25] drop-shadow-[0_0_2px_rgba(255,255,255,0.7)] drop-shadow-[0_12px_18px_rgba(0,0,0,0.5)] transition-transform duration-500 hover:scale-[1.03]"
              />

              {/* =======================================================
                  FRONT ROW PORTRAITS
              ======================================================== */}

              {/* Paul (Bottom Left) */}
              <img
                src={teamMembers[3].image}
                alt={teamMembers[3].name}
                className="absolute bottom-[15%] left-[18%] z-20 h-[45%] w-auto object-contain object-bottom grayscale contrast-[1.25] drop-shadow-[0_0_2px_rgba(255,255,255,0.7)] drop-shadow-[0_16px_24px_rgba(0,0,0,0.6)] transition-transform duration-500 hover:scale-[1.03]"
              />

              {/* Aditya (Bottom Center) */}
              <img
                src={teamMembers[4].image}
                alt={teamMembers[4].name}
                className="absolute bottom-[14%] left-[37%] z-30 h-[45%] w-auto object-contain object-bottom grayscale contrast-[1.25] drop-shadow-[0_0_2px_rgba(255,255,255,0.7)] drop-shadow-[0_16px_24px_rgba(0,0,0,0.6)] transition-transform duration-500 hover:scale-[1.03]"
              />

              {/* Rishab (Bottom Right) */}
              <img
                src={teamMembers[5].image}
                alt={teamMembers[5].name}
                className="absolute bottom-[15%] right-[-5%] z-20 h-[60%] scale-[1.03] w-auto object-contain object-bottom grayscale contrast-[1.25] drop-shadow-[0_0_2px_rgba(255,255,255,0.7)] drop-shadow-[0_16px_24px_rgba(0,0,0,0.6)] transition-transform duration-500 hover:scale-[1.03]"
              />

              {/* Circular stamp with continuous gentle rotation */}
              <div className="absolute bottom-[12%] sm:bottom-[12%] left-[36%] sm:left-[40%] z-40 -translate-x-1/2">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <CircularBadge
                    text="CREATIVE MINDS • REAL RESULT • "
                    subIcon="globe"
                    bgColor="bg-[#d4f15d]"
                    textColor="text-[#071911]"
                    className="h-16 w-16 sm:h-24 sm:w-24 lg:h-28 lg:w-28 shadow-xl"
                  />
                </motion.div>
              </div>

              {/* Paper tag */}
              <motion.div
                whileHover={{ rotate: 0, scale: 1.05 }}
                className="absolute bottom-[17%] sm:bottom-[12%] right-[-1%] sm:right-[0%] z-40 rotate-[-5deg] bg-[#f7f5ed] px-2.5 py-1.5 sm:px-4 sm:py-3 text-[#071911] shadow-xl transition-transform duration-300 cursor-pointer"
              >
                <div className="font-marker text-[9px] sm:text-xs font-extrabold uppercase tracking-wide sm:text-sm leading-tight">
                  YOUR BRAND,
                </div>

                <div className="font-marker text-[9px] sm:text-xs font-extrabold uppercase tracking-wide sm:text-sm leading-tight">
                  OUR PASSION
                </div>

                <div className="mt-0.5 sm:mt-1 h-[1.5px] sm:h-[2px] w-10 sm:w-14 bg-neutral-500" />
              </motion.div>

            </div>
          </div>
        </div>
      </div>

    </section>
  )
}

export default HeroSection