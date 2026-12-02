import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useCart } from '../context/CartContext'
import { SITE, isOpenNow } from '../data/site'
import { ArrowIcon, BagIcon, CloseIcon, DietMark, MinusIcon, PlusIcon, WhatsAppIcon } from './Icons'

const ORDER_TYPES = ['Delivery', 'Takeaway', 'Dine-in']

function buildMessage({ lines, subtotal, packaging, total }, form) {
  const rows = lines.map((l) => `• ${l.qty} × ${l.item.name} — ₹${l.total}`).join('\n')
  return [
    `*New order — ${SITE.name}*`,
    '',
    rows,
    '',
    `Subtotal: ₹${subtotal}`,
    `Packaging: ₹${packaging}`,
    `*Total: ₹${total}*${form.type === 'Delivery' ? ' (+ delivery charge if any)' : ''}`,
    '',
    `Order type: ${form.type}`,
    `Name: ${form.name}`,
    `Phone: ${form.phone}`,
    form.type === 'Delivery' ? `Address: ${form.address}` : null,
    form.notes ? `Notes: ${form.notes}` : null,
  ].filter((x) => x !== null).join('\n')
}

export default function Cart() {
  const cart = useCart()
  const { lines, count, subtotal, packaging, total, setQty, open, setOpen, clear } = cart
  const [step, setStep] = useState('cart')
  const [form, setForm] = useState({ name: '', phone: '', type: 'Delivery', address: '', notes: '' })
  const [errors, setErrors] = useState({})
  const [placed, setPlaced] = useState(null)

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, setOpen])

  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => { setStep('cart'); setPlaced(null) }, 400)
      return () => clearTimeout(t)
    }
  }, [open])

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const placeOrder = (e) => {
    e.preventDefault()
    const errs = {}
    if (form.name.trim().length < 2) errs.name = 'Please enter your name'
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\D/g, '').slice(-10))) errs.phone = 'Enter a valid 10-digit mobile number'
    if (form.type === 'Delivery' && form.address.trim().length < 8) errs.address = 'Please enter your full delivery address'
    setErrors(errs)
    if (Object.keys(errs).length) return
    const text = buildMessage(cart, form)
    window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
    setPlaced({ total, count })
    setStep('done')
    clear()
  }

  const belowMin = form.type === 'Delivery' && subtotal < SITE.minDeliveryOrder

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="drawer-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
          <motion.aside
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Your order"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 32 }}
          >
            <header className="drawer-head">
              <div>
                <p className="eyebrow">{step === 'checkout' ? 'Almost there' : step === 'done' ? 'Order sent' : 'Your order'}</p>
                <h3>{step === 'checkout' ? 'Checkout' : step === 'done' ? 'Thank you!' : `${count} item${count === 1 ? '' : 's'}`}</h3>
              </div>
              <button className="icon-btn" onClick={() => setOpen(false)} aria-label="Close cart"><CloseIcon /></button>
            </header>

            {!isOpenNow() && step !== 'done' && (
              <p className="notice">We’re closed right now ({SITE.hours}). You can still send your order — we’ll confirm when the kitchen opens.</p>
            )}

            <AnimatePresence mode="wait" initial={false}>
              {step === 'cart' && (
                <motion.div key="cart" className="drawer-body" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
                  {lines.length === 0 ? (
                    <div className="cart-empty">
                      <div className="empty-handi" aria-hidden="true"><BagIcon width={42} height={42} /></div>
                      <p>Your handi is empty.</p>
                      <a href="#menu" className="btn btn-gold" onClick={() => setOpen(false)}>Browse the menu <ArrowIcon /></a>
                    </div>
                  ) : (
                    <ul className="cart-lines">
                      <AnimatePresence initial={false}>
                        {lines.map((l) => (
                          <motion.li key={l.item.id} layout initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0, x: 60 }}>
                            <img src={l.item.img} alt="" />
                            <div className="cl-info">
                              <span className="cl-name"><DietMark type={l.item.type} size={12} /> {l.item.name}</span>
                              <span className="muted">₹{l.item.price} each</span>
                            </div>
                            <div className="cl-right">
                              <div className="stepper sm" role="group" aria-label={`${l.item.name} quantity`}>
                                <button onClick={() => setQty(l.item.id, l.qty - 1)} aria-label="Decrease"><MinusIcon width={14} height={14} /></button>
                                <span>{l.qty}</span>
                                <button onClick={() => setQty(l.item.id, l.qty + 1)} aria-label="Increase"><PlusIcon width={14} height={14} /></button>
                              </div>
                              <b>₹{l.total}</b>
                            </div>
                          </motion.li>
                        ))}
                      </AnimatePresence>
                    </ul>
                  )}
                </motion.div>
              )}

              {step === 'checkout' && (
                <motion.form key="checkout" id="checkout-form" className="drawer-body checkout" onSubmit={placeOrder} noValidate initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }}>
                  <div className="seg" role="radiogroup" aria-label="Order type">
                    {ORDER_TYPES.map((t) => (
                      <button type="button" key={t} role="radio" aria-checked={form.type === t} className={form.type === t ? 'is-active' : ''} onClick={() => setForm((f) => ({ ...f, type: t }))}>{t}</button>
                    ))}
                  </div>
                  <label className={`field ${errors.name ? 'has-error' : ''}`}>
                    <span>Your name</span>
                    <input value={form.name} onChange={update('name')} autoComplete="name" placeholder="e.g. Ravi Kumar" />
                    {errors.name && <small>{errors.name}</small>}
                  </label>
                  <label className={`field ${errors.phone ? 'has-error' : ''}`}>
                    <span>Mobile number</span>
                    <input value={form.phone} onChange={update('phone')} inputMode="tel" autoComplete="tel" placeholder="10-digit mobile" />
                    {errors.phone && <small>{errors.phone}</small>}
                  </label>
                  {form.type === 'Delivery' && (
                    <label className={`field ${errors.address ? 'has-error' : ''}`}>
                      <span>Delivery address</span>
                      <textarea value={form.address} onChange={update('address')} rows={3} autoComplete="street-address" placeholder="House no, street, landmark, Tuni" />
                      {errors.address && <small>{errors.address}</small>}
                    </label>
                  )}
                  <label className="field">
                    <span>Cooking notes (optional)</span>
                    <input value={form.notes} onChange={update('notes')} placeholder="Less spicy, extra raita…" />
                  </label>
                  <p className="fine">Your order opens in WhatsApp, pre-filled. Hit send and we’ll confirm the time and payment (cash / UPI).</p>
                </motion.form>
              )}

              {step === 'done' && (
                <motion.div key="done" className="drawer-body done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                  <div className="done-check" aria-hidden="true">
                    <svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24" /><path d="M15 27l7 7 15-16" /></svg>
                  </div>
                  <h4>Your order is on its way to our kitchen</h4>
                  <p className="muted">{placed?.count} item{placed?.count === 1 ? '' : 's'} · ₹{placed?.total}. Make sure you press <b>Send</b> in WhatsApp — we’ll reply with confirmation.</p>
                  <p className="muted">Didn’t open? Call us at <a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a>.</p>
                  <button className="btn btn-ghost" onClick={() => setOpen(false)}>Back to the menu</button>
                </motion.div>
              )}
            </AnimatePresence>

            {lines.length > 0 && step !== 'done' && (
              <footer className="drawer-foot">
                <dl className="bill">
                  <div><dt>Subtotal</dt><dd>₹{subtotal}</dd></div>
                  <div><dt>Packaging</dt><dd>₹{packaging}</dd></div>
                  <div className="total"><dt>Total</dt><dd>₹{total}</dd></div>
                </dl>
                {step === 'checkout' && belowMin && <p className="notice small">Minimum ₹{SITE.minDeliveryOrder} for delivery — add a little more or choose takeaway.</p>}
                {step === 'cart' ? (
                  <button className="btn btn-gold btn-lg block" onClick={() => setStep('checkout')}>Checkout · ₹{total} <ArrowIcon /></button>
                ) : (
                  <div className="foot-row">
                    <button className="btn btn-ghost" onClick={() => setStep('cart')}>Back</button>
                    <button className="btn btn-whatsapp btn-lg grow" type="submit" form="checkout-form" disabled={belowMin}>
                      <WhatsAppIcon /> Send order
                    </button>
                  </div>
                )}
              </footer>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
