import { forwardRef, memo, useRef } from 'react'
import { motion } from 'framer-motion'
import { useCart } from '../context/CartContext'
import { DietMark, FlameIcon, MinusIcon, PlusIcon } from './Icons'
import { flyToCart } from '../hooks/useUtils'

const TAG_LABEL = { bestseller: 'Bestseller', chef: 'Chef’s pick', spicy: 'Spicy', share: 'Great to share' }

function FoodCard({ item, index, onOpen }, ref) {
  const card = useRef(null)
  const img = useRef(null)
  const { items, add, setQty } = useCart()
  const qty = items[item.id] || 0

  const onMove = (e) => {
    const el = card.current
    if (!el || e.pointerType === 'touch') return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    el.style.setProperty('--rx', `${(0.5 - py) * 14}deg`)
    el.style.setProperty('--ry', `${(px - 0.5) * 16}deg`)
    el.style.setProperty('--gx', `${px * 100}%`)
    el.style.setProperty('--gy', `${py * 100}%`)
  }
  const onLeave = () => {
    const el = card.current
    if (!el) return
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }

  const handleAdd = (e) => {
    e.stopPropagation()
    add(item.id)
    flyToCart(img.current)
  }

  return (
    <motion.article
      ref={ref}
      layout
      className="food-card"
      style={{ transformPerspective: 1000 }}
      initial={{ opacity: 0, y: 60, rotateX: -25 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.9, delay: (index % 4) * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="fc-tilt" ref={card} onPointerMove={onMove} onPointerLeave={onLeave}>
        <button className="fc-media" onClick={() => onOpen(item)} aria-label={`View details of ${item.name}`} data-cursor="View">
          <span className="fc-plate">
            <img ref={img} src={item.img} alt={item.name} loading="lazy" decoding="async" width="360" height="360" />
          </span>
          <span className="fc-steam" aria-hidden="true"><i /><i /><i /></span>
          <span className="fc-glare" aria-hidden="true" />
          {item.tags[0] && <span className={`fc-tag tag-${item.tags[0]}`}>{TAG_LABEL[item.tags[0]]}</span>}
        </button>

        <div className="fc-body">
          <div className="fc-top">
            <DietMark type={item.type} />
            <span className="spice" aria-label={`Spice level ${item.spice} of 3`}>
              {[1, 2, 3].map((n) => <FlameIcon key={n} className={n <= item.spice ? 'on' : ''} />)}
            </span>
          </div>
          <h3 className="fc-name">{item.name}</h3>
          <p className="fc-desc">{item.desc}</p>
          <div className="fc-foot">
            <span className="price">₹{item.price}</span>
            {qty === 0 ? (
              <button className="add-btn" onClick={handleAdd} data-cursor="Add" aria-label={`Add ${item.name} to cart`}>
                <span>Add</span><PlusIcon width={16} height={16} />
              </button>
            ) : (
              <div className="stepper" role="group" aria-label={`${item.name} quantity`}>
                <button onClick={() => setQty(item.id, qty - 1)} aria-label="Decrease quantity"><MinusIcon width={16} height={16} /></button>
                <motion.span key={qty} initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>{qty}</motion.span>
                <button onClick={handleAdd} aria-label="Increase quantity"><PlusIcon width={16} height={16} /></button>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  )
}

export default memo(forwardRef(FoodCard))
