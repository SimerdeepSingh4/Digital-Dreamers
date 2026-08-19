import React, { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import confetti from 'canvas-confetti'
import { contactDetails } from '../data/websiteData'
import {
  ArrowUpRight,
  DoodleBurst,
  DoodleStar,
  DoodleCurvedArrow,
  ScribbleCircle,
  PhoneIcon,
  MailIcon,
  LocationIcon,
  GlobeIcon,
  InstagramIcon,
  FacebookIcon,
  YoutubeIcon,
  LinkedinIcon,
  DesignArrow,
} from './DoodleIcons'

gsap.registerPlugin(ScrollTrigger)

export const ContactSection = () => {
  const sectionRef = useRef(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-card-box', {
        scrollTrigger: {
          trigger: '.contact-cards-container',
          start: 'top 80%',
          toggleActions: 'play none none none'
        },
        y: 40,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out'
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { x: 0.7, y: 0.55 },
        colors: ['#d4f15d', '#f4f0e6', '#071911'],
      })
    } catch (error) {
      console.error(error)
    }

    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      })
    }, 650)
  }

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative bg-[#071911] text-white flex flex-col justify-between pt-16 sm:pt-20 pb-6 sm:pb-10 overflow-hidden"
    >
      {/* Background radial grain effect */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, white 0.7px, transparent 0.8px)',
          backgroundSize: '8px 8px',
        }}
      />

      {/* Main Content Area */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-6 xl:px-6 w-full flex-1 pt-4 pb-4 sm:pb-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-8 lg:gap-6 xl:gap-5 w-full">

          {/* =========================================================
              COLUMN 1 (Left): Headline, Mission & Scribble CTA
          ========================================================== */}
          <div className="w-full lg:w-[34%] xl:w-[36%] shrink-0 relative flex flex-col justify-between space-y-8 sm:space-y-5">
            <div>
              {/* Decorative Burst */}
              <div className="flex items-center space-x-2 text-white">
                <DoodleBurst className="w-8 h-8 rotate-12" />
              </div>

              {/* Headline */}
              <h2 className="font-display text-5xl sm:text-6xl lg:text-[4.7rem] xl:text-[5.5rem] 2xl:text-[6.2rem] leading-[0.9] tracking-[-0.03em] uppercase text-[#d4f15d] mt-2 select-none">
                LET&apos;S TALK <br />
                <span className="text-[#f4f0e6]">ABOUT YOUR</span> <br />
                NEXT BIG <br />
                <span className="text-[#d4f15d]">IDEA.</span>
              </h2>

              <div className="mt-5 flex items-start space-x-3 max-w-sm">
                <DesignArrow className="w-6 h-6 text-[#d4f15d] shrink-0" />
                <p className="font-sans text-neutral-300 text-xs sm:text-sm lg:text-[15px] leading-relaxed">
                  Have questions, ideas, or ready to elevate your brand? We&apos;d love to connect. Reach out and let&apos;s make something amazing together!
                </p>
              </div>
            </div>

            {/* Hand-drawn Scribble Call-to-action */}
            <div className="pt-2 sm:pt-4 self-start">
              <motion.div
                whileHover={{ scale: 1.05, rotate: -4 }}
                className="relative inline-flex items-center justify-center px-6 py-5 sm:px-8 sm:py-6 max-w-[280px] sm:max-w-[320px] rotate-[-6deg] cursor-pointer"
              >
                <ScribbleCircle className="absolute inset-0 w-full h-full text-[#d4f15d] scale-[1.3] pointer-events-none" />
                <div className="relative z-10 text-center">
                  <p className="font-marker text-xs sm:text-sm lg:text-base text-[#d4f15d] uppercase leading-tight tracking-wide">
                    YOUR VISION, <br />
                    OUR PASSION.
                  </p>
                </div>
                <div className="absolute -bottom-2 -left-2 text-[#d4f15d]">
                  <DoodleStar className="w-8 h-8 sm:w-9 sm:h-9 rotate-[-12deg]" />
                </div>
              </motion.div>
            </div>
          </div>

          {/* =========================================================
              COLUMN 2 (Center): 3 Contact Info Cards & Social Links
          ========================================================== */}
          <div className="contact-cards-container w-full lg:w-[30%] xl:w-[28%] flex flex-col space-y-4">

            {/* Card 1: Phone */}
            <motion.div
              whileHover={{ y: -4, scale: 1.02 }}
              className="contact-card-box bg-[#f4f0e6] text-[#071911] p-4 sm:p-4.5 shadow-xl relative group cursor-pointer"
              style={{
                clipPath:
                  'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 0 100%)',
              }}
            >
              <div className="flex items-center space-x-3 sm:space-x-3.5">
                <div className="w-10 h-10 rounded-full bg-[#d4f15d] text-[#071911] flex items-center justify-center shrink-0 shadow-md">
                  <PhoneIcon className="w-5 h-5" />
                </div>
                <div className="overflow-hidden">
                  <span className="font-sans text-[11px] uppercase tracking-wider text-neutral-600 font-bold block">
                    CALL US
                  </span>
                  <a
                    href={`tel:${contactDetails.phone}`}
                    className="font-sans font-black text-sm sm:text-base text-[#071911] hover:underline"
                  >
                    {contactDetails.phone}
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Card 2: Email */}
            <motion.div
              whileHover={{ y: -4, scale: 1.02 }}
              className="contact-card-box bg-[#f4f0e6] text-[#071911] p-4 sm:p-4.5 shadow-xl relative group cursor-pointer"
              style={{
                clipPath:
                  'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 0 100%)',
              }}
            >
              <div className="flex items-center space-x-3 sm:space-x-3.5">
                <div className="w-10 h-10 rounded-full bg-[#d4f15d] text-[#071911] flex items-center justify-center shrink-0 shadow-md">
                  <MailIcon className="w-5 h-5" />
                </div>
                <div className="overflow-hidden">
                  <span className="font-sans text-[11px] uppercase tracking-wider text-neutral-600 font-bold block">
                    MAIL US
                  </span>
                  <a
                    href={`mailto:${contactDetails.email}`}
                    className="font-sans font-black text-xs sm:text-sm text-[#071911] hover:underline truncate block"
                  >
                    {contactDetails.email}
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Card 3: Location */}
            <motion.div
              whileHover={{ y: -4, scale: 1.02 }}
              className="contact-card-box bg-[#f4f0e6] text-[#071911] p-4 sm:p-4.5 shadow-xl relative group cursor-pointer"
              style={{
                clipPath:
                  'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 0 100%)',
              }}
            >
              <div className="flex items-center space-x-3 sm:space-x-3.5">
                <div className="w-10 h-10 rounded-full bg-[#d4f15d] text-[#071911] flex items-center justify-center shrink-0 shadow-md">
                  <LocationIcon className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-sans text-[11px] uppercase tracking-wider text-neutral-600 font-bold block">
                    LOCATION
                  </span>
                  <span className="font-sans font-black text-xs sm:text-sm text-[#071911]">
                    {contactDetails.location}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Follow Us / Social Handles Card */}
            <motion.div
              whileHover={{ y: -4, scale: 1.02 }}
              className="contact-card-box bg-[#f4f0e6] text-[#071911] p-4 sm:p-4.5 shadow-xl relative"
              style={{
                clipPath:
                  'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 0 100%)',
              }}
            >
              <div className="flex items-center justify-between">
                <span className="font-sans text-xs uppercase tracking-wider font-extrabold text-[#071911]">
                  FOLLOW US
                </span>
                <div className="flex items-center space-x-2">
                  <motion.a
                    whileHover={{ scale: 1.2, rotate: 6 }}
                    whileTap={{ scale: 0.9 }}
                    href="https://digitaldreamers.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-full bg-[#071911] text-[#d4f15d] flex items-center justify-center shadow-sm"
                    aria-label="Website"
                  >
                    <GlobeIcon className="w-4 h-4" />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.2, rotate: -6 }}
                    whileTap={{ scale: 0.9 }}
                    href="https://instagram.com/digitaldreamers"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-full bg-[#071911] text-[#d4f15d] flex items-center justify-center shadow-sm"
                    aria-label="Instagram"
                  >
                    <InstagramIcon className="w-4 h-4" />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.2, rotate: 6 }}
                    whileTap={{ scale: 0.9 }}
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-full bg-[#071911] text-[#d4f15d] flex items-center justify-center shadow-sm"
                    aria-label="Facebook"
                  >
                    <FacebookIcon className="w-4 h-4" />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.2, rotate: -6 }}
                    whileTap={{ scale: 0.9 }}
                    href="https://youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-full bg-[#071911] text-[#d4f15d] flex items-center justify-center shadow-sm"
                    aria-label="YouTube"
                  >
                    <YoutubeIcon className="w-4 h-4" />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.2, rotate: 6 }}
                    whileTap={{ scale: 0.9 }}
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-full bg-[#071911] text-[#d4f15d] flex items-center justify-center shadow-sm"
                    aria-label="LinkedIn"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* =========================================================
              COLUMN 3 (Right): Send Us A Message Form & Phone Receiver
          ========================================================== */}
          <div className="w-full lg:w-[36%] xl:w-[36%] relative flex flex-col items-start lg:pl-6 xl:pl-8">

            {/* Desktop Vertical Divider on the left */}
            <div className="hidden lg:block absolute left-0 top-2 bottom-4 w-px bg-[#d4f15d]/40" />

            {/* Floating Note: WE REPLY FAST! */}
            <div className="hidden lg:flex flex-col items-center absolute -top-7 -right-10 xl:-right-12 z-30 pointer-events-none">
              <motion.span 
                animate={{ rotate: [-6, -2, -6] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="font-marker text-lg xl:text-xl text-[#d4f15d] tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
              >
                WE REPLY <br /> FAST!
              </motion.span>
              <DoodleCurvedArrow className="w-18 h-18 text-[#d4f15d] rotate-[250deg] mt-2 ml-3" />
            </div>

            {/* Form Paper Card */}
            <div
              className="bg-[#f4f0e6] text-[#071911] p-5 sm:p-6 shadow-2xl relative z-10 w-full max-w-[360px] sm:max-w-[380px] xl:max-w-[440px]"
              style={{
                clipPath:
                  'polygon(0 0, calc(100% - 32px) 0, 100% 32px, 100% 100%, 0 100%)',
              }}
            >
              <h3 className="font-display text-2xl sm:text-3xl xl:text-[2rem] text-[#071911] uppercase leading-none tracking-tight">
                SEND US A MESSAGE
              </h3>
              <div className="w-12 h-[2.5px] bg-[#d4f15d] mt-2 mb-5" />

              {submitted ? (
                <div className="py-10 flex flex-col items-center text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#d4f15d] text-[#071911] flex items-center justify-center text-2xl font-bold">
                    ✓
                  </div>
                  <h4 className="font-display text-xl uppercase text-[#071911]">
                    Message Received!
                  </h4>
                  <p className="font-sans text-xs text-neutral-700 max-w-xs">
                    Thank you for connecting with Digital Dreamers. We reply fast and will reach out shortly!
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-3 px-4 py-1.5 bg-[#071911] text-[#d4f15d] text-xs font-bold uppercase rounded-sm cursor-pointer"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-3.5">
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    className="w-full px-3.5 py-2.5 bg-transparent border border-neutral-700/60 focus:border-[#071911] focus:ring-1 focus:ring-[#071911] text-neutral-900 text-xs sm:text-sm placeholder:text-neutral-500 outline-none transition-colors"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Your Email"
                      className="w-full px-3.5 py-2.5 bg-transparent border border-neutral-700/60 focus:border-[#071911] focus:ring-1 focus:ring-[#071911] text-neutral-900 text-xs sm:text-sm placeholder:text-neutral-500 outline-none transition-colors"
                    />

                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Phone (Optional)"
                      className="w-full px-3.5 py-2.5 bg-transparent border border-neutral-700/60 focus:border-[#071911] focus:ring-1 focus:ring-[#071911] text-neutral-900 text-xs sm:text-sm placeholder:text-neutral-500 outline-none transition-colors"
                    />
                  </div>

                  <input
                    type="text"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Subject"
                    className="w-full px-3.5 py-2.5 bg-transparent border border-neutral-700/60 focus:border-[#071911] focus:ring-1 focus:ring-[#071911] text-neutral-900 text-xs sm:text-sm placeholder:text-neutral-500 outline-none transition-colors"
                  />

                  <textarea
                    rows={4}
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your Message"
                    className="w-full px-3.5 py-2.5 bg-transparent border border-neutral-700/60 focus:border-[#071911] focus:ring-1 focus:ring-[#071911] text-neutral-900 text-xs sm:text-sm placeholder:text-neutral-500 outline-none transition-colors resize-none"
                  />

                  <div className="pt-2">
                    <motion.button
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      type="submit"
                      disabled={loading}
                      className="inline-flex items-center space-x-2.5 px-6 py-3 bg-[#071911] text-[#d4f15d] font-sans font-extrabold text-xs uppercase tracking-wider hover:bg-black transition-all shadow-md cursor-pointer disabled:opacity-60"
                    >
                      <span>{loading ? 'CONNECTING...' : "LET'S CONNECT"}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#d4f15d] stroke-[2.5]" />
                    </motion.button>
                  </div>
                </form>
              )}
            </div>

            {/* Hand with Telephone Receiver Graphic on the right */}
            <div className="hidden lg:block absolute -right-19 xl:-right-22 bottom-0 z-20 w-44 xl:w-52 pointer-events-none">
              {/* Lime backdrop behind receiver */}
              <div
                className="absolute bottom-0 right-0 w-36 h-72 bg-[#d4f15d] -z-10"
                style={{
                  clipPath: 'polygon(0 42%, 100% 12%, 100% 100%, 0 100%)',
                }}
              />
              <motion.img
                loading="lazy"
                decoding="async"
                animate={{ y: [-3, 3, -3] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                src={contactDetails.phoneImage}
                alt="Telephone"
                className="w-full h-auto object-contain transform translate-x-4 xl:translate-x-6 drop-shadow-[0_20px_30px_rgba(0,0,0,0.5)] contrast-110"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default ContactSection