import { useEffect, useState } from 'react'
import gsap from 'gsap'

export function useMediaQuery(query) {
  const [match, setMatch] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const fn = () => setMatch(mq.matches)
    fn()
    mq.addEventListener('change', fn)
    return () => mq.removeEventListener('change', fn)
  }, [query])
  return match
}

export const useReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)')

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Flies a copy of the dish photo along an arc into the cart button.
export function flyToCart(sourceEl) {
  const target = [...document.querySelectorAll('[data-cart-target]')].find((el) => {
    const r = el.getBoundingClientRect()
    return r.width && r.bottom > 0 && r.top < window.innerHeight && getComputedStyle(el).visibility !== 'hidden'
  })
  if (!sourceEl || prefersReducedMotion()) return
  const from = sourceEl.getBoundingClientRect()
  // First add: the floating cart pill is still mounting, so aim where it appears
  const to = target ? target.getBoundingClientRect() : { left: window.innerWidth - 140, top: window.innerHeight - 70, width: 80, height: 40 }
  if (!from.width) return

  const ghost = document.createElement('div')
  ghost.className = 'fly-ghost'
  const size = Math.min(from.width, 140)
  ghost.style.cssText = `width:${size}px;height:${size}px;left:${from.left + from.width / 2 - size / 2}px;top:${from.top + from.height / 2 - size / 2}px;background-image:url("${sourceEl.currentSrc || sourceEl.src}")`
  document.body.appendChild(ghost)

  const dx = to.left + to.width / 2 - (from.left + from.width / 2)
  const dy = to.top + to.height / 2 - (from.top + from.height / 2)
  const tl = gsap.timeline({ onComplete: () => ghost.remove() })
  tl.to(ghost, { x: dx, duration: 0.85, ease: 'power1.inOut' }, 0)
    .to(ghost, { y: dy, duration: 0.85, ease: 'back.in(1.6)' }, 0)
    .to(ghost, { scale: 0.18, rotate: 300, duration: 0.85, ease: 'power2.in' }, 0)
    .to(ghost, { opacity: 0, duration: 0.15 }, 0.75)
  if (target) {
    // Framer Motion owns the floating pill's transform, so bump its content instead
    const bump = target.classList.contains('mobile-cart') ? target.firstElementChild : target
    tl.fromTo(bump, { scale: 1 }, { scale: 1.25, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' }, 0.8)
  }
}
