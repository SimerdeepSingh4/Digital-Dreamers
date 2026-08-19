import React from 'react'
import { CircularBadge, DoodleBurst, ArrowUpRight } from './DoodleIcons'
import StripedBanner from './StripedBanner'
import { pastClients } from '../data/websiteData'

export const PastClientsSection = () => {
  return (
    <section id="clients" className="relative min-h-screen bg-[#071911] text-white flex flex-col justify-between pt-12 sm:pt-16 lg:pt-20 overflow-hidden">
      
      {/* Top Header Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mb-4 sm:mb-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
          
          {/* Left: Huge Title */}
          <div className="lg:col-span-5 relative">
            <h2 className="font-display text-7xl sm:text-8xl md:text-9xl lg:text-[8.8rem] xl:text-[9.8rem] leading-[0.80] tracking-tight uppercase text-[#d4f15d] select-none">
              PAST <br />
              CLIENTS
            </h2>
            <div className="absolute -top-1 sm:-top-2 right-4 sm:right-10">
              <DoodleBurst className="w-8 h-8 sm:w-10 sm:h-10 text-white rotate-[18deg]" />
            </div>
          </div>

          {/* Center: Mission & Subtitle */}
          <div className="lg:col-span-4 flex flex-col space-y-3 sm:space-y-4 pb-1 sm:pb-2">
            <div>
              <span className="font-sans text-xs font-bold uppercase tracking-widest text-[#d4f15d] border-b-2 border-[#d4f15d] pb-0.5 inline-block">
                TRUSTED BY BRANDS
              </span>
            </div>
            <p className="font-sans text-sm sm:text-base lg:text-[16px] text-neutral-300 leading-snug">
              From startups to established brands, we&apos;ve had the privilege of working with amazing people and businesses.
            </p>
            <div className="flex items-center space-x-3 pt-1">
              <svg viewBox="0 0 32 32" fill="none" stroke="#d4f15d" strokeWidth="2.2" className="w-8 h-8 sm:w-9 sm:h-9 shrink-0">
                <path d="M6 26H26V6" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M8 24L26 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <p className="font-sans text-xs sm:text-sm font-bold uppercase tracking-wider text-white leading-tight">
                DIFFERENT BRANDS. <br />
                <span className="text-[#d4f15d]">ONE GOAL – GROWTH.</span>
              </p>
            </div>
          </div>

          {/* Right: Circular Rotating Badge */}
          <div className="lg:col-span-3 flex justify-start lg:justify-end items-end pb-1 sm:pb-2">
            <CircularBadge 
              text="STRONGER BRANDS • STRONGER TOGETHER • " 
              subIcon="globe"
              bgColor="bg-transparent"
              textColor="text-[#d4f15d]"
              className="w-28 h-28 sm:w-32 sm:h-32 lg:w-36 lg:h-36 shadow-none"
            />
          </div>

        </div>
      </div>

      {/* Main Clients Grid Card */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 pb-16 sm:pb-20 relative">
        
        {/* The Giant Cream Card Container */}
        <div 
          className="bg-[#f4f0e6] text-[#071911] rounded-none shadow-2xl grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 relative overflow-hidden divide-x divide-y divide-[#071911]/15"
          style={{
            clipPath: "polygon(0 0, calc(100% - 44px) 0, 100% 44px, 100% 100%, 0 100%)"
          }}
        >
          {pastClients.map((client) => (
            <div 
              key={client.id}
              className="bg-[#f4f0e6] p-5 sm:p-7 md:p-8 flex flex-col items-center justify-center text-center hover:bg-white transition-all duration-300 min-h-[140px] sm:min-h-[160px] group"
            >
              <img 
                src={client.logoImg} 
                alt={client.name}
                className="max-h-16 sm:max-h-20 w-auto max-w-[85%] object-contain filter contrast-110 group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>

        {/* Floating Bottom Badge: "And Many More... ↗" */}
        <div className="absolute bottom-9 sm:bottom-11 left-8 sm:left-12 z-20">
          <div 
            className="bg-[#0b2419] text-[#d4f15d] px-6 sm:px-8 py-3 shadow-xl border border-[#d4f15d]/40 flex items-center space-x-3 transform -rotate-3 hover:rotate-0 hover:scale-105 transition-all duration-300 cursor-pointer"
            style={{
              clipPath: "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))"
            }}
          >
            <span className="font-hand font-bold text-lg sm:text-xl text-[#d4f15d]">
              And Many More...
            </span>
            <ArrowUpRight className="w-5 h-5 text-[#d4f15d] stroke-[2.5]" />
          </div>
        </div>

      </div>

      {/* Striped Green Banner Footer */}
      {/* <StripedBanner /> */}

    </section>
  )
}

export default PastClientsSection
