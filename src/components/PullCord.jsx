import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'
import { useState } from 'react'

export default function PullCord({ theme, toggleTheme }) {
  const isDark = theme === 'dark'
  const [pulled, setPulled] = useState(false)

  // Drag coordinates and dynamics
  const dragY = useMotionValue(0)
  // Elastic spring to make the cord wire bend and snap like rubber/metal cord!
  const springY = useSpring(dragY, { stiffness: 350, damping: 15 })

  // Cord line height expands as you pull
  const cordHeight = useTransform(springY, (y) => 120 + y)

  function onDragEnd(event, info) {
    if (info.offset.y > 45) {
      // Pulled threshold exceeded! Trigger theme switch
      setPulled(true)
      toggleTheme()
      // Snap back animation helper
      setTimeout(() => setPulled(false), 400)
    }
  }

  return (
    <div className="fixed top-0 right-6 z-[90] flex flex-col items-center select-none pointer-events-none md:right-10">
      {/* Interactive pulling assembly */}
      <motion.div
        drag="y"
        dragConstraints={{ top: 0, bottom: 80 }}
        dragElastic={0.4}
        dragTransition={{ bounceStiffness: 400, bounceDamping: 18 }}
        onDragEnd={onDragEnd}
        style={{ y: dragY }}
        className="pointer-events-auto flex flex-col items-center cursor-row-resize group"
      >
        {/* String/wire leading to the lamp */}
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
            strokeWidth="2"
            strokeDasharray="2 2"
            className="transition-colors duration-500"
          />
        </svg>

        {/* Small mounting socket cap */}
        <div className={`h-2.5 w-4 rounded-t-md transition-colors duration-500 ${
          isDark ? 'bg-[#384358]' : 'bg-[#FFA586]'
        }`} />

        {/* Hanging bulb/pendant lamp - Liquid Glass style */}
        <motion.div
          animate={{
            scale: pulled ? [1, 0.88, 1.05, 1] : 1,
            rotate: pulled ? [0, -6, 6, -3, 0] : 0,
          }}
          transition={{ duration: 0.4 }}
          className={`glass relative flex h-14 w-14 items-center justify-center rounded-full border shadow-lg transition-all duration-500 ${
            isDark
              ? 'border-peach/35 bg-gradient-to-br from-peach/20 to-transparent shadow-peach/30'
              : 'border-indigo-500/25 bg-gradient-to-br from-indigo-500/10 to-transparent shadow-indigo-400/20'
          }`}
          style={{
            boxShadow: isDark
              ? '0 10px 25px rgba(255, 165, 134, 0.45), inset 0 2px 8px rgba(255, 255, 255, 0.25)'
              : '0 10px 25px rgba(99, 102, 241, 0.2), inset 0 2px 8px rgba(255, 255, 255, 0.6)'
          }}
        >
          {/* Bulb filament glow */}
          <div className={`absolute inset-3 rounded-full blur-[8px] transition-all duration-500 ${
            isDark ? 'bg-peach/60 opacity-100 scale-110' : 'bg-transparent opacity-0 scale-75'
          }`} />

          {/* Icon (Sun/Moon representing light/dark state) */}
          <span className="relative z-10 text-2xl transition-transform duration-500 group-hover:scale-110">
            {isDark ? '☀️' : '🌙'}
          </span>

          {/* Tiny pulling ring bead at the bottom */}
          <div className={`absolute bottom-[-10px] left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full transition-colors duration-500 ${
            isDark ? 'bg-peach' : 'bg-indigo-500'
          }`} />
        </motion.div>
      </motion.div>

      {/* Guide label that fades out */}
      <span className="mt-4 text-[9px] font-700 uppercase tracking-widest text-theme-muted writing-mode-vertical" style={{ writingMode: 'vertical-rl' }}>
        ТЯНИ ДЛЯ СМЕНЫ ТЕМЫ
      </span>
    </div>
  )
}
