import { motion } from 'framer-motion'
import { SITE, isOpenNow } from '../data/site'
import { useCart } from '../context/CartContext'
import { ArrowIcon, BagIcon, ClockIcon, InstagramIcon, PhoneIcon, PinIcon, WhatsAppIcon } from './Icons'

export default function Visit() {
  const { setOpen } = useCart()
  const open = isOpenNow()

  const channels = [
    { key: 'direct', title: 'Order direct', text: 'Build your cart here and send it to our kitchen on WhatsApp.', icon: <BagIcon />, action: () => setOpen(true), primary: true },
    { key: 'zomato', title: 'Zomato', text: 'Prefer the app? We’re on Zomato for delivery in Tuni.', href: SITE.links.zomato },
    { key: 'magicpin', title: 'magicpin', text: 'Order and earn magicpin rewards on every bill.', href: SITE.links.magicpin },
    { key: 'call', title: 'Call us', text: `Bulk & party orders: ${SITE.phoneDisplay}`, icon: <PhoneIcon />, href: `tel:${SITE.phone}` },
  ]

  return (
    <section className="visit" id="visit">
      <div className="container">
        <div className="channels">
          <div className="channels-head">
            <p className="eyebrow">Order your way</p>
            <h2 className="section-title">Hot food, <em>four ways</em></h2>
          </div>
          <div className="channel-grid">
            {channels.map((c, i) => {
              const Tag = c.href ? 'a' : 'button'
              const props = c.href ? { href: c.href, target: c.href.startsWith('http') ? '_blank' : undefined, rel: 'noopener noreferrer' } : { onClick: c.action }
              return (
                <motion.div
                  key={c.key}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Tag className={`channel ${c.primary ? 'is-primary' : ''} ch-${c.key}`} {...props} data-cursor="Go">
                    <span className="ch-icon">{c.icon || <b>{c.title[0]}</b>}</span>
                    <strong>{c.title}</strong>
                    <span>{c.text}</span>
                    <ArrowIcon className="ch-arrow" />
                  </Tag>
                </motion.div>
              )
            })}
          </div>
        </div>

        <div className="visit-grid">
          <motion.div className="visit-info" initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}>
            <p className="eyebrow">Visit us</p>
            <h2 className="section-title">Come hungry. <em>Leave lucky.</em></h2>
            <ul className="visit-list">
              <li><PinIcon /><div><b>Address</b><span>{SITE.address}</span></div></li>
              <li><ClockIcon /><div><b>Hours</b><span>Every day · {SITE.hours} <em className={`status-pill ${open ? 'is-open' : ''}`}><i />{open ? 'Open now' : 'Closed now'}</em></span></div></li>
              <li><PhoneIcon /><div><b>Phone</b><a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a></div></li>
            </ul>
            <div className="visit-ctas">
              <a className="btn btn-gold" href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">Get directions <ArrowIcon /></a>
              <a className="btn btn-ghost" href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> WhatsApp</a>
              <a className="btn btn-ghost" href={SITE.links.instagram} target="_blank" rel="noopener noreferrer"><InstagramIcon /> Instagram</a>
            </div>
          </motion.div>
          <motion.div className="map-wrap" initial={{ opacity: 0, rotateY: -20, x: 40 }} whileInView={{ opacity: 1, rotateY: 0, x: 0 }} viewport={{ once: true }} transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}>
            <iframe title="Lucky Food Court on Google Maps" src={SITE.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <span className="map-pin" aria-hidden="true"><PinIcon /></span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
