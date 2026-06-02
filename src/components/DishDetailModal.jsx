import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

const richDescriptions = {
  1: 'Истинная неаполитанская классика с тончайшим хрустящим тестом, приготовленным из итальянской муки высшего качества. Нежный сыр Моцарелла фиор-ди-латте плавится на соусе из спелых томатов Сан-Марцано, приправленном ароматным базиликом и премиальным оливковым маслом первого отжима.',
  2: 'Популярный шедевр с легкой пикантностью. Тонкое тесто покрыто насыщенным томатным соусом, обилием нежной моцареллы и щедрым слоем острой колбасы пепперони, которая при выпекании становится аппетитно хрустящей по краям.',
  3: 'Традиционная римская паста. Спагетти аль денте обволакивает шелковистый соус из свежих яичных желтков, тертого выдержанного сыра Пекорино Романо и Пармезан, дополненный обжаренными до золотистой корочки кусочками вяленой свиной щековины Гуанчиале и свежемолотым черным перцем.',
  4: 'Классическая лазанья, запеченная до аппетитной сырной корочки. Слои домашней яичной пасты прослоены насыщенным мясным рагу Болоньезе, томившимся более 4 часов, нежным соусом Бешамель и щедрой порцией тертого пармезана.',
  5: 'Кремовый шедевр северной Италии. Рис сорта Арборио медленно томится в наваристом бульоне с добавлением ароматных белых грибов, свежего тимьяна, белого вина и завершается деликатным взбиванием со сливочным маслом и выдержанным пармезаном.',
  6: 'Знаменитый итальянский десерт. Воздушный крем на основе сыра Маскарпоне и фермерских желтков укладывается слоями с нежным печеньем Савоярди, пропитанным крепким неаполитанским эспрессо с каплей ликера, и посыпается ароматной пудрой какао.',
  7: 'Итальянская закуска для идеального начала трапезы. Ломтики хрустящего ремесленного хлеба чиабатта натираются чесноком, сбрызгиваются оливковым маслом первого отжима и покрываются миксом из сладких томатов конкассе, листиков свежего базилика и морской соли.',
  8: 'Роскошное средиземноморское блюдо. Рис сорта Арборио томится с добавлением сочных тигровых креветок, нежных мидий в раковинах и колец кальмара, приправлен сухим белым вином, чесноком, петрушкой и ложкой лимонного сока.',
}

export default function DishDetailModal({ product, onClose, onAdd }) {
  const [isFavorite, setIsFavorite] = useState(false)

  // Escape key closes the modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  if (!product) return null

  const description = richDescriptions[product.id] || product.desc

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-md"
        />

        {/* Modal content card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 50 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-lg overflow-hidden rounded-[40px] bg-gradient-to-b from-slate-900/90 to-slate-950/95 p-6 text-white shadow-2xl glass-strong border border-white/10"
        >
          {/* Top navigation bar */}
          <div className="flex items-center justify-between">
            <button
              onClick={onClose}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition text-white/90 active:scale-95"
              aria-label="Назад"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition active:scale-95"
                style={{ color: isFavorite ? '#FFA586' : '#fff' }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </button>
              <button className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition text-white/90 active:scale-95">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="1"></circle>
                  <circle cx="19" cy="12" r="1"></circle>
                  <circle cx="5" cy="12" r="1"></circle>
                </svg>
              </button>
            </div>
          </div>

          {/* Centered large 3D dish showcase with flying leaves */}
          <div className="relative my-8 flex h-[280px] items-center justify-center overflow-visible select-none">
            {/* Glowing aura background */}
            <div className="absolute h-52 w-52 rounded-full bg-gradient-to-br from-peach/30 to-crimson/30 blur-[40px] -z-10" />

            {/* Rotating/Hovering main plate */}
            <motion.div
              animate={{
                y: [0, -12, 0],
                rotate: [4, 8, 4],
              }}
              transition={{
                duration: 5,
                ease: 'easeInOut',
                repeat: Infinity,
              }}
              className="relative h-[240px] w-[240px]"
            >
              <div
                className="h-full w-full rounded-full bg-cover bg-center shadow-[0_30px_70px_rgba(0,0,0,0.6)] border-4 border-white/20"
                style={{ backgroundImage: `url(${product.img})` }}
              />
              {/* Specular glare overlay */}
              <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-tl from-transparent via-transparent to-white/20 opacity-70" />
            </motion.div>

            {/* Floating Herb Leaf 1 (Top Left) */}
            <motion.div
              animate={{
                y: [0, -15, 0],
                x: [0, 8, 0],
                rotate: [0, 30, 0],
              }}
              transition={{
                duration: 4.2,
                ease: 'easeInOut',
                repeat: Infinity,
              }}
              className="absolute left-[12%] top-[10%] w-8 h-8 pointer-events-none opacity-90"
            >
              {/* SVG drawing a cute organic green basil leaf */}
              <svg viewBox="0 0 24 24" fill="#4ade80">
                <path d="M12,2 C12,2 6,8 6,13 C6,16.3 8.7,19 12,19 C15.3,19 18,16.3 18,13 C18,8 12,2 12,2 Z" transform="rotate(-40 12 12)"></path>
              </svg>
            </motion.div>

            {/* Floating Herb Leaf 2 (Right Side) */}
            <motion.div
              animate={{
                y: [0, 18, 0],
                x: [0, -10, 0],
                rotate: [0, -45, 0],
              }}
              transition={{
                duration: 4.8,
                ease: 'easeInOut',
                repeat: Infinity,
              }}
              className="absolute right-[8%] top-[35%] w-10 h-10 pointer-events-none opacity-85"
            >
              <svg viewBox="0 0 24 24" fill="#22c55e">
                <path d="M12,2 C12,2 6,8 6,13 C6,16.3 8.7,19 12,19 C15.3,19 18,16.3 18,13 C18,8 12,2 12,2 Z" transform="rotate(35 12 12)"></path>
              </svg>
            </motion.div>

            {/* Floating Herb Leaf 3 (Bottom Left) */}
            <motion.div
              animate={{
                y: [0, -10, 0],
                x: [0, -8, 0],
                rotate: [0, 20, 0],
              }}
              transition={{
                duration: 3.8,
                ease: 'easeInOut',
                repeat: Infinity,
              }}
              className="absolute left-[18%] bottom-[8%] w-7 h-7 pointer-events-none opacity-80"
            >
              <svg viewBox="0 0 24 24" fill="#15803d">
                <path d="M12,2 C12,2 6,8 6,13 C6,16.3 8.7,19 12,19 C15.3,19 18,16.3 18,13 C18,8 12,2 12,2 Z" transform="rotate(-15 12 12)"></path>
              </svg>
            </motion.div>
          </div>

          {/* Dish Information Section */}
          <div className="px-2">
            <div className="flex items-center gap-4 text-sm font-500 text-slate-400 mb-3">
              <span className="flex items-center gap-1.5 rounded-full bg-slate-800/80 px-3 py-1.5 text-peach font-semibold">
                ★ {product.rating}
              </span>
              <span className="flex items-center gap-1.5 rounded-full bg-slate-800/80 px-3 py-1.5">
                🕒 {product.time}
              </span>
            </div>

            <h3 className="font-display text-3xl font-800 tracking-tight leading-tight mb-4">
              {product.name}
            </h3>

            <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-8 max-h-[120px] overflow-y-auto pr-1 scrollbar-thin">
              {description}
            </p>

            {/* Bottom Row: Price and Add to Cart Button */}
            <div className="flex items-center justify-between border-t border-white/10 pt-5">
              <div>
                <p className="text-xs uppercase tracking-widest text-slate-400 mb-1">Стоимость</p>
                <p className="font-display text-3xl font-800 text-white">{product.price} ₽</p>
              </div>

              <button
                onClick={() => {
                  onAdd?.(product)
                  onClose()
                }}
                className="flex items-center gap-3 rounded-full bg-gradient-to-r from-peach to-crimson px-7 py-4 font-700 text-slate-950 shadow-[0_12px_30px_rgba(181,26,43,0.45)] transition duration-200 active:scale-95 hover:brightness-110"
              >
                <span>Добавить в корзину</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-950 text-white text-md font-bold leading-none">
                  +
                </span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
