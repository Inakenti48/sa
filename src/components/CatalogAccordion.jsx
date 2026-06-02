import { useState } from 'react'
import { motion } from 'framer-motion'

const items = [
  {
    id: 'pizza',
    label: 'Пицца',
    desc: 'Традиционная неаполитанская пицца на тонком тесте',
    img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop',
    icon: '🍕',
  },
  {
    id: 'pasta',
    label: 'Паста',
    desc: 'Домашняя паста ручной работы по старинным рецептам',
    img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800&auto=format&fit=crop',
    icon: '🍝',
  },
  {
    id: 'risotto',
    label: 'Ризотто',
    desc: 'Итальянский рис арборио с морепродуктами или белыми грибами',
    img: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?q=80&w=800&auto=format&fit=crop',
    icon: '🍚',
  },
  {
    id: 'appetizer',
    label: 'Закуски',
    desc: 'Традиционные итальянские антипасти и легкие салаты',
    img: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?q=80&w=800&auto=format&fit=crop',
    icon: '🥗',
  },
  {
    id: 'dessert',
    label: 'Десерты',
    desc: 'Тирамису, панна-котта и другие знаменитые сладости',
    img: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=800&auto=format&fit=crop',
    icon: '🍰',
  },
]

export default function CatalogAccordion({ active, setActive }) {
  const [hovered, setHovered] = useState(null)

  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-8">
      <div className="mb-8 text-center sm:text-left">
        <p className="text-sm font-500 uppercase tracking-widest text-peach">Категории</p>
        <h2 className="mt-2 font-display text-3xl font-800 sm:text-4xl">
          Слайдер-меню Неаполь
        </h2>
        <p className="mt-1 text-sm text-theme-secondary">
          Наведите на категорию, чтобы раскрыть, и нажмите для фильтрации
        </p>
      </div>

      <div className="flex h-[320px] w-full flex-col gap-3 sm:h-[420px] sm:flex-row">
        {items.map((it, i) => {
          const isSelected = active === it.id
          const isHovered = hovered === i
          // dynamic flex layout mapping to prompt requirements
          const flexVal = isSelected ? 'flex-[4.5]' : isHovered ? 'flex-[4]' : 'flex-[1]'

          return (
            <div
              key={it.id}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => {
                setActive(isSelected ? 'all' : it.id)
                document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className={`glass-strong liquid-sheen relative h-full overflow-hidden rounded-[28px] cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${flexVal}`}
              style={{
                boxShadow: isSelected
                  ? '0 15px 35px rgba(181,26,43,0.3), inset 0 2px 10px rgba(255,255,255,0.2)'
                  : '0 8px 24px rgba(0,0,0,0.15)',
              }}
            >
              {/* background image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out hover:scale-105"
                style={{ backgroundImage: `url(${it.img})` }}
              />

              {/* glass & color gradient overlay */}
              <div
                className={`absolute inset-0 transition-opacity duration-500 ${
                  isSelected
                    ? 'bg-gradient-to-t from-ink-900 via-ink-900/40 to-transparent opacity-85'
                    : 'bg-gradient-to-t from-black/80 via-black/35 to-black/10 opacity-70'
                }`}
              />

              {/* content layout */}
              <div className="absolute inset-0 flex flex-col justify-end p-5">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl glass text-lg">
                    {it.icon}
                  </span>
                  {(isSelected || isHovered) && (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <h3 className="font-display text-xl font-800 tracking-tight text-white sm:text-2xl">
                        {it.label}
                      </h3>
                    </motion.div>
                  )}
                </div>

                {/* detailed description visible only on expand */}
                {(isSelected || isHovered) && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                    className="mt-2 pr-4"
                  >
                    <p className="text-xs text-white/75 sm:text-sm">{it.desc}</p>
                    <span className="mt-3 inline-block rounded-xl bg-peach px-3.5 py-1 text-[11px] font-600 text-ink-900 shadow-md">
                      {isSelected ? 'Активно' : 'Выбрать'}
                    </span>
                  </motion.div>
                )}

                {/* compact vertical text when collapsed */}
                {!isSelected && !isHovered && (
                  <div className="absolute bottom-5 left-1/2 -translate-x-1/2 rotate-180 writing-mode-vertical text-center sm:bottom-6">
                    <span
                      style={{ writingMode: 'vertical-rl' }}
                      className="text-sm font-700 tracking-widest text-white/90 uppercase"
                    >
                      {it.label}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
