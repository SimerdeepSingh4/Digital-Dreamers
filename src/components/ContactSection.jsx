import React, { useState } from 'react'
import { motion } from 'framer-motion'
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

export const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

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
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-[34%] xl:w-[36%] shrink-0 relative flex flex-col justify-between space-y-8 sm:space-y-5"
          >
            <div>
              {/* Decorative Burst */}
              <motion.div 
                animate={{ rotate: [24, 32, 24] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 sm:-top-8 right-2 sm:-right-1 pointer-events-none"
              >
                <DoodleBurst className="w-7 h-7 sm:w-10 sm:h-10 text-[#f4f0e6] rotate-[24deg]" />
              </motion.div>

              {/* Huge Headline */}
              <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl xl:text-[9.5rem] 2xl:text-[10.5rem] leading-[0.95] tracking-[-0.05em] uppercase select-none">
                <span className="block text-[#f4f0e6]">CONNECT</span>
                <span className="block text-[#d4f15d]">WITH US!</span>
              </h2>

              {/* Subtitle / Mission with corner arrow */}
              <div className="mt-5 sm:mt-6 flex items-center gap-3.5 max-w-sm">
                <DesignArrow className="w-5 h-5 sm:w-6 sm:h-6 text-[#d4f15d] shrink-0" />
                <p className="font-sans text-xs sm:text-sm lg:text-base text-neutral-300 leading-snug">
                  Have a project in mind or just want to say hello? We&apos;d love to hear from you.
                </p>
              </div>
            </div>

            {/* Handwritten Scribble CTA Oval with Star */}
            <motion.div 
              whileHover={{ scale: 1.05, rotate: -6 }}
              className="relative inline-flex items-center justify-center p-3.5 sm:p-5 max-w-[280px] sm:max-w-[320px] rotate-[-10deg] my-2 sm:my-0 cursor-pointer"
            >
              <ScribbleCircle className="absolute inset-0 w-full h-full text-[#d4f15d] scale-[1.08] pointer-events-none" />
              <div className="relative z-10 text-center">
                <p className="font-marker text-xs sm:text-sm lg:text-base text-[#d4f15d] uppercase leading-tight tracking-wide">
                  LET&apos;S CREATE <br />
                  SOMETHING AMAZING <br />
                  TOGETHER!
                </p>
              </div>
              <div className="absolute bottom-10 sm:bottom-14 left-10 sm:left-14 text-[#d4f15d]">
                <DoodleStar className="w-8 h-8 sm:w-12 sm:h-12 rotate-[-12deg]" />
              </div>
            </motion.div>
          </motion.div>

          {/* =========================================================
              COLUMN 2 (Middle): 3 Cream Info Cards + 1 Lime Social Card
          ========================================================== */}
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-[28%] xl:w-[26%] max-w-[420px] lg:max-w-[340px] xl:max-w-[360px] shrink-0 flex flex-col space-y-3 sm:space-y-3.5 pt-4 lg:pt-10"
          >
            {/* 1. Phone */}
            <motion.a
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href={`tel:${contactDetails.phone.replace(/[^0-9+]/g, '')}`}
              className="bg-[#f4f0e6] text-[#071911] px-4 py-3 sm:px-4.5 sm:py-3.5 flex items-center gap-4 shadow-md group"
              style={{
                clipPath:
                  'polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 0 100%)',
              }}
            >
              <div className="w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#d4f15d] text-[#071911] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-sm">
                <PhoneIcon className="w-5 h-5 sm:w-6 sm:h-6 fill-current" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="font-sans font-black text-xs sm:text-[13px] uppercase tracking-wider text-[#071911] block leading-none">
                  PHONE
                </span>
                <span className="font-sans font-medium text-xs sm:text-[13px] text-neutral-900 truncate block mt-1">
                  {contactDetails.phone}
                </span>
              </div>
            </motion.a>

            {/* 2. Email */}
            <motion.a
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href={`mailto:${contactDetails.email}`}
              className="bg-[#f4f0e6] text-[#071911] px-4 py-3 sm:px-4.5 sm:py-3.5 flex items-center gap-4 shadow-md group"
              style={{
                clipPath:
                  'polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 0 100%)',
              }}
            >
              <div className="w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#d4f15d] text-[#071911] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-sm">
                <MailIcon className="w-5 h-5 sm:w-6 sm:h-6 stroke-current stroke-[2]" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="font-sans font-black text-xs sm:text-[13px] uppercase tracking-wider text-[#071911] block leading-none">
                  EMAIL
                </span>
                <span className="font-sans font-medium text-xs sm:text-[13px] text-neutral-900 truncate block mt-1">
                  {contactDetails.email}
                </span>
              </div>
            </motion.a>

            {/* 3. Location */}
            <motion.div
              whileHover={{ y: -3, scale: 1.02 }}
              className="bg-[#f4f0e6] text-[#071911] px-4 py-3 sm:px-4.5 sm:py-3.5 flex items-center gap-4 shadow-md group cursor-pointer"
              style={{
                clipPath:
                  'polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 0 100%)',
              }}
            >
              <div className="w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#d4f15d] text-[#071911] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-sm">
                <LocationIcon className="w-5 h-5 sm:w-6 sm:h-6 fill-current" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="font-sans font-black text-xs sm:text-[13px] uppercase tracking-wider text-[#071911] block leading-none">
                  LOCATION
                </span>
                <span className="font-sans font-medium text-xs sm:text-[13px] text-neutral-900 truncate block mt-1">
                  {contactDetails.location}
                </span>
              </div>
            </motion.div>

            {/* 4. Follow Our Journey Lime Card (Top-Left & Bottom-Right Chamfered) */}
            <motion.div
              whileHover={{ y: -3, scale: 1.02 }}
              className="bg-[#d4f15d] text-[#071911] px-5 py-4 sm:px-6 sm:py-4.5 shadow-lg flex items-center gap-4.5 mt-1 sm:mt-2"
              style={{
                clipPath:
                  'polygon(22px 0, 100% 0, 100% calc(100% - 22px), calc(100% - 22px) 100%, 0 100%, 0 22px)',
              }}
            >
              <GlobeIcon className="w-11 h-11 sm:w-12 sm:h-12 text-[#071911] stroke-[2.2] shrink-0" />
              <div className="min-w-0 flex-1">
                <span className="font-sans font-black text-xs sm:text-[13px] uppercase tracking-wider block text-[#071911] leading-none">
                  FOLLOW OUR JOURNEY
                </span>
                <div className="flex items-center gap-2 sm:gap-2.5 mt-2.5">
                  <motion.a
                    whileHover={{ scale: 1.15, rotate: 6 }}
                    whileTap={{ scale: 0.9 }}
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-full bg-[#071911] text-[#d4f15d] flex items-center justify-center shadow-sm"
                    aria-label="Instagram"
                  >
                    <InstagramIcon className="w-4 h-4" />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.15, rotate: -6 }}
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
                    whileHover={{ scale: 1.15, rotate: 6 }}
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
                    whileHover={{ scale: 1.15, rotate: -6 }}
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
          </motion.div>

          {/* =========================================================
              COLUMN 3 (Right): Send Us A Message Form & Phone Receiver
          ========================================================== */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-[36%] xl:w-[36%] relative flex flex-col items-start lg:pl-6 xl:pl-8"
          >

            {/* Desktop Vertical Divider on the left */}
            <div className="hidden lg:block absolute left-0 top-2 bottom-4 w-px bg-[#d4f15d]/40" />

            {/* Floating Note: WE REPLY FAST! with curved arrow pointing to phone */}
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
                  'polygon(0 0, calc(100% - 32px) 0, 100% 32px, 100% 100%, 32px 100%, 0 calc(100% - 32px))',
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
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3 font-sans">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      className="w-full px-3.5 py-2.5 bg-transparent border border-neutral-700/60 focus:border-[#071911] focus:ring-1 focus:ring-[#071911] text-neutral-900 text-xs sm:text-sm placeholder:text-neutral-500 outline-none transition-colors"
                    />

                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Your Email"
                      className="w-full px-3.5 py-2.5 bg-transparent border border-neutral-700/60 focus:border-[#071911] focus:ring-1 focus:ring-[#071911] text-neutral-900 text-xs sm:text-sm placeholder:text-neutral-500 outline-none transition-colors"
                    />
                  </div>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Phone Number"
                    className="w-full px-3.5 py-2.5 bg-transparent border border-neutral-700/60 focus:border-[#071911] focus:ring-1 focus:ring-[#071911] text-neutral-900 text-xs sm:text-sm placeholder:text-neutral-500 outline-none transition-colors"
                  />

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
          </motion.div>

        </div>
      </div>
    </section>
  )
}

export default ContactSection