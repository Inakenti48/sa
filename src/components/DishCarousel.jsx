import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, animate } from 'framer-motion'
import { dishes } from '../data/dishes'

export default function DishCarousel({ onAdd }) {
  const n = dishes.length
  const theta = 360 / n
  const radius = 340

  const rotation = useMotionValue(0)
  const [index, setIndex] = useState(0)
  const drag = useRef({ active: false, startX: 0, base: 0 })

  // keep index in sync with rotation (mod n)
  function syncIndex(rot) {
    const raw = Math.round(-rot / theta)
    const i = ((raw % n) + n) % n
    setIndex(i)
  }

  function snapTo(targetIndex) {
    const target = -targetIndex * theta
    animate(rotation, target, { type: 'spring', stiffness: 120, damping: 20 })
  }

  function go(dir) {
    const raw = Math.round(-rotation.get() / theta) + dir
    animate(rotation, -raw * theta, { type: 'spring', stiffness: 120, damping: 20 })
    setIndex(((raw % n) + n) % n)
  }

  // pointer / swipe handling — swipe right rotates dishes in a circle
  function onPointerDown(e) {
    drag.current = { active: true, startX: e.clientX, base: rotation.get() }
    e.currentTarget.setPointerCapture?.(e.pointerId)
  }
  function onPointerMove(e) {
    if (!drag.current.active) return
    const dx = e.clientX - drag.current.startX
    const next = drag.current.base + dx * 0.35
    rotation.set(next)
    syncIndex(next)
  }
  function onPointerUp() {
    if (!drag.current.active) return
    drag.current.active = false
    const raw = Math.round(-rotation.get() / theta)
    animate(rotation, -raw * theta, { type: 'spring', stiffness: 140, damping: 22 })
    setIndex(((raw % n) + n) % n)
  }

  // keyboard arrows
  useEffect(() => {
    const h = (e) => {
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [])

  const active = dishes[index]

  return (
    <div className="relative w-full select-none">
      {/* glowing plate halo */}
      <div className="pointer-events-none absolute left-1/2 top-[150px] -z-10 h-[360px] w-[360px] -translate-x-1/2 rounded-full bg-gradient-to-br from-peach/40 to-crimson/40 blur-[90px]" />

      {/* 3D circular ring */}
      <div
        className="relative mx-auto h-[420px] w-full cursor-grab touch-none active:cursor-grabbing"
        style={{ perspective: '1200px' }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
      >
        <motion.div
          className="absolute left-1/2 top-[60px] h-[300px] w-[300px]"
          style={{
            transformStyle: 'preserve-3d',
            rotateY: rotation,
            x: '-50%',
          }}
        >
          {dishes.map((d, i) => {
            const isActive = i === index
            return (
              <div
                key={d.id}
                className="absolute inset-0 grid place-items-center"
                style={{
                  transform: `rotateY(${i * theta}deg) translateZ(${radius}px)`,
                  transformStyle: 'preserve-3d',
                }}
              >
                <motion.div
                  animate={{
                    scale: isActive ? 1 : 0.7,
                    opacity: isActive ? 1 : 0.45,
                  }}
                  transition={{ type: 'spring', stiffness: 150, damping: 20 }}
                  className="relative h-[300px] w-[300px]"
                >
                  <div
                    className={`h-full w-full rounded-full bg-cover bg-center shadow-2xl ${
                      isActive ? 'ring-4 ring-white/30' : 'ring-2 ring-white/10'
                    }`}
                    style={{
                      backgroundImage: `url(${d.img})`,
                      boxShadow: isActive
                        ? '0 30px 70px rgba(181,26,43,0.5), inset 0 2px 12px rgba(255,255,255,0.3)'
                        : '0 12px 30px rgba(0,0,0,0.5)',
                    }}
                  />
                  {/* glossy glass highlight on the plate */}
                  <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-tl from-transparent via-transparent to-white/30 opacity-60" />
                </motion.div>
              </div>
            )
          })}
        </motion.div>

        {/* arrows */}
        <button
          onClick={() => go(-1)}
          className="absolute left-2 top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full glass-strong text-xl text-white/90 transition hover:text-peach sm:left-6"
          aria-label="Предыдущее блюдо"
        >
          ‹
        </button>
        <button
          onClick={() => go(1)}
          className="absolute right-2 top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full glass-strong text-xl text-white/90 transition hover:text-peach sm:right-6"
          aria-label="Следующее блюдо"
        >
          ›
        </button>
      </div>

      {/* active dish info — changes as plates circle */}
      <div className="relative mx-auto mt-2 max-w-md px-4 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -20, filter: 'blur(8px)' }}
            transition={{ duration: 0.35 }}
          >
            <div className="mb-2 flex items-center justify-center gap-3 text-sm text-theme-secondary">
              <span className="text-peach font-semibold">★ {active.rating}</span>
              <span>·</span>
              <span>{active.time}</span>
            </div>
            <h3 className="font-display text-4xl font-800">{active.name}</h3>
            <p className="mx-auto mt-3 max-w-sm text-theme-secondary">{active.desc}</p>
            <div className="mt-6 flex items-center justify-center gap-4">
              <span className="font-display text-3xl font-700">{active.price} ₽</span>
              <button
                onClick={() => onAdd?.(active)}
                className="flex items-center gap-2 rounded-2xl bg-gradient-to-br from-peach to-crimson px-6 py-3.5 font-600 text-ink-900 shadow-[0_10px_30px_rgba(181,26,43,0.45)] transition active:scale-95"
              >
                В корзину <span className="text-lg leading-none">+</span>
              </button>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* dots */}
        <div className="mt-7 flex items-center justify-center gap-2">
          {dishes.map((d, i) => (
            <button
              key={d.id}
              onClick={() => snapTo(i)}
              className={`h-2 rounded-full transition-all ${
                i === index ? 'w-7 bg-peach' : 'w-2 bg-peach/30 hover:bg-peach/60'
              }`}
              aria-label={`Перейти к блюду ${i + 1}`}
            />
          ))}
        </div>
        <p className="mt-4 text-xs tracking-widest text-theme-muted">
          ↔ ЛИСТАЙ ПО КРУГУ ВПРАВО
        </p>
      </div>
    </div>
  )
}
