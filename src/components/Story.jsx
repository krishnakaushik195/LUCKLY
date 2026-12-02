import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { byId } from '../data/menu'
import { SITE } from '../data/site'
import { prefersReducedMotion } from '../hooks/useUtils'

gsap.registerPlugin(ScrollTrigger)

const STEPS = [
  { n: '01', title: 'Marinate', text: 'Meat rests overnight in thick curd, green chilli, ginger-garlic and our house-ground garam masala.', img: byId['chicken-curry'].img },
  { n: '02', title: 'Layer', text: 'Long-grain basmati, par-boiled to 70%, layered with golden fried onions, fresh mint and saffron milk.', img: byId['veg-biryani'].img },
  { n: '03', title: 'Seal the Dum', text: 'The handi is sealed shut and slow-cooked, so the rice drinks every drop of steam and masala.', img: byId['hyderabadi-chicken-dum-biryani'].img },
  { n: '04', title: 'Serve it Hot', text: 'Opened at the pass, packed in seconds, and on its way to your table while it still steams.', img: byId['special-chicken-biryani-joint-curry'].img },
]

const STATS = [
  { value: 70, suffix: '+', label: 'Dishes on the menu' },
  { value: SITE.reviewCount, suffix: '+', label: 'Online reviews' },
  { value: 11, suffix: ' hrs', label: 'Cooking every day' },
  { value: SITE.costForTwo, prefix: '₹', label: 'Average for two' },
]

function RingText({ text, id }) {
  return (
    <svg className="ring-text" viewBox="0 0 200 200" aria-hidden="true">
      <defs><path id={id} d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" /></defs>
      <text><textPath href={`#${id}`}>{text}</textPath></text>
    </svg>
  )
}

export default function Story() {
  const section = useRef(null)
  const track = useRef(null)

  useEffect(() => {
    const reduced = prefersReducedMotion()
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 900px)', () => {
        if (reduced) return
        const tween = gsap.to(track.current, {
          x: () => -(track.current.scrollWidth - window.innerWidth),
          ease: 'none',
          scrollTrigger: {
            trigger: '.story-pin',
            start: 'top top',
            end: () => `+=${track.current.scrollWidth - window.innerWidth}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        })
        gsap.utils.toArray('.step-plate').forEach((el) => {
          gsap.fromTo(el, { rotate: -50, scale: 0.75 }, {
            rotate: 30, scale: 1, ease: 'none',
            scrollTrigger: { trigger: el, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
          })
        })
        gsap.utils.toArray('.step-copy').forEach((el) => {
          gsap.from(el.children, {
            y: 60, opacity: 0, stagger: 0.08, ease: 'power3.out',
            scrollTrigger: { trigger: el, containerAnimation: tween, start: 'left 85%', end: 'left 45%', scrub: true },
          })
        })
        gsap.to('.story-progress i', {
          scaleX: 1, ease: 'none',
          scrollTrigger: { trigger: '.story-pin', start: 'top top', end: () => `+=${track.current.scrollWidth - window.innerWidth}`, scrub: true },
        })
      })

      gsap.utils.toArray('.stat-num').forEach((el) => {
        const end = Number(el.dataset.value)
        const obj = { v: 0 }
        gsap.to(obj, {
          v: end, duration: reduced ? 0 : 2, ease: 'power3.out',
          onUpdate: () => (el.textContent = Math.round(obj.v)),
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        })
      })
      gsap.from('.stat', {
        y: 50, opacity: 0, stagger: 0.1, duration: 1, ease: 'expo.out',
        scrollTrigger: { trigger: '.stats', start: 'top 85%' },
      })
    }, section)
    return () => ctx.revert()
  }, [])

  return (
    <section className="story" id="story" ref={section}>
      <div className="story-pin">
        <div className="container story-intro">
          <p className="eyebrow">The Art of Dum</p>
          <h2 className="section-title">Four steps. <em>No shortcuts.</em></h2>
        </div>
        <div className="story-track" ref={track}>
          {STEPS.map((s) => (
            <article className="story-step" key={s.n}>
              <div className="step-visual">
                <RingText id={`ring-${s.n}`} text="LUCKY FOOD COURT · TUNI · DUM BIRYANI · " />
                <div className="step-plate"><img src={s.img} alt="" loading="lazy" /></div>
              </div>
              <div className="step-copy">
                <span className="step-n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="container story-progress" aria-hidden="true"><i /></div>
      </div>

      <div className="container stats">
        {STATS.map((s) => (
          <div className="stat" key={s.label}>
            <strong>{s.prefix}<span className="stat-num" data-value={s.value}>{s.value}</span>{s.suffix}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
