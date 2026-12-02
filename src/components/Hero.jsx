import { Fragment, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useCart } from '../context/CartContext'
import { byId } from '../data/menu'
import { SITE } from '../data/site'
import { ArrowIcon, ClockIcon, PlusIcon, StarIcon } from './Icons'
import { flyToCart, prefersReducedMotion } from '../hooks/useUtils'

gsap.registerPlugin(ScrollTrigger)

const FEATURED = byId['chicken-fry-pieces-biryani']

export default function Hero({ ready }) {
  const section = useRef(null)
  const canvas = useRef(null)
  const sceneRef = useRef(null)
  const featImg = useRef(null)
  const [webgl, setWebgl] = useState(true)
  const readyRef = useRef(ready)
  const introPlayed = useRef(false)
  const { add } = useCart()

  const playIntro = () => {
    if (introPlayed.current || !sceneRef.current || !readyRef.current) return
    introPlayed.current = true
    sceneRef.current.intro(0.1)
  }

  // Boot the Three.js scene lazily so the first paint stays fast
  useEffect(() => {
    let disposed = false
    let io
    const test = document.createElement('canvas')
    if (!(test.getContext('webgl2') || test.getContext('webgl'))) {
      setWebgl(false)
      return
    }
    import('../three/BiryaniScene').then(({ createBiryaniScene }) => {
      if (disposed || !canvas.current) return
      const scene = createBiryaniScene(canvas.current, { reducedMotion: prefersReducedMotion() })
      sceneRef.current = scene
      io = new IntersectionObserver(([e]) => (e.isIntersecting ? scene.resume() : scene.pause()), { threshold: 0 })
      io.observe(section.current)
      playIntro()
    })
    return () => {
      disposed = true
      io?.disconnect()
      sceneRef.current?.dispose()
      sceneRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    readyRef.current = ready
    if (!ready) return
    playIntro()
    const reduced = prefersReducedMotion()
    const ctx = gsap.context(() => {
      if (!reduced) {
        gsap.timeline({ defaults: { ease: 'expo.out' } })
          .from('.hero-kicker', { y: 30, opacity: 0, duration: 1 }, 0.2)
          .from('.hero-title .w > span', { yPercent: 115, rotate: 6, duration: 1.4, stagger: 0.07 }, 0.25)
          .from('.hero-lead', { y: 30, opacity: 0, duration: 1.2 }, 0.7)
          .from('.hero-ctas > *', { y: 30, opacity: 0, duration: 1, stagger: 0.1 }, 0.85)
          .from('.hero-meta > *', { y: 20, opacity: 0, duration: 1, stagger: 0.08 }, 1)
          .from('.hero-feature', { y: 80, rotateX: -40, opacity: 0, duration: 1.6 }, 1.3)
          .from('.hero-scroll', { opacity: 0, duration: 1 }, 1.6)
      }
      ScrollTrigger.create({
        trigger: section.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => sceneRef.current?.setProgress(self.progress),
      })
      if (!reduced) {
        gsap.to('.hero-copy', {
          yPercent: -18, opacity: 0, ease: 'none',
          scrollTrigger: { trigger: section.current, start: 'top top', end: '80% top', scrub: true },
        })
      }
    }, section)
    return () => ctx.revert()
  }, [ready])

  const title = [['Dum-sealed.'], ['Slow-cooked.'], ['Served', <em key="l">Lucky.</em>]]

  return (
    <section className="hero" id="top" ref={section}>
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-glow" />
        <div className="hero-grain" />
      </div>
      {webgl ? (
        <canvas ref={canvas} className="hero-canvas" aria-label="3D animated biryani handi with floating spices. Drag to spin." role="img" data-cursor="Drag" />
      ) : (
        <img className="hero-fallback" src={FEATURED.img} alt="" />
      )}
      <div className="hero-shade" aria-hidden="true" />

      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="hero-kicker"><span className="dot" /> Tuni’s home of Hyderabadi &amp; Andhra biryani</p>
          <h1 className="hero-title">
            {title.map((line, i) => (
              <span className="line" key={i}>
                {line.map((w, j) => (
                  <Fragment key={j}>
                    <span className="w"><span>{w}</span></span>
                    {j < line.length - 1 ? ' ' : ''}
                  </Fragment>
                ))}
              </span>
            ))}
          </h1>
          <p className="hero-lead">
            Copper handis, saffron-kissed basmati and masalas ground every morning.
            From fiery Chicken 65 to smoky Ulavacharu biryani — order hot, eat happy.
          </p>
          <div className="hero-ctas">
            <a href="#menu" className="btn btn-gold btn-lg magnetic" data-cursor="Hungry?">
              Order now <ArrowIcon />
            </a>
            <a href="#signature" className="btn btn-ghost btn-lg">Our signatures</a>
          </div>
          <ul className="hero-meta">
            <li><StarIcon className="gold" /> <b>{SITE.rating}</b> <span>{SITE.reviewCount}+ reviews</span></li>
            <li><b>₹{SITE.costForTwo}</b> <span>for two</span></li>
            <li><ClockIcon /> <span>{SITE.hours}</span></li>
          </ul>
        </div>

        <aside className="hero-feature" aria-label="Today's bestseller">
          <div className="hf-img">
            <img ref={featImg} src={FEATURED.img} alt={FEATURED.name} width="96" height="96" />
          </div>
          <div className="hf-body">
            <small>Bestseller today</small>
            <strong>{FEATURED.name}</strong>
            <span>₹{FEATURED.price}</span>
          </div>
          <button
            className="hf-add"
            onClick={() => { add(FEATURED.id); flyToCart(featImg.current) }}
            aria-label={`Add ${FEATURED.name} to cart`}
            data-cursor="Add"
          >
            <PlusIcon />
          </button>
        </aside>
      </div>

      <a href="#menu" className="hero-scroll" aria-label="Scroll to menu">
        <span>Scroll to feast</span>
        <i />
      </a>
    </section>
  )
}
