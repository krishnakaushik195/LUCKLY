import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useCart } from '../context/CartContext'
import { CATEGORIES } from '../data/menu'
import { CloseIcon, DietMark, FlameIcon, MinusIcon, PlusIcon } from './Icons'
import { flyToCart } from '../hooks/useUtils'

export default function DishModal({ item, onClose }) {
  const [qty, setQty] = useState(1)
  const img = useRef(null)
  const { add } = useCart()

  useEffect(() => {
    if (!item) return
    setQty(1)
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [item, onClose])

  return (
    <AnimatePresence>
      {item && (
        <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div
            className="dish-modal"
            role="dialog"
            aria-modal="true"
            aria-label={item.name}
            initial={{ opacity: 0, y: 80, rotateX: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            exit={{ opacity: 0, y: 60, scale: 0.96 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="modal-close" onClick={onClose} aria-label="Close"><CloseIcon /></button>
            <div className="dm-visual">
              <div className="dm-rays" aria-hidden="true" />
              <motion.div
                className="dm-plate"
                initial={{ rotate: -120, scale: 0.6 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <img ref={img} src={item.img} alt={item.name} />
              </motion.div>
              <span className="fc-steam big" aria-hidden="true"><i /><i /><i /></span>
            </div>
            <div className="dm-body">
              <p className="eyebrow">{CATEGORIES.find((c) => c.id === item.cat)?.label}</p>
              <h3><DietMark type={item.type} size={18} /> {item.name}</h3>
              <p className="muted">{item.desc}</p>
              <div className="dm-meta">
                <span className="spice" aria-label={`Spice level ${item.spice} of 3`}>
                  {[1, 2, 3].map((n) => <FlameIcon key={n} className={n <= item.spice ? 'on' : ''} />)}
                  <em>{['Mild', 'Medium', 'Hot'][item.spice - 1]}</em>
                </span>
                <span>Cooked to order · packed hot</span>
              </div>
              <div className="dm-actions">
                <div className="stepper lg" role="group" aria-label="Quantity">
                  <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity"><MinusIcon /></button>
                  <span>{qty}</span>
                  <button onClick={() => setQty((q) => Math.min(20, q + 1))} aria-label="Increase quantity"><PlusIcon /></button>
                </div>
                <button
                  className="btn btn-gold btn-lg grow"
                  onClick={() => { add(item.id, qty); flyToCart(img.current); onClose() }}
                  data-cursor="Add"
                >
                  Add {qty} · ₹{item.price * qty}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
