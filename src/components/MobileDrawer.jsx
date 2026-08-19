import React from 'react'
import { ArrowUpRight } from './DoodleIcons'

export const MobileDrawer = ({ isOpen, onClose, activeSection }) => {
  if (!isOpen) return null

  const navItems = [
    { name: "HOME", href: "#hero" },
    { name: "ABOUT US", href: "#about" },
    { name: "OUR SERVICES", href: "#services" },
    { name: "PAST CLIENTS", href: "#clients" },
    { name: "PORTFOLIO & WORK", href: "#work" },
    { name: "ACHIEVEMENTS", href: "#achievements" },
    { name: "TESTIMONIALS", href: "#testimonials" },
    { name: "CONTACT US", href: "#contact" }
  ]

  return (
    <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div 
        className="relative w-4/5 max-w-sm bg-[#071911] border-l border-[#d4f15d]/20 h-full p-6 flex flex-col justify-between z-10 shadow-2xl overflow-y-auto"
      >
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-6 border-b border-neutral-800">
            <div className="flex flex-col">
              <span className="font-display text-2xl text-[#d4f15d] leading-none">DIGITAL</span>
              <span className="font-display text-2xl text-[#d4f15d] leading-none">DREAMERS</span>
            </div>
            
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full border border-neutral-600 text-neutral-300 flex items-center justify-center hover:bg-white/10"
            >
              ✕
            </button>
          </div>

          {/* Nav List */}
          <nav className="mt-8 space-y-4">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={onClose}
                className="flex items-center justify-between py-2 text-neutral-200 hover:text-[#d4f15d] transition-colors group"
              >
                <span className="font-display text-2xl tracking-wide uppercase group-hover:translate-x-2 transition-transform">
                  {item.name}
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#d4f15d] opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            ))}
          </nav>
        </div>

        {/* Footer info */}
        <div className="pt-8 border-t border-neutral-800 text-xs text-neutral-400 space-y-2">
          <p className="font-bold text-[#d4f15d]">Digital Dreamers Agency</p>
          <p>reachdigitaldreamers@gmail.com</p>
          <p>+91 94590-81939</p>
        </div>

      </div>
    </div>
  )
}

export default MobileDrawer
