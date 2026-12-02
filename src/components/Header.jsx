import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useCart } from '../context/CartContext'
import { BagIcon, CloseIcon, LogoMark, PhoneIcon } from './Icons'
import { SITE, isOpenNow } from '../data/site'

const NAV = [
  { href: '#menu', label: 'Menu' },
  { href: '#signature', label: 'Signatures' },
  { href: '#story', label: 'The Dum' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#visit', label: 'Visit' },
]

export function Logo() {
  return (
    <a href="#top" className="logo" aria-label="Lucky Food Court — home">
      <LogoMark />
      <span className="logo-text">
        <em>Lucky</em>
        <small>Food Court · Tuni</small>
      </span>
    </a>
  )
}

export default function Header() {
  const { count, setOpen } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const open = isOpenNow()

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 30)
      setHidden(y > last && y > 500)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
  }, [menuOpen])

  return (
    <>
      <header className={`header ${scrolled ? 'is-scrolled' : ''} ${hidden && !menuOpen ? 'is-hidden' : ''}`}>
        <div className="container header-inner">
          <Logo />
          <nav className="nav" aria-label="Primary">
            {NAV.map((n) => <a key={n.href} href={n.href} className="nav-link"><span data-text={n.label}>{n.label}</span></a>)}
          </nav>
          <div className="header-actions">
            <span className={`status-pill ${open ? 'is-open' : ''}`}>
              <i /> {open ? 'Open now' : 'Closed'}
            </span>
            <button className="cart-btn" data-cart-target onClick={() => setOpen(true)} aria-label={`Open cart, ${count} items`} data-cursor="Cart">
              <BagIcon />
              <span>Order</span>
              <AnimatePresence>
                {count > 0 && (
                  <motion.b key={count} className="cart-badge" initial={{ scale: 0, y: -6 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0 }}>
                    {count}
                  </motion.b>
                )}
              </AnimatePresence>
            </button>
            <button className={`burger ${menuOpen ? 'is-open' : ''}`} onClick={() => setMenuOpen((v) => !v)} aria-label="Toggle menu" aria-expanded={menuOpen}>
              <span /><span />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-nav"
            initial={{ clipPath: 'circle(0% at 92% 4%)' }}
            animate={{ clipPath: 'circle(150% at 92% 4%)' }}
            exit={{ clipPath: 'circle(0% at 92% 4%)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <button className="mobile-nav-close" onClick={() => setMenuOpen(false)} aria-label="Close menu"><CloseIcon /></button>
            <nav>
              {NAV.map((n, i) => (
                <motion.a
                  key={n.href}
                  href={n.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ y: 60, opacity: 0, rotateX: -60 }}
                  animate={{ y: 0, opacity: 1, rotateX: 0 }}
                  transition={{ delay: 0.25 + i * 0.07, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  <small>0{i + 1}</small>{n.label}
                </motion.a>
              ))}
            </nav>
            <a className="btn btn-gold" href={`tel:${SITE.phone}`}><PhoneIcon /> {SITE.phoneDisplay}</a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
