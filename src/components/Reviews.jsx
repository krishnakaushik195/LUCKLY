import { motion } from 'framer-motion'
import { SITE } from '../data/site'
import { StarIcon } from './Icons'

// Real reviews from the restaurant's public magicpin listing
const REVIEWS = [
  { name: 'Babulal D.', source: 'magicpin', text: 'I had the Chilli Chicken with Chicken Fry Piece Biryani and it was delicious! The biryani was well cooked, and the spices were perfectly balanced. Highly recommend it.' },
  { name: 'Akshay P.', source: 'magicpin', text: 'Overall great experience. The Chicken Manchurian with Chicken Dum Biryani was amazing. Super flavorful and definitely worth the price.' },
]

const PRAISE = [
  { title: 'Flavourful biryani', text: 'Customers consistently praise the balanced spices.' },
  { title: 'Well-cooked chicken', text: 'Chicken dishes noted for being cooked to perfection.' },
  { title: 'Great value', text: 'Reviewers say the food is worth every rupee.' },
]

const fade = {
  hidden: { opacity: 0, y: 60, rotateX: -20 },
  show: (i) => ({ opacity: 1, y: 0, rotateX: 0, transition: { delay: i * 0.12, duration: 0.9, ease: [0.16, 1, 0.3, 1] } }),
}

export default function Reviews() {
  return (
    <section className="reviews" id="reviews">
      <div className="container">
        <div className="reviews-head">
          <div>
            <p className="eyebrow">Word on the street</p>
            <h2 className="section-title">Loved by <em>Tuni</em></h2>
          </div>
          <div className="rating-big">
            <strong>{SITE.rating}</strong>
            <div>
              <span className="stars">{[1, 2, 3, 4].map((n) => <StarIcon key={n} />)}<StarIcon className="half" /></span>
              <small>across {SITE.reviewCount}+ online reviews</small>
            </div>
          </div>
        </div>

        <div className="reviews-grid">
          {REVIEWS.map((r, i) => (
            <motion.figure className="review-card" key={r.name} custom={i} variants={fade} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
              <span className="quote" aria-hidden="true">“</span>
              <span className="stars">{[1, 2, 3, 4, 5].map((n) => <StarIcon key={n} />)}</span>
              <blockquote>{r.text}</blockquote>
              <figcaption><b>{r.name}</b> · via {r.source}</figcaption>
            </motion.figure>
          ))}
          <motion.div className="praise-card" custom={2} variants={fade} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
            <p className="eyebrow">Most praised</p>
            <ul>
              {PRAISE.map((p) => (
                <li key={p.title}><b>{p.title}</b><span>{p.text}</span></li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
