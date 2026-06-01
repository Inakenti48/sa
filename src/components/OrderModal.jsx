import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import CookingLoader from './CookingLoader'

export default function OrderModal({ open, onClose, items, onInc, onDec, onClear }) {
  const [stage, setStage] = useState('cart') // cart | cooking | done

  const total = items.reduce((s, i) => s + i.price * i.qty, 0)
  const count = items.reduce((s, i) => s + i.qty, 0)

  // reset to cart view whenever modal re-opens
  useEffect(() => {
    if (open) setStage('cart')
  }, [open])

  // cooking -> done after animation
  useEffect(() => {
    if (stage !== 'cooking') return
    const t = setTimeout(() => setStage('done'), 3200)
    return () => clearTimeout(t)
  }, [stage])

  function checkout() {
    if (items.length === 0) return
    setStage('cooking')
  }

  function finish() {
    onClear()
    onClose()
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={stage === 'cart' ? onClose : undefined}
          className="fixed inset-0 z-[100] flex items-end justify-center p-3 sm:items-center"
          style={{ backdropFilter: 'blur(10px)', background: 'rgba(13,19,32,0.55)' }}
        >
          <motion.div
            initial={{ y: 60, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-strong liquid-sheen relative w-full max-w-md overflow-hidden rounded-[32px] p-6"
          >
            <AnimatePresence mode="wait">
              {/* ===== CART ===== */}
              {stage === 'cart' && (
                <motion.div
                  key="cart"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, x: -30 }}
                >
                  <div className="mb-5 flex items-center justify-between">
                    <h3 className="font-display text-2xl font-700">Ваш заказ</h3>
                    <button
                      onClick={onClose}
                      className="grid h-9 w-9 place-items-center rounded-full glass text-white/70 hover:text-white"
                    >
                      ✕
                    </button>
                  </div>

                  {items.length === 0 ? (
                    <div className="py-12 text-center text-white/55">
                      <p className="text-4xl">🍽️</p>
                      <p className="mt-3">Корзина пуста</p>
                      <p className="mt-1 text-sm">Добавьте блюда из меню</p>
                    </div>
                  ) : (
                    <div className="max-h-[46vh] space-y-3 overflow-y-auto pr-1">
                      {items.map((it) => (
                        <div
                          key={it.id}
                          className="glass flex items-center gap-3 rounded-2xl p-2.5"
                        >
                          <div
                            className="h-14 w-14 shrink-0 rounded-xl bg-cover bg-center"
                            style={{ backgroundImage: `url(${it.img})` }}
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-500">{it.name}</p>
                            <p className="text-sm text-peach">{it.price} ₽</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => onDec(it.id)}
                              className="grid h-8 w-8 place-items-center rounded-full glass text-white/80"
                            >
                              −
                            </button>
                            <span className="w-5 text-center font-600">{it.qty}</span>
                            <button
                              onClick={() => onInc(it.id)}
                              className="grid h-8 w-8 place-items-center rounded-full glass text-white/80"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="text-white/60">Итого · {count} шт.</span>
                    <span className="font-display text-2xl font-700">{total} ₽</span>
                  </div>

                  <button
                    onClick={checkout}
                    disabled={items.length === 0}
                    className="mt-4 w-full rounded-2xl bg-gradient-to-br from-peach to-crimson py-4 font-600 text-ink-900 shadow-[0_12px_30px_rgba(181,26,43,0.45)] transition active:scale-95 disabled:opacity-40"
                  >
                    Оформить заказ
                  </button>
                </motion.div>
              )}

              {/* ===== COOKING ANIMATION ===== */}
              {stage === 'cooking' && (
                <motion.div
                  key="cooking"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  className="py-6 text-center"
                >
                  <CookingLoader />
                  <motion.h3
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="mt-4 font-display text-2xl font-700"
                  >
                    Готовим ваш заказ…
                  </motion.h3>
                  <p className="mt-2 text-sm text-white/55">
                    Шеф уже на кухне ресторана «Неаполь»
                  </p>
                </motion.div>
              )}

              {/* ===== SUCCESS ===== */}
              {stage === 'done' && (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-8 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 14 }}
                    className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-peach to-crimson text-4xl text-ink-900"
                  >
                    ✓
                  </motion.div>
                  <h3 className="mt-5 font-display text-3xl font-800">Заказ принят!</h3>
                  <p className="mx-auto mt-3 max-w-xs text-white/60">
                    Спасибо! Ваш заказ передан на кухню. Курьер привезёт его примерно
                    через 30 минут.
                  </p>
                  <button
                    onClick={finish}
                    className="mt-7 w-full rounded-2xl bg-white py-4 font-600 text-ink-900 transition active:scale-95"
                  >
                    Отлично
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
