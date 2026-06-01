import { useRef } from 'react'
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion'

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, 220])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.82])
  const rotX = useTransform(scrollYProgress, [0, 1], [0, 18])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  // mouse-driven 3D tilt
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 150, damping: 18 })
  const rotateXm = useSpring(useTransform(my, [-0.5, 0.5], [12, -12]), { stiffness: 150, damping: 18 })

  function onMove(e) {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }

  return (
    <section
      ref={ref}
      className="perspective relative flex min-h-screen items-center justify-center px-5 pt-28"
    >
      <motion.div
        style={{ y, scale, rotateX: rotX, opacity, transformStyle: 'preserve-3d' }}
        className="mx-auto w-full max-w-5xl text-center"
      >
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-500 tracking-wide text-white/80"
        >
          <span className="h-2 w-2 rounded-full bg-peach animate-pulse" />
          Каталог в стиле Liquid Glass · 3D Motion
        </motion.span>

        <h1 className="mt-6 font-display text-[13vw] font-800 leading-[0.92] tracking-tight sm:text-7xl md:text-[88px]">
          <span className="text-gradient">Жидкое стекло</span>
          <br />
          <span className="text-white">в движении</span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-base text-white/65 sm:text-lg">
          Листай каталог с плавной 3D-анимацией. Каждая карточка — это
          стеклянная поверхность, отражающая свет и реагирующая на движение.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <button className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-peach to-crimson px-7 py-3.5 font-600 text-ink-900 shadow-[0_10px_30px_rgba(181,26,43,0.45)] transition active:scale-95">
            <span className="relative z-10">Открыть каталог</span>
          </button>
          <button className="glass rounded-2xl px-7 py-3.5 font-500 text-white/90 transition hover:bg-white/10">
            Смотреть демо
          </button>
        </div>

        {/* 3D glass widget — Moon card inspired */}
        <div className="mt-16 flex justify-center" style={{ transformStyle: 'preserve-3d' }}>
          <motion.div
            onMouseMove={onMove}
            onMouseLeave={() => {
              mx.set(0)
              my.set(0)
            }}
            style={{ rotateY, rotateX: rotateXm, transformStyle: 'preserve-3d' }}
            className="glass-strong liquid-sheen relative w-[300px] rounded-[42px] p-5 text-left animate-float"
          >
            <div
              className="h-44 w-full rounded-[30px] bg-cover bg-center"
              style={{
                backgroundImage:
                  'url(https://images.unsplash.com/photo-1532274402911-5a369e4c4bb5?q=80&w=800&auto=format&fit=crop)',
                transform: 'translateZ(40px)',
              }}
            />
            <div style={{ transform: 'translateZ(60px)' }} className="px-2">
              <p className="mt-5 text-xs uppercase tracking-widest text-white/50">
                destination
              </p>
              <h3 className="font-display text-4xl font-700">Moon</h3>
              <p className="mt-2 text-sm text-white/60">22–31 July · Moonish 988C</p>
              <p className="mt-3 text-2xl font-600">$12 999</p>
              <button className="mt-4 w-full rounded-2xl bg-ink-900/80 py-3 font-500 text-white backdrop-blur">
                 Pay
              </button>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs tracking-widest text-white/40"
      >
        ↓ ЛИСТАЙ ВНИЗ
      </motion.div>
    </section>
  )
}
