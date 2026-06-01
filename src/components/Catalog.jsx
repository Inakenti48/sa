import { AnimatePresence, motion } from 'framer-motion'
import ProductCard from './ProductCard'

const products = [
  {
    id: 1, cat: 'audio', name: 'Arisen Sound', tag: 'Premium', rating: 4.9,
    price: '$329', desc: 'Беспроводная акустика с пространственным звуком.',
    img: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 2, cat: 'home', name: 'Smart Plug', tag: 'IoT', rating: 4.8,
    price: '$49', desc: 'Управляй питанием голосом и со смартфона.',
    img: 'https://images.unsplash.com/photo-1558089687-f282ffcbc126?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 3, cat: 'travel', name: 'Moon Trip', tag: 'Destination', rating: 5.0,
    price: '$12 999', desc: 'Путешествие на Луну, 22–31 июля.',
    img: 'https://images.unsplash.com/photo-1532274402911-5a369e4c4bb5?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 4, cat: 'food', name: 'Eggs Curry', tag: '25 мин', rating: 4.7,
    price: '$15', desc: 'Здоровое блюдо с томатами и зеленью.',
    img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 5, cat: 'light', name: 'Smart Light', tag: '64%', rating: 4.9,
    price: '$89', desc: 'Атмосферный свет с миллионами оттенков.',
    img: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 6, cat: 'audio', name: 'Homepad', tag: 'Top pick', rating: 4.8,
    price: '$199', desc: 'Компактная колонка с глубоким басом.',
    img: 'https://images.unsplash.com/photo-1589003077984-894e133dabab?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 7, cat: 'home', name: 'Thermo Hub', tag: 'Climate', rating: 4.6,
    price: '$129', desc: 'Умный климат-контроль для всего дома.',
    img: 'https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 8, cat: 'travel', name: 'Desert Camp', tag: 'Adventure', rating: 4.9,
    price: '$2 499', desc: 'Ночёвка среди дюн под звёздным небом.',
    img: 'https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?q=80&w=800&auto=format&fit=crop',
  },
]

export default function Catalog({ active }) {
  const list = active === 'all' ? products : products.filter((p) => p.cat === active)

  return (
    <section id="catalog" className="relative mx-auto max-w-6xl px-5 py-24">
      <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-500 uppercase tracking-widest text-peach">Каталог</p>
          <h2 className="mt-2 font-display text-4xl font-800 sm:text-5xl">
            Листай в 3D-движении
          </h2>
        </div>
        <p className="max-w-xs text-sm text-white/55">
          {list.length} товаров · стеклянные карточки реагируют на скролл и курсор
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
              <ProductCard product={p} index={i} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
