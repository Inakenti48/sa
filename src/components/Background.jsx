import { motion, useScroll, useTransform } from 'framer-motion'

export default function Background({ theme = 'dark' }) {
  const { scrollYProgress } = useScroll()
  const y1 = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const y2 = useTransform(scrollYProgress, [0, 1], ['0%', '-25%'])
  const rot = useTransform(scrollYProgress, [0, 1], [0, 60])

  const isDark = theme === 'dark'

  return (
    <div
      className={`fixed inset-0 -z-10 overflow-hidden transition-all duration-700 ${
        isDark ? 'bg-gradient-animated-dark' : 'bg-gradient-animated-light'
      }`}
    >
      {/* Dynamic Aurora Blobs */}
      <motion.div
        style={{ y: y1 }}
        className="absolute -top-40 -left-32 h-[55vw] w-[55vw] rounded-full blur-[120px] opacity-40 animate-aurora"
      >
        <div
          className={`h-full w-full rounded-full transition-colors duration-700 ${
            isDark ? 'bg-[#B51A2B]' : 'bg-[#e74c3c]'
          }`}
        />
      </motion.div>

      <motion.div
        style={{ y: y2 }}
        className="absolute top-1/3 -right-40 h-[50vw] w-[50vw] rounded-full blur-[130px] opacity-40 animate-aurora"
      >
        <div
          className={`h-full w-full rounded-full transition-colors duration-700 ${
            isDark ? 'bg-[#FFA586]' : 'bg-[#2980b9]'
          }`}
        />
      </motion.div>

      <motion.div
        style={{ rotate: rot }}
        className="absolute bottom-[-20%] left-1/4 h-[45vw] w-[45vw] rounded-full blur-[140px] opacity-30 animate-aurora"
      >
        <div
          className={`h-full w-full rounded-full transition-colors duration-700 ${
            isDark ? 'bg-[#541A2E]' : 'bg-[#8e44ad]'
          }`}
        />
      </motion.div>

      {/* Noise filter */}
      <div
        className="absolute inset-0 opacity-[0.04] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  )
}
