import { useCallback, useState } from 'react'
import Background from './components/Background'
import CatalogMenu from './components/CatalogMenu'
import CatalogAccordion from './components/CatalogAccordion'
import Hero from './components/Hero'
import Showcase from './components/Showcase'
import Catalog from './components/Catalog'
import Footer from './components/Footer'
import OrderModal from './components/OrderModal'
import PullCord from './components/PullCord'
import DishDetailModal from './components/DishDetailModal'

export default function App() {
  const [active, setActive] = useState('all')
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [theme, setTheme] = useState('dark')
  const [selectedDish, setSelectedDish] = useState(null)

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }, [])

  const addToCart = useCallback((dish) => {
    setCart((prev) => {
      const found = prev.find((i) => i.id === dish.id)
      if (found) {
        return prev.map((i) => (i.id === dish.id ? { ...i, qty: i.qty + 1 } : i))
      }
      return [...prev, { ...dish, qty: 1 }]
    })
  }, [])

  const inc = useCallback((id) => {
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i)))
  }, [])

  const dec = useCallback((id) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty - 1 } : i))
        .filter((i) => i.qty > 0)
    )
  }, [])

  const clear = useCallback(() => setCart([]), [])

  const count = cart.reduce((s, i) => s + i.qty, 0)

  return (
    <div className={`relative min-h-screen overflow-x-hidden transition-colors duration-700 ${
      theme === 'dark' ? 'theme-dark' : 'theme-light'
    }`}>
      <Background theme={theme} />
      <PullCord theme={theme} toggleTheme={toggleTheme} />
      <CatalogMenu
        active={active}
        setActive={setActive}
        cartCount={count}
        onCartClick={() => setCartOpen(true)}
        theme={theme}
        toggleTheme={toggleTheme}
      />
      <main>
        <Hero onAdd={addToCart} onSelectDish={setSelectedDish} />
        <Showcase />
        <CatalogAccordion active={active} setActive={setActive} />
        <Catalog active={active} onAdd={addToCart} onSelectDish={setSelectedDish} />
        <Footer onOrder={() => setCartOpen(true)} />
      </main>

      <OrderModal
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onInc={inc}
        onDec={dec}
        onClear={clear}
      />

      <DishDetailModal
        product={selectedDish}
        onClose={() => setSelectedDish(null)}
        onAdd={addToCart}
      />
    </div>
  )
}
