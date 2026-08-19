import React, { useId } from 'react'

/*
|--------------------------------------------------------------------------
| Doodle / Handwritten SVG System
|--------------------------------------------------------------------------
| Visual language:
| - imperfect hand-drawn lines
| - slightly doubled strokes
| - loose curves
| - uneven circles
| - sketchy arrows
| - imperfect stars
| - editorial agency aesthetic
|--------------------------------------------------------------------------
*/

const DEFAULT_COLOR = '#d4f15d'


/* =========================================================================
   ARROW UP RIGHT
   Used inside cards / buttons
   ========================================================================= */

export const ArrowUpRight = ({
  className = 'w-5 h-5',
  strokeWidth = 5.8,
}) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    {/* Main imperfect arrow */}
    <path
      d="M8 31.5
         C12 27.5 18 21 24 15
         C27 12 29 10 32 7.5"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Arrow head */}
    <path
      d="M20.5 7.5
         C24.5 7.8 28.5 7.8 32 7.5
         C31.8 11 32 14.5 32.5 17.5"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Slight sketch duplicate */}
    <path
      d="M8.8 32
         C13 28 18.5 22 24.5 16
         C27.5 13 30 10 32.3 8"
      stroke="currentColor"
      strokeWidth="0.7"
      strokeLinecap="round"
      opacity="0.45"
    />
  </svg>
)


/* =========================================================================
   DESIGN ARROW
   Large editorial arrow like the reference
   ========================================================================= */

export const DesignArrow = ({
  className = 'w-10 h-10',
  strokeWidth = 5.8,
}) => (
  <svg
    viewBox="0 0 60 60"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    {/* Main arrow */}
    <path
      d="
        M9 48
        C15 42 21 35 28 28
        C36 20 43 14 51 8
      "
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />

    {/* Arrow head */}
    <path
      d="
        M33 8
        C39 8.5 45 8.5 51 8
        C50.5 14 51 20 52 25
      "
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Loose second stroke */}
    <path
      d="
        M10 49
        C17 42 23 35 29 29
        C37 21 44 14 51.5 8.5
      "
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      opacity="0.5"
    />
  </svg>
)


/* =========================================================================
   DOODLE BURST
   Small hand-drawn accent around objects
   ========================================================================= */

export const DoodleBurst = ({
  className = 'w-8 h-8',
}) => (
  <svg
    viewBox="0 0 50 50"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M25 4 L25.5 15"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />

    <path
      d="M8 13 L17 19"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />

    <path
      d="M42 13 L33 20"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />

    {/* <path
      d="M5 30 L15 28"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />

    <path
      d="M45 31 L35 28"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    /> */}

    {/* tiny imperfect duplicate marks */}
    <path
      d="M25.8 5 L26 14"
      stroke="currentColor"
      strokeWidth="0.7"
      strokeLinecap="round"
      opacity="0.5"
    />

    <path
      d="M9 13.8 L17 19.8"
      stroke="currentColor"
      strokeWidth="0.7"
      strokeLinecap="round"
      opacity="0.45"
    />
  </svg>
)


/* =========================================================================
   HAND DRAWN CURVED ARROW
   Matches the large loose arrow from your reference
   ========================================================================= */

export const DoodleCurvedArrow = ({
  className = 'w-32 h-24',
  flip = false,
}) => (
  <svg
    viewBox="0 0 180 120"
    fill="none"
    className={`${className} ${flip ? 'scale-x-[-1]' : ''}`}
    aria-hidden="true"
  >
    {/* Main flowing line */}
    <path
      d="
        M21 16
        C16 35 22 58 39 70
        C53 80 72 83 83 75
        C94 67 91 52 81 50
        C70 48 65 57 68 66
        C72 78 91 86 110 87
        C132 89 150 83 163 77
      "
      stroke="currentColor"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Arrow head */}
    <path
      d="
        M21 16
        L13 29
        M21 16
        L31 27
      "
      stroke="currentColor"
      strokeWidth="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Imperfect secondary pencil stroke */}
    <path
      d="
        M20 17
        C16 35 23 57 40 69
        C54 79 71 82 82 74
        C93 66 90 53 80 51
      "
      stroke="currentColor"
      strokeWidth="0.75"
      strokeLinecap="round"
      opacity="0.42"
    />

    <path
      d="
        M82 51
        C71 50 67 58 70 67
        C74 78 92 85 110 86
        C132 88 149 82 163 76
      "
      stroke="currentColor"
      strokeWidth="0.75"
      strokeLinecap="round"
      opacity="0.4"
    />
  </svg>
)


/* =========================================================================
   LOOSE SCRIBBLE ARROW
   Better for hero section
   ========================================================================= */

export const ScribbleArrow = ({
  className = 'w-40 h-28',
  flip = false,
}) => (
  <svg
    viewBox="0 0 220 140"
    fill="none"
    className={`${className} ${flip ? 'scale-x-[-1]' : ''}`}
    aria-hidden="true"
  >
    <path
      d="
        M24 105
        C31 81 30 58 46 43
        C61 29 84 29 91 45
        C98 61 84 74 73 70
        C59 65 63 45 78 37
        C96 27 118 34 126 51
        C136 72 123 91 139 103
        C154 115 179 106 194 91
      "
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />

    {/* arrowhead */}
    <path
      d="
        M194 91
        L181 89
        M194 91
        L189 103
      "
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* pencil-like duplicate */}
    <path
      d="
        M25 106
        C32 82 31 59 47 44
        C62 30 83 30 90 45
        C96 60 84 72 74 69
      "
      stroke="currentColor"
      strokeWidth="0.8"
      strokeLinecap="round"
      opacity="0.4"
    />
  </svg>
)


/* =========================================================================
   HAND DRAWN STAR
   ========================================================================= */

export const DoodleStar = ({
  className = 'w-7 h-7',
}) => (
  <svg
    viewBox="0 0 50 50"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    {/* deliberately imperfect star */}
    <path
      d="
        M25 5
        L30 19
        L44 17
        L34 27
        L40 42
        L25 34
        L12 43
        L16 28
        L5 20
        L20 19
        Z
      "
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* loose secondary stroke */}
    <path
      d="
        M25.5 6
        L30.5 19.5
        L43 18
        L33.5 27.5
        L39 41
        L25 33
        L12.5 42
      "
      stroke="currentColor"
      strokeWidth="0.75"
      strokeLinecap="round"
      opacity="0.45"
    />
  </svg>
)


/* =========================================================================
   SMALL HAND DRAWN STAR / SPARK
   ========================================================================= */

export const DoodleSpark = ({
  className = 'w-7 h-7',
}) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M20 4 L21 15"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />

    <path
      d="M4 20 L15 21"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />

    <path
      d="M20 36 L21 25"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />

    <path
      d="M36 20 L25 21"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />

    <path
      d="M8 8 L15 15"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />

    <path
      d="M32 8 L25 15"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />

    <path
      d="M8 32 L15 25"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />

    <path
      d="M32 32 L25 25"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
)


/* =========================================================================
   HAND DRAWN CIRCLE
   ========================================================================= */

export const ScribbleCircle = ({
  className = 'w-40 h-20',
}) => (
  <svg
    viewBox="0 0 220 100"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    {/* First loose loop */}
    <path
      d="
        M18 51
        C18 26 59 12 106 14
        C158 15 199 29 201 50
        C203 74 162 88 111 87
        C61 87 20 75 18 51
      "
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />

    {/* Second scribble loop */}
    <path
      d="
        M22 48
        C27 25 66 17 111 18
        C158 18 193 30 196 49
        C199 68 161 82 112 83
        C64 83 29 72 22 48
      "
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      opacity="0.6"
    />

    {/* loose crossing stroke */}
    <path
      d="
        M32 68
        C72 82 147 80 184 57
      "
      stroke="currentColor"
      strokeWidth="0.8"
      strokeLinecap="round"
      opacity="0.4"
    />
  </svg>
)


/* =========================================================================
   SCRIBBLE UNDERLINE
   ========================================================================= */

export const ScribbleUnderline = ({
  className = 'w-48 h-8',
}) => (
  <svg
    viewBox="0 0 240 35"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="
        M8 22
        C45 15 75 13 111 16
        C150 18 188 16 232 8
      "
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />

    <path
      d="
        M10 27
        C52 19 84 19 119 21
        C157 23 196 19 229 13
      "
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      opacity="0.65"
    />

    <path
      d="
        M25 30
        C70 24 117 26 161 24
      "
      stroke="currentColor"
      strokeWidth="0.7"
      strokeLinecap="round"
      opacity="0.45"
    />
  </svg>
)


/* =========================================================================
   SCRIBBLE SWOOSH
   ========================================================================= */

export const ScribbleSwoosh = ({
  className = 'w-56 h-16',
}) => (
  <svg
    viewBox="0 0 300 80"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="
        M8 55
        C52 42 84 27 130 25
        C181 22 223 30 292 12
      "
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />

    <path
      d="
        M18 66
        C72 50 111 39 153 38
        C205 36 245 42 281 29
      "
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      opacity="0.7"
    />

    <path
      d="
        M57 69
        C106 53 163 50 213 51
      "
      stroke="currentColor"
      strokeWidth="0.8"
      strokeLinecap="round"
      opacity="0.45"
    />
  </svg>
)


/* =========================================================================
   CIRCULAR BADGE
   ========================================================================= */

export const CircularBadge = ({
  text = '• CREATIVE MINDS • REAL RESULT ',
  subIcon = 'globe',
  bgColor = 'bg-[#d4f15d]',
  textColor = 'text-[#071911]',
  className = 'w-28 h-28',
  rotate = true,
}) => {
  const uniqueId = useId().replace(/:/g, '')

  // Ensure text has trailing dot/space for seamless 360 loop
  const formattedText = text.trim().endsWith('•') || text.trim().endsWith('*')
    ? text
    : text.includes('•')
      ? text
      : `• ${text.trim()} • `

  return (
    <div
      className={`
        relative
        flex
        items-center
        justify-center
        rounded-full
        ${bgColor}
        select-none
        shadow-xl
        ${className}
      `}
    >

      {/* ===============================================================
          Circular text evenly distributed around 360 degrees
      ================================================================ */}
      <svg
        viewBox="0 0 100 100"
        className={`
          h-full
          w-full
          p-0.5
          ${rotate ? 'animate-spin-slow' : ''}
        `}
      >
        <defs>
          <path
            id={`circlePath-${uniqueId}`}
            d="
              M 50, 50
              m -37, 0
              a 37,37 0 1,1 74,0
              a 37,37 0 1,1 -74,0
            "
          />
        </defs>

        <text
          className={`
            ${textColor}
            fill-current
            font-sans
            font-black
            uppercase
          `}
          style={{
            fontSize: '8.2px',
            letterSpacing: '0.14em',
          }}
        >
          <textPath
            href={`#circlePath-${uniqueId}`}
            startOffset="0%"
            textLength="232"
            lengthAdjust="spacing"
          >
            {formattedText}
          </textPath>
        </text>
      </svg>

      {/* ===============================================================
          Center icon
      ================================================================ */}
      <div
        className={`
          absolute
          inset-0
          flex
          items-center
          justify-center
          ${textColor}
          pointer-events-none
        `}
      >
        {subIcon === 'globe' && (
          <svg
            viewBox="0 0 40 40"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-10 w-10"
          >
            {/* Outer Circle */}
            <circle cx="20" cy="20" r="14" strokeWidth="2" />

            {/* Horizontal Equator */}
            <line x1="6" y1="20" x2="34" y2="20" strokeWidth="1.8" />

            {/* Top / Bottom Latitudes */}
            <path d="M 8.5 13 Q 20 16 31.5 13" strokeWidth="1.4" />
            <path d="M 8.5 27 Q 20 24 31.5 27" strokeWidth="1.4" />

            {/* Center Vertical Meridian */}
            <line x1="20" y1="6" x2="20" y2="34" strokeWidth="1.8" />

            {/* Longitude Arcs */}
            <path d="M 20 6 C 13 12 13 28 20 34" strokeWidth="1.8" />
            <path d="M 20 6 C 27 12 27 28 20 34" strokeWidth="1.8" />
          </svg>
        )}

        {subIcon === 'star' && (
          <DoodleStar className="h-9 w-9" />
        )}
      </div>

    </div>
  )
}


/* =========================================================================
   POST IT TAG
   ========================================================================= */

export const PostItTag = ({
  text,
  className = '',
  rotation = 'rotate-2',
}) => (
  <div
    className={`
      relative
      inline-block
      bg-[#f8f5ee]
      px-4
      py-2
      text-[#081b13]
      shadow-md
      ${rotation}
      ${className}
    `}
  >

    {/* imperfect border */}
    <div
      className="
        pointer-events-none
        absolute
        inset-[2px]
        border
        border-[#081b13]/15
      "
    />

    <span
      className="
        relative
        font-marker
        text-xs
        tracking-wide
      "
    >
      {text}
    </span>

  </div>
)


/* =========================================================================
   LARGE QUOTE MARKS
   ========================================================================= */

export const LargeQuoteMarks = ({
  className = 'text-[#d4f15d]',
}) => (
  <svg
    viewBox="0 0 80 55"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path
      d="
        M7 7
        C3 14 2 21 3 29
        C5 42 14 49 27 50
        L27 39
        C20 38 17 34 17 29
        L27 29
        L27 7
        Z
      "
    />

    <path
      d="
        M45 7
        C41 14 40 21 41 29
        C43 42 52 49 65 50
        L65 39
        C58 38 55 34 55 29
        L65 29
        L65 7
        Z
      "
    />
  </svg>
)


/* =========================================================================
   HAND DRAWN CIRCLE WITH TEXT / JOURNEY STYLE
   Useful for your "THANK YOU..." style doodle
   ========================================================================= */

export const ScribbleTextCircle = ({
  children,
  className = 'w-64 h-32',
}) => (
  <div
    className={`
      relative
      flex
      items-center
      justify-center
      ${className}
    `}
  >

    <ScribbleCircle className="absolute inset-0 h-full w-full" />

    <div
      className="
        relative
        z-10
        max-w-[65%]
        text-center
        font-marker
        text-sm
        uppercase
        leading-tight
      "
    >
      {children}
    </div>

  </div>
)


/* =========================================================================
   HAND DRAWN CORNER ARROW
   Small arrow used near text
   ========================================================================= */

export const CornerArrow = ({
  className = 'w-12 h-12',
}) => (
  <svg
    viewBox="0 0 60 60"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="
        M8 49
        L49 8
      "
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />

    <path
      d="
        M29 8
        L49 8
        L49 29
      "
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* second loose stroke */}
    <path
      d="
        M10 50
        L50 9
      "
      stroke="currentColor"
      strokeWidth="0.8"
      strokeLinecap="round"
      opacity="0.45"
    />
  </svg>
)


/* =========================================================================
   LITTLE HAND DRAWN DASHES
   ========================================================================= */

export const DoodleDashes = ({
  className = 'w-12 h-8',
}) => (
  <svg
    viewBox="0 0 70 40"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M8 29 L23 15"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />

    <path
      d="M27 28 L40 12"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />

    <path
      d="M47 27 L61 10"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />

    <path
      d="M9 30 L23 16"
      stroke="currentColor"
      strokeWidth="0.7"
      strokeLinecap="round"
      opacity="0.4"
    />
  </svg>
)

/* =========================================================================
   CONTACT & SOCIAL DOODLES / ICONS
   ========================================================================= */

export const Thick3DArrow = ({ className = 'w-20 h-20' }) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    className={className}
  >
    <path
      d="M22 80L78 24"
      stroke="#071911"
      strokeWidth="13"
      strokeLinecap="square"
    />
    <path
      d="M58 24H80V47"
      stroke="#071911"
      strokeWidth="13"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
    <path
      d="M16 72L72 16"
      stroke="#d4f15d"
      strokeWidth="9"
      strokeLinecap="square"
    />
    <path
      d="M52 16H76V40"
      stroke="#d4f15d"
      strokeWidth="9"
      strokeLinecap="square"
    />
  </svg>
)

export const PhoneIcon = ({ className = 'h-5 w-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.11-.21c1.12.45 2.33.69 3.48.69a1 1 0 011 1v3.5a1 1 0 01-1 1C10.61 21.17 2.83 13.39 2.83 3.99a1 1 0 011-1h3.5a1 1 0 011 1c0 1.15.24 2.36.69 3.48a1 1 0 01-.21 1.11l-1.19 2.21z" />
  </svg>
)

export const MailIcon = ({ className = 'h-5 w-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    className={className}
  >
    <rect x="2.5" y="4" width="19" height="16" rx="1" />
    <path d="M3 6l9 7 9-7" />
  </svg>
)

export const LocationIcon = ({ className = 'h-5 w-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
  </svg>
)

export const GlobeIcon = ({ className = 'h-5 w-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    className={className}
  >
    <circle cx="12" cy="12" r="9.5" />
    <path d="M2.5 12h19" />
    <path d="M12 2.5c2.5 2.5 3.8 5.7 3.8 9.5S14.5 19 12 21.5c-2.5-2.5-3.8-5.7-3.8-9.5S9.5 5 12 2.5z" />
  </svg>
)

export const InstagramIcon = ({ className = 'h-3.5 w-3.5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    className={className}
  >
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle
      cx="17.3"
      cy="6.8"
      r="1"
      fill="currentColor"
      stroke="none"
    />
  </svg>
)

export const FacebookIcon = ({ className = 'h-3.5 w-3.5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M14 8h3V4h-3c-3.31 0-5 1.69-5 5v3H6v4h3v8h4v-8h3l1-4h-4V9c0-.55.45-1 1-1z" />
  </svg>
)

export const YoutubeIcon = ({ className = 'h-3.5 w-3.5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 00.5 6.2 31 31 0 000 12a31 31 0 00.5 5.8 3 3 0 002.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 002.1-2.1A31 31 0 0024 12a31 31 0 00-.5-5.8zM9.6 15.9V8.1l6.8 3.9-6.8 3.9z" />
  </svg>
)

export const LinkedinIcon = ({ className = 'h-3.5 w-3.5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M5.2 3.2A2.2 2.2 0 113 1a2.2 2.2 0 012.2 2.2zM3.3 7h3.8v13.7H3.3V7zm6.2 0h3.6v1.9h.1a4 4 0 013.6-2.2c3.8 0 4.5 2.5 4.5 5.8v8.2h-3.8v-7.3c0-1.7 0-3.9-2.4-3.9s-2.7 1.8-2.7 3.8v7.4H9.5V7z" />
  </svg>
)

/* =========================================================================
   DEFAULT EXPORT
   ========================================================================= */

export default {
  ArrowUpRight,
  DesignArrow,
  DoodleBurst,
  DoodleCurvedArrow,
  ScribbleArrow,
  DoodleStar,
  DoodleSpark,
  ScribbleCircle,
  ScribbleUnderline,
  ScribbleSwoosh,
  CircularBadge,
  PostItTag,
  LargeQuoteMarks,
  ScribbleTextCircle,
  CornerArrow,
  DoodleDashes,
  Thick3DArrow,
  PhoneIcon,
  MailIcon,
  LocationIcon,
  GlobeIcon,
  InstagramIcon,
  FacebookIcon,
  YoutubeIcon,
  LinkedinIcon,
}