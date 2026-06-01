import { motion, useScroll, useTransform } from 'framer-motion'

export default function Background() {
  const { scrollYProgress } = useScroll()
  const y1 = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const y2 = useTransform(scrollYProgress, [0, 1], ['0%', '-30%'])
  const rot = useTransform(scrollYProgress, [0, 1], [0, 90])

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-ink-900">
      {/* base gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 90% at 80% -10%, #242F49 0%, #161E2F 45%, #0d1320 100%)',
        }}
      />

      {/* aurora blobs */}
      <motion.div
        style={{ y: y1 }}
        className="absolute -top-40 -left-32 h-[55vw] w-[55vw] rounded-full blur-[120px] opacity-50 animate-aurora"
      >
        <div className="h-full w-full rounded-full bg-[#B51A2B]" />
      </motion.div>

      <motion.div
        style={{ y: y2 }}
        className="absolute top-1/3 -right-40 h-[50vw] w-[50vw] rounded-full blur-[130px] opacity-45 animate-aurora"
      >
        <div className="h-full w-full rounded-full bg-[#FFA586]" />
      </motion.div>

      <motion.div
        style={{ rotate: rot }}
        className="absolute bottom-[-20%] left-1/4 h-[45vw] w-[45vw] rounded-full blur-[140px] opacity-40 animate-aurora"
      >
        <div className="h-full w-full rounded-full bg-[#541A2E]" />
      </motion.div>

      {/* subtle grain / noise */}
      <div
        className="absolute inset-0 opacity-[0.05] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  )
}
