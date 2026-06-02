import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const panels = [
  { t: 'Дровяная печь', s: 'Готовим на открытом огне при 400°C, как в Неаполе', c: 'from-[#FFA586] to-[#B51A2B]' },
  { t: 'Свежие продукты', s: 'Моцарелла, томаты и базилик каждое утро', c: 'from-[#384358] to-[#161E2F]' },
  { t: 'Доставка 30 минут', s: 'Привезём горячим прямо к вашему столу', c: 'from-[#B51A2B] to-[#541A2E]' },
  { t: 'Рецепты Италии', s: 'Традиции неаполитанской кухни с 1924 года', c: 'from-[#242F49] to-[#0d1320]' },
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
              <p className="relative mt-3 max-w-sm text-theme-secondary">{p.s}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
