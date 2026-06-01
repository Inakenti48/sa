import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const panels = [
  { t: 'Liquid Glass', s: 'Полупрозрачные поверхности с глубоким размытием', c: 'from-[#FFA586] to-[#B51A2B]' },
  { t: '3D Motion', s: 'Карточки наклоняются и вращаются при скролле', c: 'from-[#384358] to-[#161E2F]' },
  { t: 'Smart Catalog', s: 'Меню-каталог с фильтрами по категориям', c: 'from-[#B51A2B] to-[#541A2E]' },
  { t: 'Fluid Scroll', s: 'Плавная горизонтальная прокрутка', c: 'from-[#242F49] to-[#0d1320]' },
]

export default function Showcase() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref })
  const x = useTransform(scrollYProgress, [0, 1], ['2%', '-72%'])

  return (
    <section ref={ref} className="relative h-[280vh]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div style={{ x }} className="flex gap-7 px-[6vw]">
          {panels.map((p, i) => (
            <div
              key={i}
              className="glass-strong liquid-sheen relative flex h-[60vh] w-[78vw] shrink-0 flex-col justify-end overflow-hidden rounded-[40px] p-9 sm:w-[46vw] lg:w-[36vw]"
            >
              <div className={`absolute inset-0 -z-0 bg-gradient-to-br ${p.c} opacity-25`} />
              <span className="relative font-display text-7xl font-800 text-white/15">
                0{i + 1}
              </span>
              <h3 className="relative mt-4 font-display text-4xl font-700">{p.t}</h3>
              <p className="relative mt-3 max-w-sm text-white/70">{p.s}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
