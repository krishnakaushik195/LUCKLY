import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useCart } from '../context/CartContext'
import { byId } from '../data/menu'
import { ArrowIcon, BagIcon } from './Icons'

export function Toast() {
  const { toast, setToast, setOpen } = useCart()
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(t)
  }, [toast, setToast])
  const item = toast && byId[toast.id]
  return (
    <div className="toast-zone" aria-live="polite">
      <AnimatePresence>
        {item && (
          <motion.div
            key={toast.key}
            className="toast"
            initial={{ y: 40, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
          >
            <img src={item.img} alt="" />
            <span><b>{item.name}</b> added</span>
            <button onClick={() => { setToast(null); setOpen(true) }}>View cart</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function MobileCartBar() {
  const { count, total, setOpen, open } = useCart()
  return (
    <AnimatePresence>
      {count > 0 && !open && (
        <motion.button
          className="mobile-cart"
          data-cart-target
          onClick={() => setOpen(true)}
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          aria-label={`View cart, ${count} items, total ₹${total}`}
        >
          <span><BagIcon width={18} height={18} /><b>{count}</b> item{count === 1 ? '' : 's'} · ₹{total}</span>
          <span>View cart <ArrowIcon width={16} height={16} /></span>
        </motion.button>
      )}
    </AnimatePresence>
  )
}
