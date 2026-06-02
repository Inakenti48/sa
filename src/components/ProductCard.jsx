import { useRef } from 'react'
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion'

export default function ProductCard({ product, onAdd, onSelect }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  // scroll-driven 3D entrance: rise, scale, rotate
  const y = useTransform(scrollYProgress, [0, 0.45], [120, 0])
  const scale = useTransform(scrollYProgress, [0, 0.45], [0.85, 1])
  const rotX = useTransform(scrollYProgress, [0, 0.45, 1], [22, 0, -10])
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1])

  // mouse tilt
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 160, damping: 16 })
  const rotateXm = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 160, damping: 16 })
  const glare = useTransform(mx, [-0.5, 0.5], ['10%', '90%'])

  function onMove(e) {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }

  return (
    <motion.div
      ref={ref}
      style={{ y, scale, rotateX: rotX, opacity }}
      className="perspective"
    >
      <motion.article
        onMouseMove={onMove}
        onMouseLeave={() => {
          mx.set(0)
          my.set(0)
        }}
        onClick={() => onSelect?.(product)}
        style={{ rotateY, rotateX: rotateXm, transformStyle: 'preserve-3d' }}
        className="glass-strong liquid-sheen group relative overflow-hidden rounded-[34px] p-3 cursor-pointer"
      >
        {/* moving glare */}
        <motion.div
          style={{ left: glare }}
          className="pointer-events-none absolute -top-1/2 h-[200%] w-32 -translate-x-1/2 rotate-12 bg-white/15 blur-2xl"
        />

        <div
          className="relative h-56 w-full overflow-hidden rounded-[26px] bg-cover bg-center"
          style={{ backgroundImage: `url(${product.img})`, transform: 'translateZ(34px)' }}
        >
          <span className="absolute left-3 top-3 glass rounded-full px-3 py-1 text-xs font-500 text-white/90">
            🕒 {product.time}
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation()
            }}
            className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full glass text-white/80 transition hover:text-peach"
          >
            ♥
          </button>
        </div>

        <div style={{ transform: 'translateZ(48px)' }} className="px-3 pb-2 pt-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-xl font-700 leading-tight">{product.name}</h3>
            <span className="shrink-0 text-xs text-peach font-semibold">★ {product.rating}</span>
          </div>
          <p className="mt-1 text-sm text-theme-secondary">{product.desc}</p>

          <div className="mt-5 flex items-center justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-theme-muted">Цена</p>
              <p className="font-display text-2xl font-700">{product.price} ₽</p>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation()
                onAdd?.(product)
              }}
              className="flex items-center gap-2 rounded-2xl bg-gradient-to-br from-peach to-crimson px-5 py-3 font-600 text-ink-900 shadow-[0_8px_24px_rgba(181,26,43,0.4)] transition active:scale-95"
            >
              В корзину <span className="text-lg leading-none">+</span>
            </button>
          </div>
        </div>
      </motion.article>
    </motion.div>
  )
}
