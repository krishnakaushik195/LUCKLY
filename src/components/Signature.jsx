import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AnimatePresence, motion } from 'framer-motion'
import { SIGNATURE_IDS, byId } from '../data/menu'
import { useCart } from '../context/CartContext'
import { DietMark, FlameIcon, PlusIcon } from './Icons'
import { flyToCart, prefersReducedMotion, useMediaQuery } from '../hooks/useUtils'

gsap.registerPlugin(ScrollTrigger)

const DISHES = SIGNATURE_IDS.map((id) => byId[id])
const STEP = 360 / DISHES.length

export default function Signature({ onOpen }) {
  const section = useRef(null)
  const pin = useRef(null)
  const ring = useRef(null)
  const imgRefs = useRef([])
  const [active, setActive] = useState(0)
  const { add } = useCart()
  const small = useMediaQuery('(max-width: 760px)')
  const radius = small ? 230 : 360

  useEffect(() => {
    const reduced = prefersReducedMotion()
    const ctx = gsap.context(() => {
      const state = { rot: 0 }
      const apply = () => {
        gsap.set(ring.current, { rotateY: -state.rot })
        const idx = ((Math.round(state.rot / STEP) % DISHES.length) + DISHES.length) % DISHES.length
        setActive(idx)
      }
      gsap.to(state, {
        rot: STEP * (DISHES.length - 1),
        ease: 'none',
        onUpdate: apply,
        scrollTrigger: {
          trigger: pin.current,
          start: 'top top',
          end: () => `+=${window.innerHeight * (reduced ? 2 : 3.2)}`,
          pin: pin.current,
          scrub: reduced ? true : 0.8,
          snap: { snapTo: 1 / (DISHES.length - 1), inertia: false, delay: 0.12, duration: { min: 0.2, max: 0.5 }, ease: 'power2.inOut' },
          invalidateOnRefresh: true,
        },
      })
      gsap.from('.sig-head > *', {
        y: 50, opacity: 0, stagger: 0.1, duration: 1, ease: 'expo.out',
        scrollTrigger: { trigger: section.current, start: 'top 75%' },
      })
    }, section)
    return () => ctx.revert()
  }, [])

  const dish = DISHES[active]

  return (
    <section className="signature" id="signature" ref={section}>
      <div className="sig-pin" ref={pin}>
      <div className="sig-bg" aria-hidden="true">
        <span className="sig-big">Signature</span>
      </div>
      <div className="container sig-layout">
        <div className="sig-head">
          <p className="eyebrow">Chef’s Signatures</p>
          <h2 className="section-title">Eight dishes Tuni <em>can’t stop</em> ordering</h2>
          <p className="muted">Scroll to spin the handi table. Every plate is cooked to order and packed hot.</p>
        </div>

        <div className="sig-stage" style={{ '--r': `${radius}px` }}>
          <div className="sig-ring" ref={ring}>
            {DISHES.map((d, i) => (
              <button
                key={d.id}
                className={`sig-card ${i === active ? 'is-active' : ''}`}
                style={{ transform: `rotateY(${i * STEP}deg) translateZ(var(--r))` }}
                onClick={() => onOpen(d)}
                data-cursor="View"
                aria-label={`View ${d.name}`}
              >
                <span className="sig-plate">
                  <img ref={(el) => (imgRefs.current[i] = el)} src={d.img} alt="" loading="lazy" />
                </span>
                <span className="sig-card-name">{d.name}</span>
              </button>
            ))}
          </div>
          <div className="sig-floor" aria-hidden="true" />
        </div>

        <div className="sig-info" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={dish.id}
              initial={{ y: 30, opacity: 0, filter: 'blur(8px)' }}
              animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
              exit={{ y: -30, opacity: 0, filter: 'blur(8px)' }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="sig-index">{String(active + 1).padStart(2, '0')} / {String(DISHES.length).padStart(2, '0')}</span>
              <h3><DietMark type={dish.type} /> {dish.name}</h3>
              <p>{dish.desc}</p>
              <div className="sig-row">
                <strong className="price">₹{dish.price}</strong>
                <span className="spice" aria-label={`Spice level ${dish.spice} of 3`}>
                  {[1, 2, 3].map((n) => <FlameIcon key={n} className={n <= dish.spice ? 'on' : ''} />)}
                </span>
                <button className="btn btn-gold" onClick={() => { add(dish.id); flyToCart(imgRefs.current[active]) }} data-cursor="Add">
                  <PlusIcon /> Add to order
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="sig-progress" aria-hidden="true">
            {DISHES.map((d, i) => <i key={d.id} className={i === active ? 'on' : ''} />)}
          </div>
        </div>
      </div>
      </div>
    </section>
  )
}
