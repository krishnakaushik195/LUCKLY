import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { prefersReducedMotion } from '../hooks/useUtils'

export default function Loader({ onDone }) {
  const root = useRef(null)
  const [count, setCount] = useState(0)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const reduced = prefersReducedMotion()
    const counter = { v: 0 }
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = ''
          onDone?.()
        },
      })
      if (reduced) {
        tl.to(root.current, { autoAlpha: 0, duration: 0.4, delay: 0.3 })
        return
      }
      tl.to('.ld-draw', { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut', stagger: 0.08 }, 0)
        .to('.ld-fill', { opacity: 1, duration: 0.6 }, 1.0)
        .to('.ld-steam path', { strokeDashoffset: 0, opacity: 1, duration: 0.9, stagger: 0.15, ease: 'power1.out' }, 1.1)
        .to(counter, { v: 100, duration: 2, ease: 'power2.inOut', onUpdate: () => setCount(Math.round(counter.v)) }, 0)
        .from('.ld-word span', { yPercent: 120, rotateX: -80, opacity: 0, stagger: 0.04, duration: 0.8, ease: 'expo.out' }, 0.5)
        .to('.ld-lid', { y: -18, rotate: -14, transformOrigin: '50% 100%', duration: 0.5, ease: 'back.out(3)' }, 1.7)
        .to('.ld-center', { scale: 0.9, opacity: 0, duration: 0.5, ease: 'power3.in' }, 2.25)
        .to('.ld-panel', { yPercent: -100, duration: 0.9, ease: 'expo.inOut', stagger: 0.06 }, 2.45)
        .set(root.current, { display: 'none' })
    }, root)
    return () => {
      ctx.revert()
      document.body.style.overflow = ''
    }
  }, [onDone])

  const word = 'Lucky Food Court'
  return (
    <div className="loader" ref={root} aria-hidden="true">
      <div className="ld-panels">
        {[0, 1, 2, 3, 4].map((i) => <div key={i} className="ld-panel" />)}
      </div>
      <div className="ld-center">
        <svg className="ld-handi" viewBox="0 0 200 170">
          <g className="ld-steam">
            <path d="M80 48c-8-12 8-16 0-30" />
            <path d="M100 44c-8-12 8-16 0-32" />
            <path d="M120 48c-8-12 8-16 0-30" />
          </g>
          <g className="ld-lid">
            <path className="ld-draw" d="M58 78c4-18 22-28 42-28s38 10 42 28" />
            <circle className="ld-draw" cx="100" cy="46" r="5" />
          </g>
          <path className="ld-fill" d="M46 86h108c0 34-24 62-54 62S46 120 46 86Z" />
          <path className="ld-draw" d="M46 86h108c0 34-24 62-54 62S46 120 46 86Z" />
          <path className="ld-draw" d="M40 80h120" />
          <path className="ld-draw" d="M58 104h84" />
        </svg>
        <div className="ld-word" aria-label={word}>
          {word.split('').map((c, i) => <span key={i}>{c === ' ' ? '\u00a0' : c}</span>)}
        </div>
        <div className="ld-count">{String(count).padStart(3, '0')}<small>%</small></div>
        <p className="ld-sub">Sealing the dum…</p>
      </div>
    </div>
  )
}
