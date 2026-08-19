import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { teamMembers } from '../data/websiteData'
import { ArrowUpRight } from './DoodleIcons'

gsap.registerPlugin(ScrollTrigger)

export const AboutSection = () => {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-team-card', {
        scrollTrigger: {
          trigger: '.about-team-grid',
          start: 'top 80%',
          toggleActions: 'play none none none'
        },
        y: 45,
        opacity: 0,
        scale: 0.95,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out'
      })

      gsap.from('.about-story-card', {
        scrollTrigger: {
          trigger: '.about-story-card',
          start: 'top 85%',
          toggleActions: 'play none none none'
        },
        x: -40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  /*
   * Each portrait is supplied as a transparent cutout.
   * These adjustments keep the people visually centered inside
   * the lime portrait panels.
   */
  const getImageClass = (name) => {
    const upperName = name.toUpperCase()

    if (upperName.includes('SAGRIKA')) {
      return 'scale-[2.3] group-hover:scale-[2.38] translate-y-[-22%] object-cover object-top'
    }

    if (upperName.includes('BHARTI')) {
      return 'scale-[2.2] group-hover:scale-[2.28] translate-y-[-15%] object-cover object-top'
    }

    if (upperName.includes('ROHIT')) {
      return 'scale-[1.5] group-hover:scale-[1.55] translate-x-[35%] translate-y-[24%] object-cover object-top'
    }

    if (upperName.includes('PAUL')) {
      return 'scale-[1] group-hover:scale-[1.07] object-cover object-top'
    }

    if (upperName.includes('ADITYA')) {
      return 'scale-[1.02] group-hover:scale-[1.07] object-cover object-top'
    }

    if (upperName.includes('RISHAB')) {
      return 'scale-[1.5] group-hover:scale-[1.55] translate-y-[-24%] object-contain object-top'
    }

    return 'scale-[1.0] group-hover:scale-[1.05]'
  }

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative min-h-screen overflow-hidden bg-[#071911] text-white flex flex-col justify-between"
    >
      {/* =========================================================
          MAIN ABOUT AREA
      ========================================================== */}
      <div className="relative mx-auto flex-1 w-full max-w-[1536px] px-4 sm:px-6 lg:px-8 xl:px-10 pb-12 pt-16 sm:pt-20 lg:pt-20 xl:pt-24 flex flex-col justify-center">

        {/* =======================================================
            GIANT BACKGROUND TITLE
        ======================================================== */}
        <h2
          className="
            pointer-events-none
            absolute
            left-4
            sm:left-6
            lg:left-[1.5%]
            top-14
            sm:top-16
            lg:top-[12%]
            xl:top-[16%]
            2xl:top-[19%]
            z-0
            select-none
            whitespace-nowrap
            font-['Anton']
            text-[clamp(4.2rem,13vw,12.5rem)]
            font-black
            uppercase
            leading-[0.88]
            tracking-normal
            text-[#d4f15d]
          "
        >
          ABOUT US
        </h2>

        {/* =======================================================
            DESKTOP CONTENT GRID
        ======================================================== */}
        <div className="relative z-10 grid w-full grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-14">

          {/* =====================================================
              LEFT — STORY CARD (GSAP Animated)
          ====================================================== */}
          <div className="relative lg:col-span-6 mt-20 sm:mt-24 lg:mt-0">

            {/* Spacer creates the deliberate overlap with ABOUT US on desktop */}
            <div className="hidden lg:block lg:h-[130px] xl:h-[175px] 2xl:h-[210px]" />

            <div
              className="
                about-story-card
                relative
                z-20
                w-full
                max-w-full
                lg:max-w-[615px]
                ml-0
                lg:ml-2
                xl:ml-6
                bg-[#f4f0e6]
                px-5
                pb-5
                pt-6
                text-[#071911]
                shadow-[0_18px_50px_rgba(0,0,0,0.22)]
                sm:px-8
                sm:pb-6
                sm:pt-7
                lg:px-9
                lg:pb-6
                lg:pt-8
              "
              style={{
                clipPath:
                  'polygon(0 0, calc(100% - 44px) 0, 100% 44px, 100% 100%, 38px 100%, 0 calc(100% - 38px))',
              }}
            >

              {/* Story text */}
              <div
                className="
                  max-w-[500px]
                  space-y-3.5
                  sm:space-y-4.5
                  font-sans
                  text-[13px]
                  leading-[1.38]
                  text-[#17231c]
                  sm:text-[14.5px]
                  lg:text-[15px]
                  xl:text-[16px]
                "
              >

                <p>
                  Every business has its own story, but too often,
                  marketing feels generic and disconnected. Our founder
                  noticed that even the biggest agencies were missing
                  the personal touch they were missing{' '}
                  <span className="font-bold text-black">
                    you
                  </span>
                  . That&apos;s why we{' '}
                  <span className="font-bold text-black">
                    launched in May 2024
                  </span>
                  , with a vision to create an agency that treats every
                  brand as unique.
                </p>

                <p>
                  For the past two years, we&apos;ve been helping
                  businesses grow with customized strategies, creative
                  solutions, and a genuine commitment to their success.
                  Because to us,{' '}
                  <span className="font-bold text-black">
                    your brand is never just another project
                  </span>
                  —it&apos;s a story worth telling.
                </p>

                <p>
                  We believe the best results come from understanding
                  your goals, your audience, and what makes your business{' '}
                  <span className="font-bold text-black">
                    different.
                  </span>
                </p>

              </div>

              {/* Large editorial arrow */}
              <div className="mt-4 sm:mt-5">
                <ArrowUpRight
                  className="
                    h-7
                    w-7
                    text-[#071911]
                    transition-transform
                    duration-300
                    hover:translate-x-1
                    hover:-translate-y-1
                    sm:h-9
                    sm:w-9
                    lg:h-10
                    lg:w-10
                  "
                />
              </div>

            </div>
          </div>

          {/* =====================================================
              RIGHT — TEAM GRID (GSAP ScrollTrigger Stagger)
          ====================================================== */}
          <div
            className="
              about-team-grid
              relative
              z-20
              grid
              grid-cols-2
              gap-2.5
              sm:grid-cols-3
              sm:gap-3.5
              lg:col-span-6
              lg:gap-4
              xl:gap-5
              lg:mt-[50px]
              xl:mt-[75px]
              2xl:mt-[95px]
            "
          >

            {teamMembers.map((member) => (
              <motion.div
                key={member.id}
                whileHover={{ y: -7, scale: 1.02 }}
                transition={{ duration: 0.25 }}
                className="
                  about-team-card
                  group
                  relative
                  flex
                  aspect-[3/4.1]
                  w-full
                  flex-col
                  justify-between
                  bg-[#f4f0e6]
                  p-2
                  sm:p-2.5
                  lg:p-2.5
                  xl:p-3
                  text-[#071911]
                  shadow-[0_12px_25px_rgba(0,0,0,0.18)]
                  cursor-pointer
                "
                style={{
                  clipPath:
                    'polygon(0 0, calc(100% - 22px) 0, 100% 22px, 100% 100%, 0 100%)',
                }}
              >

                {/* =================================================
                    PORTRAIT PANEL
                ================================================== */}
                <div
                  className="
                    relative
                    flex
                    w-full
                    flex-1
                    items-end
                    justify-center
                    overflow-hidden
                    bg-[#d4f15d]
                  "
                  style={{
                    clipPath:
                      'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 0 100%)',
                  }}
                >

                  {/* subtle inner highlight */}
                  <div
                    className="
                      pointer-events-none
                      absolute
                      inset-0
                      z-10
                      bg-gradient-to-b
                      from-white/10
                      via-transparent
                      to-black/5
                    "
                  />

                  <img
                    loading="lazy"
                    decoding="async"
                    src={member.image}
                    alt={member.name}
                    className={`
                      relative
                      z-20
                      h-full
                      w-full
                      object-contain
                      object-bottom
                      grayscale
                      contrast-[1.2]
                      transition-transform
                      duration-500
                      ${getImageClass(member.name)}
                    `}
                  />

                </div>

                {/* =================================================
                    MEMBER INFORMATION
                ================================================== */}
                <div className="relative pt-3 sm:pt-3.5">

                  <h3
                    className="
                      font-['Anton']
                      text-[19px]
                      font-black
                      uppercase
                      leading-[1.1]
                      tracking-wider
                      sm:text-[22px]
                      lg:text-[21px]
                      xl:text-[23px]
                    "
                  >
                    {member.name.split(' ').map((part, index) => (
                      <span
                        key={`${member.id}-${index}`}
                        className="block"
                      >
                        {part}
                      </span>
                    ))}
                  </h3>

                  <div className="mt-3 flex items-end justify-between">

                    <span
                      className="
                        font-sans
                        text-[9px]
                        font-bold
                        italic
                        uppercase
                        tracking-[0.08em]
                        text-[#17231c]
                        sm:text-[10px]
                        lg:text-[11px]
                      "
                    >
                      {member.role}
                    </span>

                    <ArrowUpRight
                      className="
                        h-4
                        w-4
                        text-[#071911]
                        transition-transform
                        duration-300
                        group-hover:translate-x-1
                        group-hover:-translate-y-1
                        sm:h-5
                        sm:w-5
                      "
                    />

                  </div>

                </div>

              </motion.div>
            ))}

          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection