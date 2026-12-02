const WORDS = ['Hyderabadi Dum', 'Ulavacharu', 'Chicken 65', 'Mughlai', 'Apollo Fish', 'Kaju Paneer', 'Dragon Chicken', 'Family Pack']

export default function Marquee({ reverse = false, words = WORDS }) {
  const row = [...words, ...words]
  return (
    <div className={`marquee ${reverse ? 'is-reverse' : ''}`} aria-hidden="true">
      <div className="marquee-track">
        {row.map((w, i) => (
          <span key={i} className="marquee-item">
            {w}
            <svg viewBox="0 0 24 24" width="22" height="22"><path d="M12 2l2.4 7.6H22l-6.2 4.6 2.4 7.6L12 17.2 5.8 21.8l2.4-7.6L2 9.6h7.6z" fill="currentColor" /></svg>
          </span>
        ))}
      </div>
    </div>
  )
}
