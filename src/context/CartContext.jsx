import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { byId } from '../data/menu'
import { SITE } from '../data/site'

const CartContext = createContext(null)
const STORAGE_KEY = 'lucky-cart-v1'

function loadCart() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
    return Object.fromEntries(Object.entries(parsed).filter(([id, q]) => byId[id] && q > 0))
  } catch {
    return {}
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart)
  const [open, setOpen] = useState(false)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const add = useCallback((id, qty = 1) => {
    setItems((s) => ({ ...s, [id]: Math.min(20, (s[id] || 0) + qty) }))
    setToast({ id, key: Date.now() })
  }, [])

  const setQty = useCallback((id, qty) => {
    setItems((s) => {
      const next = { ...s }
      if (qty <= 0) delete next[id]
      else next[id] = Math.min(20, qty)
      return next
    })
  }, [])

  const clear = useCallback(() => setItems({}), [])

  const value = useMemo(() => {
    const lines = Object.entries(items).map(([id, qty]) => ({ item: byId[id], qty, total: byId[id].price * qty }))
    const count = lines.reduce((a, l) => a + l.qty, 0)
    const subtotal = lines.reduce((a, l) => a + l.total, 0)
    const packaging = count ? SITE.packagingFee : 0
    return { items, lines, count, subtotal, packaging, total: subtotal + packaging, add, setQty, clear, open, setOpen, toast, setToast }
  }, [items, add, setQty, clear, open, toast])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
