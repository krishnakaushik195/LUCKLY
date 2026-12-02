import { useEffect, useMemo, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AnimatePresence, motion, LayoutGroup } from 'framer-motion'
import { CATEGORIES, MENU } from '../data/menu'
import FoodCard from './FoodCard'
import { CloseIcon, SearchIcon } from './Icons'

const DIETS = [
  { id: 'all', label: 'All' },
  { id: 'veg', label: 'Veg' },
  { id: 'egg', label: 'Egg' },
  { id: 'nonveg', label: 'Non-veg' },
]

export default function Menu({ onOpen }) {
  const [cat, setCat] = useState('biryani')
  const [diet, setDiet] = useState('all')
  const [query, setQuery] = useState('')

  const q = query.trim().toLowerCase()
  const list = useMemo(
    () =>
      MENU.filter((m) => (q ? true : m.cat === cat))
        .filter((m) => diet === 'all' || m.type === diet)
        .filter((m) => !q || `${m.name} ${m.desc}`.toLowerCase().includes(q)),
    [cat, diet, q],
  )
  const category = CATEGORIES.find((c) => c.id === cat)
  const counts = useMemo(() => Object.fromEntries(CATEGORIES.map((c) => [c.id, MENU.filter((m) => m.cat === c.id).length])), [])

  // Menu height changes with filters, so pinned sections below need fresh positions
  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 700)
    return () => clearTimeout(t)
  }, [cat, diet, q])

  return (
    <section className="menu-section" id="menu">
      <div className="container">
        <div className="menu-head">
          <div>
            <p className="eyebrow">The Menu</p>
            <h2 className="section-title">Pick your <em>feast</em></h2>
          </div>
          <p className="muted menu-head-note">{MENU.length}+ dishes, cooked fresh between 11 AM and 10 PM. Add to cart and send your order straight to our kitchen.</p>
        </div>

        <div className="menu-bar">
          <LayoutGroup id="cats">
            <div className="cat-tabs" role="tablist" aria-label="Menu categories">
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={!q && cat === c.id}
                  className={`cat-tab ${!q && cat === c.id ? 'is-active' : ''}`}
                  onClick={() => { setCat(c.id); setQuery('') }}
                >
                  {!q && cat === c.id && <motion.span layoutId="cat-pill" className="cat-pill" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                  <span className="cat-label">{c.label}</span>
                  <small>{counts[c.id]}</small>
                </button>
              ))}
            </div>
          </LayoutGroup>

          <div className="menu-tools">
            <div className="diet-toggle" role="radiogroup" aria-label="Diet filter">
              {DIETS.map((d) => (
                <button key={d.id} role="radio" aria-checked={diet === d.id} className={`diet-${d.id} ${diet === d.id ? 'is-active' : ''}`} onClick={() => setDiet(d.id)}>
                  {d.id !== 'all' && <i />}{d.label}
                </button>
              ))}
            </div>
            <label className={`search ${query ? 'has-value' : ''}`}>
              <SearchIcon />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search biryani, 65, paneer…" aria-label="Search the menu" />
              {query && <button onClick={() => setQuery('')} aria-label="Clear search"><CloseIcon width={16} height={16} /></button>}
            </label>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.p
            key={q ? 'search' : cat}
            className="cat-blurb"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.35 }}
          >
            {q ? `${list.length} result${list.length === 1 ? '' : 's'} for “${query}”` : category.blurb}
          </motion.p>
        </AnimatePresence>

        <motion.div className="food-grid" layout>
          <AnimatePresence mode="popLayout">
            {list.map((item, i) => <FoodCard key={item.id} item={item} index={i} onOpen={onOpen} />)}
          </AnimatePresence>
        </motion.div>

        {list.length === 0 && (
          <div className="empty-state">
            <p>No dishes match that. Try “biryani”, “chicken” or switch the diet filter.</p>
            <button className="btn btn-ghost" onClick={() => { setQuery(''); setDiet('all') }}>Reset filters</button>
          </div>
        )}
      </div>
    </section>
  )
}
