import { useState } from 'react'
import { motion } from 'framer-motion'

const categories = [
  { id: 'all', label: 'Все', icon: '◎' },
  { id: 'audio', label: 'Аудио', icon: '♪' },
  { id: 'home', label: 'Умный дом', icon: '⌂' },
  { id: 'travel', label: 'Путешествия', icon: '✦' },
  { id: 'food', label: 'Кухня', icon: '✿' },
  { id: 'light', label: 'Свет', icon: '☀' },
]

export default function CatalogMenu({ active, setActive }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-4 left-1/2 z-50 w-[min(1120px,94vw)] -translate-x-1/2"
    >
      <div className="glass-strong liquid-sheen relative flex items-center gap-3 rounded-[26px] px-3 py-2.5 sm:px-4">
        {/* brand */}
        <div className="flex items-center gap-2 pl-1 pr-2">
          <span className="grid h-9 w-9 place-items-center rounded-2xl bg-gradient-to-br from-peach to-crimson font-display text-ink-900 shadow-lg">
            L
          </span>
          <span className="hidden font-display text-lg font-700 tracking-tight sm:block">
            Liquid<span className="text-peach">Store</span>
          </span>
        </div>

        {/* catalog tabs */}
        <nav className="relative ml-1 hidden flex-1 items-center gap-1 md:flex">
          {categories.map((c) => {
            const isActive = active === c.id
            return (
              <button
                key={c.id}
                onClick={() => setActive(c.id)}
                className={`relative rounded-2xl px-3.5 py-2 text-sm font-500 transition-colors ${
                  isActive ? 'text-ink-900' : 'text-white/70 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="catalogPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-2xl bg-white shadow-[0_6px_20px_rgba(255,165,134,0.45)]"
                  />
                )}
                <span className="relative flex items-center gap-1.5">
                  <span className="opacity-70">{c.icon}</span>
                  {c.label}
                </span>
              </button>
            )
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <button className="grid h-10 w-10 place-items-center rounded-2xl glass text-white/80 transition hover:text-white">
            ⌕
          </button>
          <button className="relative grid h-10 w-10 place-items-center rounded-2xl glass text-white/80 transition hover:text-white">
            ♥
            <span className="absolute -right-1 -top-1 grid h-4 w-4 place-items-center rounded-full bg-crimson text-[10px] font-700">
              3
            </span>
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            className="grid h-10 w-10 place-items-center rounded-2xl glass text-white/80 md:hidden"
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* mobile catalog drawer */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong mt-2 grid grid-cols-2 gap-2 rounded-3xl p-3 md:hidden"
        >
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => {
                setActive(c.id)
                setOpen(false)
              }}
              className={`rounded-2xl px-3 py-3 text-left text-sm font-500 ${
                active === c.id ? 'bg-white text-ink-900' : 'text-white/80'
              }`}
            >
              <span className="mr-2 opacity-70">{c.icon}</span>
              {c.label}
            </button>
          ))}
        </motion.div>
      )}
    </motion.header>
  )
}

export { categories }
