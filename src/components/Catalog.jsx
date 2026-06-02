import { AnimatePresence, motion } from 'framer-motion'
import ProductCard from './ProductCard'
import { dishes } from '../data/dishes'

export default function Catalog({ active, onAdd, onSelectDish }) {
  const list = active === 'all' ? dishes : dishes.filter((p) => p.cat === active)

  return (
    <section id="menu" className="relative mx-auto max-w-6xl px-5 py-24 scroll-mt-24">
      <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-500 uppercase tracking-widest text-peach">Меню</p>
          <h2 className="mt-2 font-display text-4xl font-800 sm:text-5xl">
            Выбирайте любимое
          </h2>
        </div>
        <p className="max-w-xs text-sm text-theme-secondary">
          {list.length} блюд · каждая карточка реагирует на скролл и движение курсора
        </p>
      </div>

      <motion.div layout className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
            >
              <ProductCard product={p} onAdd={onAdd} onSelect={onSelectDish} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
