export default function Footer({ onOrder }) {
  return (
    <footer className="relative mx-auto mb-8 max-w-6xl px-5">
      <div className="glass-strong liquid-sheen relative overflow-hidden rounded-[40px] px-8 py-14 text-center">
        <h2 className="font-display text-4xl font-800 sm:text-6xl">
          Голодны? <span className="text-gradient">Закажите</span> вкус Италии
        </h2>
        <p className="mx-auto mt-4 max-w-md text-theme-secondary">
          Свежие блюда из печи ресторана «Неаполь» с доставкой за 30 минут.
        </p>
        <button
          onClick={onOrder}
          className="mt-8 rounded-2xl bg-gradient-to-br from-peach to-crimson px-9 py-4 font-600 text-ink-900 shadow-[0_12px_36px_rgba(181,26,43,0.5)] transition active:scale-95"
        >
          Оформить заказ
        </button>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-theme-muted sm:flex-row">
          <span>© 2026 Ristorante Неаполь</span>
          <div className="flex gap-6">
            <a href="#menu" className="transition hover:text-peach">Меню</a>
            <a href="#" className="transition hover:text-peach">О нас</a>
            <a href="#" className="transition hover:text-peach">Контакты</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
