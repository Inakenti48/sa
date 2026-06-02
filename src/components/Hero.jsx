import { motion } from 'framer-motion'
import DishCarousel from './DishCarousel'

export default function Hero({ onAdd, onSelectDish }) {
  return (
    <section id="top" className="relative flex min-h-screen flex-col items-center justify-center px-5 pt-28 pb-16">
      <motion.span
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-500 tracking-wide text-white/80"
      >
        <span className="h-2 w-2 rounded-full bg-peach animate-pulse" />
        🇮🇹 Итальянская кухня · доставка за 30 минут
      </motion.span>

      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-6 text-center font-display text-[14vw] font-800 leading-[0.9] tracking-tight sm:text-7xl md:text-[84px]"
      >
        <span className="text-gradient">Неаполь</span>
        <br />
        <span>на вашем столе</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-5 max-w-xl text-center text-base text-theme-secondary sm:text-lg"
      >
        Листайте блюда по кругу, выбирайте любимое и заказывайте в один тап.
        Настоящая Италия в стиле жидкого стекла.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.7 }}
        className="mt-10 w-full max-w-3xl"
      >
        <DishCarousel onAdd={onAdd} onSelectDish={onSelectDish} />
      </motion.div>
    </section>
  )
}
