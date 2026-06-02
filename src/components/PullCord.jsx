import { motion, useMotionValue, useTransform, useSpring, animate } from 'framer-motion'
import { useState, useRef } from 'react'

export default function PullCord({ theme, toggleTheme }) {
  const isDark = theme === 'dark'
  const [pulled, setPulled] = useState(false)
  const [animating, setAnimating] = useState(false)

  // Drag coordinates and dynamics
  const dragY = useMotionValue(0)
  const isDraggingRef = useRef(false)

  // Elastic spring to make the cord wire bend and snap like rubber/metal cord!
  const springY = useSpring(dragY, { stiffness: 350, damping: 14 })

  // Cord line height expands as you pull (made base length 240px instead of 120px!)
  const cordHeight = useTransform(springY, (y) => 240 + y)

  function onDragStart() {
    isDraggingRef.current = true
  }

  function onDragEnd(event, info) {
    isDraggingRef.current = false
    if (info.offset.y > 45) {
      // Pulled threshold exceeded! Trigger theme switch
      setPulled(true)
      toggleTheme()
      // Snap back animation helper
      setTimeout(() => setPulled(false), 450)
    }
  }

  // Auto pull animation triggered on click
  function handleToggleClick() {
    if (animating || isDraggingRef.current) return
    setAnimating(true)
    setPulled(true)

    // Stage 1: Auto pull down to 70px
    animate(dragY, 70, {
      type: 'spring',
      stiffness: 280,
      damping: 12,
      onComplete: () => {
        // Toggle the mode at the peak extension
        toggleTheme()

        // Stage 2: Snaps/recoils back elastic-style to 0
        animate(dragY, 0, {
          type: 'spring',
          stiffness: 320,
          damping: 10,
          onComplete: () => {
            setPulled(false)
            setAnimating(false)
          }
        })
      }
    })
  }

  return (
    <div className="fixed top-0 right-6 z-[90] flex flex-col items-center select-none pointer-events-none md:right-10">
      {/* Interactive pulling assembly */}
      <motion.div
        drag="y"
        dragConstraints={{ top: 0, bottom: 85 }}
        dragElastic={0.4}
        dragTransition={{ bounceStiffness: 400, bounceDamping: 18 }}
        onDragStart={onDragStart}
        onDragEnd={onDragEnd}
        onClick={handleToggleClick}
        style={{ y: dragY }}
        className="pointer-events-auto flex flex-col items-center cursor-pointer group"
      >
        {/* String/wire leading to the DBH Pendant */}
        <svg
          width="4"
          style={{ height: cordHeight }}
          className="transition-all duration-75"
        >
          <motion.line
            x1="2"
            y1="0"
            x2="2"
            y2="100%"
            stroke={isDark ? '#FFA586' : '#242F49'}
            strokeWidth="2.5"
            className="transition-colors duration-500"
          />
        </svg>

        {/* DBH Pendant Designer Lamp */}
        <motion.div
          animate={{
            scale: pulled ? [1, 0.92, 1.04, 1] : 1,
            rotate: pulled ? [0, -12, 10, -5, 2, 0] : 0,
            y: pulled ? [0, 8, -4, 0] : 0,
          }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="relative h-[84px] w-[74px]"
        >
          {svgIcon(isDark, pulled)}
        </motion.div>
      </motion.div>

      {/* Guide label */}
      <span className="mt-4 text-[9px] font-700 uppercase tracking-widest text-theme-muted writing-mode-vertical" style={{ writingMode: 'vertical-rl' }}>
        ТЯНИ ИЛИ КЛИКНИ НА ЛАМПУ
      </span>
    </div>
  )
}

function svgIcon(isDark, pulled) {
  return (
    <svg
      width="74"
      height="84"
      viewBox="0 0 74 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="drop-shadow-[0_12px_24px_rgba(0,0,0,0.4)]"
    >
      <defs>
        {/* Matte-Black Dome Metallic gradient */}
        <radialGradient id="shade-grad" cx="40%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#4B5563" />
          <stop offset="50%" stopColor="#1F2937" />
          <stop offset="100%" stopColor="#0F172A" />
        </radialGradient>

        {/* Polished Brass/Gold Collar connector */}
        <linearGradient id="brass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#B45309" />
          <stop offset="35%" stopColor="#FBBF24" />
          <stop offset="70%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#92400E" />
        </linearGradient>

        {/* Dark theme: warm glowing sunset golden-white bulb */}
        <radialGradient id="glass-dark" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="30%" stopColor="#FFFBEB" />
          <stop offset="65%" stopColor="#FCD34D" />
          <stop offset="90%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </radialGradient>

        {/* Light theme: soft cool moonish white/silver glass bulb */}
        <radialGradient id="glass-light" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#94A3B8" />
        </radialGradient>

        {/* Intense radial glow for Dark mode */}
        <filter id="glow-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Brass collar pipe stem */}
      <rect x="34" y="0" width="6" height="15" rx="1.5" fill="url(#brass)" />

      {/* Sphere glow behind the bulb (Only in dark mode) */}
      {isDark && (
        <circle
          cx="37"
          cy="51"
          r="16"
          fill="#FCD34D"
          opacity="0.65"
          filter="url(#glow-blur)"
        />
      )}

      {/* Frosted Glass Bulb peeking out slightly from underneath */}
      <circle
        cx="37"
        cy="51"
        r="17"
        fill={isDark ? 'url(#glass-dark)' : 'url(#glass-light)'}
        stroke={isDark ? 'rgba(251,191,36,0.3)' : 'rgba(255,255,255,0.6)'}
        strokeWidth="0.5"
        className="transition-all duration-500"
      />

      {/* Matte-Black Dome Bell Shade */}
      {/* Top collar flange */}
      <path d="M 27 15 H 47 V 24 H 27 Z" fill="url(#shade-grad)" />
      {/* Main bell dome curve */}
      <path
        d="M 27 24 H 47 V 26 C 58 26 67 33 67 50 H 7 C 7 33 16 26 27 26 Z"
        fill="url(#shade-grad)"
        stroke="rgba(255,255,255,0.06)"
        strokeWidth="0.5"
      />
      {/* Bottom rim specular edge highlight */}
      <path
        d="M 7 50 H 67"
        stroke={isDark ? 'rgba(255,165,134,0.15)' : 'rgba(255,255,255,0.25)'}
        strokeWidth="1.5"
        opacity="0.8"
      />
    </svg>
  )
}
