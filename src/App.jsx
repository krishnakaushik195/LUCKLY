import { useCallback, useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CartProvider } from './context/CartContext'
import Loader from './components/Loader'
import Cursor from './components/Cursor'
import Header from './components/Header'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Signature from './components/Signature'
import Menu from './components/Menu'
import Story from './components/Story'
import Reviews from './components/Reviews'
import Visit from './components/Visit'
import Footer from './components/Footer'
import Cart from './components/Cart'
import DishModal from './components/DishModal'
import { MobileCartBar, Toast } from './components/Toast'

export default function App() {
  const [ready, setReady] = useState(false)
  const [dish, setDish] = useState(null)
  const onLoaded = useCallback(() => setReady(true), [])
  const closeDish = useCallback(() => setDish(null), [])

  useEffect(() => {
    if (!ready) return
    const refresh = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(refresh)
    window.addEventListener('load', refresh)
    return () => window.removeEventListener('load', refresh)
  }, [ready])

  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <Loader onDone={onLoaded} />
        <Cursor />
        <Header />
        <main>
          <Hero ready={ready} />
          <Marquee />
          <Menu onOpen={setDish} />
          <Signature onOpen={setDish} />
          <Story />
          <Marquee reverse words={['Order hot', 'Eat happy', 'Dum biryani', 'Since day one', 'Tuni', 'Lucky Food Court']} />
          <Reviews />
          <Visit />
        </main>
        <Footer />
        <Cart />
        <DishModal item={dish} onClose={closeDish} />
        <Toast />
        <MobileCartBar />
      </CartProvider>
    </MotionConfig>
  )
}
