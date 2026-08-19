import React from 'react'

export const StripedBanner = ({ height = "h-11 sm:h-13 md:h-14 lg:h-16", className = "" }) => {
  return (
    <div 
      className={`w-full striped-banner border-y border-black/30 shadow-[inset_0_2px_4px_rgba(0,0,0,0.2),inset_0_-2px_4px_rgba(0,0,0,0.2)] shrink-0 relative z-20 ${height} ${className}`}
      aria-hidden="true"
    />
  )
}

export default StripedBanner
