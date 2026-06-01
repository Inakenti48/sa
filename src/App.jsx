import { useState } from 'react'
import Background from './components/Background'
import CatalogMenu from './components/CatalogMenu'
import Hero from './components/Hero'
import Showcase from './components/Showcase'
import Catalog from './components/Catalog'
import Footer from './components/Footer'

export default function App() {
  const [active, setActive] = useState('all')

  return (
    <div className="relative min-h-screen">
      <Background />
      <CatalogMenu active={active} setActive={setActive} />
      <main>
        <Hero />
        <Showcase />
        <Catalog active={active} />
        <Footer />
      </main>
    </div>
  )
}
