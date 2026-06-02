import { motion, useMotionValue, useTransform, useSpring, animate } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'

export default function PullCord({ theme, toggleTheme }) {
  const isDark = theme === 'dark'
  const [pulled, setPulled] = useState(false)
  const [animating, setAnimating] = useState(false)

  // Drag coordinates and dynamics
  const dragY = useMotionValue(0)
  const isDraggingRef = useRef(false)

  // Spring-based elastic cord wire stretching
  const springY = useSpring(dragY, { stiffness: 350, damping: 14 })

  // Cord line height expands as you pull (made base length 680px for an exceptionally long designer pendant!)
  const cordHeight = useTransform(springY, (y) => 680 + y * 1.6)

  // Mouse hover sway tracking
  const mouseSwayRotate = useMotionValue(0)
  const springSway = useSpring(mouseSwayRotate, { stiffness: 120, damping: 12 })

  // Idle wind sway tracking (gentle persistent ambient swaying)
  const windSway = useMotionValue(0)

  useEffect(() => {
    // Start continuous gentle background swing like warm summer wind
    const controls = animate(windSway, [-3, 3, -3], {
      ease: 'easeInOut',
      duration: 5.5, // extremely slow and smooth 5.5s oscillation
      repeat: Infinity,
    })
    return () => controls.stop()
  }, [])

  // Combine both proximity sway and background wind sway for max physics realism
  const combinedSway = useTransform([springSway, windSway], ([sway, wind]) => sway + wind)

  function onDragStart() {
    isDraggingRef.current = true
  }

  function onDragEnd(event, info) {
    isDraggingRef.current = false
    if (info.offset.y > 60) {
      setPulled(true)
      toggleTheme()
      setTimeout(() => setPulled(false), 450)
    }
  }

  // Auto pull animation triggered on click/tap
  function handleToggleClick() {
    if (animating || isDraggingRef.current) return
    setAnimating(true)
    setPulled(true)

    // Stage 1: Auto pull down to 110px with a heavy, stretchier elastic pull
    animate(dragY, 110, {
      type: 'spring',
      stiffness: 120, // Lower stiffness for slower, more physical stretching
      damping: 18,    // Smooth and deliberate
      onComplete: () => {
        toggleTheme()

        // Stage 2: Snaps/recoils back elastic-style to 0
        animate(dragY, 0, {
          type: 'spring',
          stiffness: 280,
          damping: 15,
          onComplete: () => {
            setPulled(false)
            setAnimating(false)
          }
        })
      }
    })
  }

  // Tracks cursor position and sways the lamp in that direction!
  function handleMouseMove(e) {
    if (isDraggingRef.current || animating) return
    const rect = e.currentTarget.getBoundingClientRect()
    // Calculate cursor offset relative to horizontal center of container (width 240px)
    const centerX = rect.left + rect.width / 2
    const offsetX = e.clientX - centerX
    // Map offset to rotation (max 18 degrees swing)
    const targetRotation = (offsetX / (rect.width / 2)) * 18
    mouseSwayRotate.set(targetRotation)
  }

  // Softly returns the lamp to static 0 center when cursor leaves
  function handleMouseLeave() {
    if (isDraggingRef.current || animating) return
    animate(mouseSwayRotate, 0, {
      type: 'spring',
      stiffness: 100,
      damping: 10,
    })
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="fixed top-0 left-6 z-[90] flex flex-col items-center select-none pointer-events-auto w-[240px] md:left-10"
    >
      {/* String/wire leading to the DBH Pendant */}
      <svg
        width="4"
        style={{ height: cordHeight }}
        className="transition-all duration-75 pointer-events-none"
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

      {/* Interactive pulling assembly */}
      <motion.div
        drag="y"
        dragConstraints={{ top: 0, bottom: 130 }}
        dragElastic={0.4}
        dragTransition={{ bounceStiffness: 400, bounceDamping: 18 }}
        onDragStart={onDragStart}
        onDragEnd={onDragEnd}
        onClick={handleToggleClick}
        style={{ y: dragY, rotate: combinedSway }}
        className="pointer-events-auto flex flex-col items-center cursor-pointer group -mt-1 origin-top"
      >
        {/* DBH Pendant Designer Lamp Container (widened to 240px to fit volumetric light cone) */}
        <motion.div
          animate={{
            scale: pulled ? [1, 0.92, 1.04, 1] : 1,
            rotate: pulled ? [0, -12, 10, -5, 2, 0] : 0,
            y: pulled ? [0, 8, -4, 0] : 0,
          }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="relative h-[340px] w-[240px]"
        >
          {svgIcon(isDark, pulled)}
        </motion.div>
      </motion.div>
    </div>
  )
}

function svgIcon(isDark, pulled) {
  return (
    <svg
      width="240"
      height="340"
      viewBox="0 0 240 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Matte-Black Dome Metallic gradient */}
        <radialGradient id="shade-grad" cx="48%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#4B5563" />
          <stop offset="50%" stopColor="#1F2937" />
          <stop offset="100%" stopColor="#0B0F19" />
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

        {/* Volumetric Light Beam Gradient (Downward fading cone of light) */}
        <linearGradient id="light-beam-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FCD34D" stopOpacity="0.4" />
          <stop offset="30%" stopColor="#F59E0B" stopOpacity="0.18" />
          <stop offset="70%" stopColor="#F59E0B" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </linearGradient>

        {/* Intense radial glow for Dark mode */}
        <filter id="glow-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>

        {/* Smoky blur filter for soft volumetric light cone edges */}
        <filter id="beam-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>

      {/* Volumetric Cone / Triangle of Light (Only in Dark mode, projecting downward) */}
      {isDark && (
        <polygon
          points="103,51 137,51 225,320 15,320"
          fill="url(#light-beam-grad)"
          filter="url(#beam-blur)"
          className="transition-opacity duration-700"
        />
      )}

      {/* Brass collar pipe stem (Centered at x=120) */}
      <rect x="117" y="0" width="6" height="15" rx="1.5" fill="url(#brass)" />

      {/* Sphere glow behind the bulb (Only in dark mode) */}
      {isDark && (
        <circle
          cx="120"
          cy="51"
          r="16"
          fill="#FCD34D"
          opacity="0.65"
          filter="url(#glow-blur)"
        />
      )}

      {/* Frosted Glass Bulb peeking out slightly from underneath */}
      <circle
        cx="120"
        cy="51"
        r="17"
        fill={isDark ? 'url(#glass-dark)' : 'url(#glass-light)'}
        stroke={isDark ? 'rgba(251,191,36,0.3)' : 'rgba(255,255,255,0.6)'}
        strokeWidth="0.5"
        className="transition-all duration-500"
      />

      {/* Matte-Black Dome Bell Shade */}
      {/* Top collar flange */}
      <path d="M 110 15 H 130 V 24 H 110 Z" fill="url(#shade-grad)" />
      {/* Main bell dome curve (re-centered at x=120) */}
      <path
        d="M 110 24 H 130 V 26 C 141 26 150 33 150 50 H 90 C 90 33 99 26 110 26 Z"
        fill="url(#shade-grad)"
        stroke="rgba(255,255,255,0.06)"
        strokeWidth="0.5"
      />
      {/* Bottom rim specular edge highlight */}
      <path
        d="M 90 50 H 150"
        stroke={isDark ? 'rgba(255,165,134,0.15)' : 'rgba(255,255,255,0.25)'}
        strokeWidth="1.5"
        opacity="0.8"
      />
    </svg>
  )
}
