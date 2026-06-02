import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { gsap } from 'gsap'
import { dishes } from '../data/dishes'

export default function DishCarousel({ onAdd, onSelectDish }) {
  const pizzaDishes = dishes.filter(d => d.cat === 'pizza')
  const n = pizzaDishes.length
  const theta = 360 / n

  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const radius = isMobile ? 180 : 340

  const containerRef = useRef(null)
  const ringRef = useRef(null)
  const [index, setIndex] = useState(0)

  // Keep a mutable state object for GSAP targeting to avoid state-trigger overhead
  const state = useRef({
    rotation: 0,
    isDragging: false,
    startX: 0,
    baseRot: 0,
    velocity: 0,
    lastX: 0,
    lastTime: 0,
    hoverPaused: false,
  })

  // Keep GSAP Tween ref for continuous auto rotation
  const autoTween = useRef(null)

  function getIndexForRotation(rot) {
    const raw = Math.round(-rot / theta)
    return ((raw % n) + n) % n
  }

  // Animates the ring rotation to the target index smoothly
  function snapToIndex(targetIndex) {
    const currentRot = state.current.rotation
    const baseTarget = -targetIndex * theta
    // Calculate direct shortest rotation mapping
    const currentModulo = Math.round(currentRot / 360) * 360
    let targetRot = currentModulo + (baseTarget % 360)

    if (targetRot - currentRot > 180) targetRot -= 360
    if (targetRot - currentRot < -180) targetRot += 360

    if (autoTween.current) autoTween.current.kill()

    autoTween.current = gsap.to(state.current, {
      rotation: targetRot,
      duration: 0.85,
      ease: 'power2.out',
      onUpdate: () => {
        if (ringRef.current) {
          gsap.set(ringRef.current, { rotateY: state.current.rotation })
        }
        setIndex(getIndexForRotation(state.current.rotation))
      },
      onComplete: () => {
        // Resume slow auto scroll after snapping if pointer is not hovering
        if (!state.current.hoverPaused && !state.current.isDragging) {
          startAutoScroll()
        }
      }
    })
  }

  // Starts the slow background rotation
  function startAutoScroll() {
    if (state.current.isDragging) return
    if (autoTween.current) autoTween.current.kill()

    autoTween.current = gsap.to(state.current, {
      rotation: '-=360',
      duration: 40, // 40 seconds per revolution
      ease: 'none',
      repeat: -1,
      onUpdate: () => {
        if (ringRef.current) {
          gsap.set(ringRef.current, { rotateY: state.current.rotation })
        }
        setIndex(getIndexForRotation(state.current.rotation))
      }
    })

    if (state.current.hoverPaused) {
      autoTween.current.pause()
    }
  }

  function pauseAutoScroll() {
    state.current.hoverPaused = true
    if (autoTween.current && !state.current.isDragging) {
      autoTween.current.pause()
    }
  }

  function resumeAutoScroll() {
    state.current.hoverPaused = false
    if (!state.current.isDragging) {
      if (autoTween.current) {
        autoTween.current.play()
      } else {
        startAutoScroll()
      }
    }
  }

  function go(dir) {
    const curIndex = getIndexForRotation(state.current.rotation)
    const nextIndex = ((curIndex + dir % n) + n) % n
    snapToIndex(nextIndex)
  }

  // Dragging and inertia calculation
  function onPointerDown(e) {
    state.current.isDragging = true
    state.current.startX = e.clientX
    state.current.baseRot = state.current.rotation
    state.current.lastX = e.clientX
    state.current.lastTime = Date.now()
    state.current.velocity = 0

    if (autoTween.current) autoTween.current.kill()
    e.currentTarget.setPointerCapture?.(e.pointerId)
  }

  function onPointerMove(e) {
    if (!state.current.isDragging) return
    const dx = e.clientX - state.current.startX
    const targetRot = state.current.baseRot + dx * 0.28

    const now = Date.now()
    const dt = now - state.current.lastTime
    if (dt > 0) {
      state.current.velocity = (e.clientX - state.current.lastX) / dt
    }
    state.current.lastX = e.clientX
    state.current.lastTime = now

    state.current.rotation = targetRot
    if (ringRef.current) {
      gsap.set(ringRef.current, { rotateY: targetRot })
    }
    setIndex(getIndexForRotation(targetRot))
  }

  function onPointerUp() {
    if (!state.current.isDragging) return
    state.current.isDragging = false

    const currentRot = state.current.rotation
    const vel = state.current.velocity
    // Determine snap offset based on release speed (momentum)
    const direction = vel > 0.1 ? -1 : vel < -0.1 ? 1 : 0

    const baseIndex = getIndexForRotation(currentRot)
    const targetIndex = ((baseIndex + direction % n) + n) % n

    snapToIndex(targetIndex)
  }

  const scrollTimeoutRef = useRef(null)

  useEffect(() => {
    let lastScrollY = window.scrollY

    const handleScroll = () => {
      // If the user is dragging manually or hovering, don't let window scroll override
      if (state.current.isDragging) return

      const currentScrollY = window.scrollY
      const diff = currentScrollY - lastScrollY
      lastScrollY = currentScrollY

      // Skip tiny scroll jitters
      if (Math.abs(diff) < 0.5) return

      // Adjust rotation: scrolling down rotates clockwise, up rotates counter-clockwise
      const targetRot = state.current.rotation - diff * 0.16

      if (autoTween.current) autoTween.current.kill()

      state.current.rotation = targetRot
      if (ringRef.current) {
        gsap.set(ringRef.current, { rotateY: targetRot })
      }
      setIndex(getIndexForRotation(targetRot))

      // Clear existing snap timeout
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current)

      // Snap smoothly to the nearest dish once scrolling finishes
      scrollTimeoutRef.current = setTimeout(() => {
        const nearestIndex = getIndexForRotation(state.current.rotation)
        snapToIndex(nearestIndex)
      }, 150)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current)
    }
  }, [n, theta])

  useEffect(() => {
    startAutoScroll()

    const h = (e) => {
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', h)

    return () => {
      window.removeEventListener('keydown', h)
      if (autoTween.current) autoTween.current.kill()
    }
  }, [])

  const active = pizzaDishes[index]

  return (
    <div className="relative w-full select-none" ref={containerRef}>
      {/* glowing plate halo */}
      <div
        className="pointer-events-none absolute left-1/2 -z-10 -translate-x-1/2 rounded-full bg-gradient-to-br from-peach/40 to-crimson/40 blur-[90px]"
        style={{
          top: isMobile ? '100px' : '150px',
          width: isMobile ? '220px' : '360px',
          height: isMobile ? '220px' : '360px',
        }}
      />

      {/* 3D circular ring */}
      <div
        className="relative mx-auto w-full cursor-grab touch-none active:cursor-grabbing"
        style={{
          perspective: '1200px',
          height: isMobile ? '250px' : '420px',
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        onMouseEnter={pauseAutoScroll}
        onMouseLeave={resumeAutoScroll}
      >
        <div
          ref={ringRef}
          className="absolute left-1/2"
          style={{
            transformStyle: 'preserve-3d',
            x: '-50%',
            transform: `rotateY(${state.current.rotation}deg)`,
            top: isMobile ? '35px' : '60px',
            width: isMobile ? '180px' : '300px',
            height: isMobile ? '180px' : '300px',
          }}
        >
          {pizzaDishes.map((d, i) => {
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
                  className="relative cursor-pointer"
                  onClick={() => {
                    if (isActive) {
                      onSelectDish?.(d)
                    } else {
                      snapToIndex(i)
                    }
                  }}
                  style={{
                    width: isMobile ? '160px' : '280px',
                    height: isMobile ? '160px' : '280px',
                  }}
                >
                  <div
                    className={`h-full w-full rounded-full bg-cover bg-center shadow-2xl ${
                      isActive ? 'ring-4 ring-white/30' : 'ring-2 ring-white/10'
                    }`}
                    style={{
                      backgroundImage: `url(${d.img})`,
                      boxShadow: isActive
                        ? '0 20px 50px rgba(181,26,43,0.5), inset 0 2px 12px rgba(255,255,255,0.3)'
                        : '0 8px 20px rgba(0,0,0,0.5)',
                    }}
                  />
                  {/* glossy glass highlight on the plate */}
                  <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-tl from-transparent via-transparent to-white/30 opacity-60" />
                </motion.div>
              </div>
            )
          })}
        </div>

        {/* navigation arrows */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            go(-1)
          }}
          className="absolute left-2 top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full glass-strong text-xl text-white/90 transition hover:text-peach sm:left-6"
          aria-label="Предыдущее блюдо"
        >
          ‹
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation()
            go(1)
          }}
          className="absolute right-2 top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full glass-strong text-xl text-white/90 transition hover:text-peach sm:right-6"
          aria-label="Следующее блюдо"
        >
          ›
        </button>
      </div>

      {/* active dish info — changes as plates circle */}
      <div className="relative mx-auto mt-2 max-w-md px-4 text-center">
        <AnimatePresence mode="wait">
          {active && (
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
              <h3
                onClick={() => onSelectDish?.(active)}
                className="font-display text-4xl font-800 cursor-pointer hover:text-peach transition-colors duration-200"
              >
                {active.name}
              </h3>
              <p
                onClick={() => onSelectDish?.(active)}
                className="mx-auto mt-3 max-w-sm text-theme-secondary cursor-pointer hover:text-white transition-colors duration-200"
              >
                {active.desc}
              </p>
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
          )}
        </AnimatePresence>

        {/* dots */}
        <div className="mt-7 flex items-center justify-center gap-2">
          {pizzaDishes.map((d, i) => (
            <button
              key={d.id}
              onClick={() => snapToIndex(i)}
              className={`h-2 rounded-full transition-all ${
                i === index ? 'w-7 bg-peach' : 'w-2 bg-peach/30 hover:bg-peach/60'
              }`}
              aria-label={`Перейти к блюду ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
