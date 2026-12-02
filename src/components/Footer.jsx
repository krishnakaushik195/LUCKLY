import { SITE } from '../data/site'
import { Logo } from './Header'
import { InstagramIcon, PhoneIcon, PinIcon } from './Icons'
import { KaushikCredit } from './KaushikCredit'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-word" aria-hidden="true">Lucky</div>
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo />
          <p className="muted">{SITE.tagline}.</p>
        </div>
        <nav aria-label="Footer">
          <h4>Explore</h4>
          <a href="#menu">Menu</a>
          <a href="#signature">Signatures</a>
          <a href="#story">The Dum</a>
          <a href="#visit">Visit</a>
        </nav>
        <div>
          <h4>Order on</h4>
          <a href={SITE.links.zomato} target="_blank" rel="noopener noreferrer">Zomato</a>
          <a href={SITE.links.magicpin} target="_blank" rel="noopener noreferrer">magicpin</a>
          <a href={SITE.links.justdial} target="_blank" rel="noopener noreferrer">Justdial</a>
        </div>
        <div>
          <h4>Contact</h4>
          <a href={`tel:${SITE.phone}`}><PhoneIcon width={16} height={16} /> {SITE.phoneDisplay}</a>
          <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer"><PinIcon width={16} height={16} /> Opp. Raja Grounds, Tuni</a>
          <a href={SITE.links.instagram} target="_blank" rel="noopener noreferrer"><InstagramIcon width={16} height={16} /> @lucky_food_court_</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {SITE.name}, Tuni. All rights reserved.</span>
        <KaushikCredit clientDomain={SITE.domain} theme="dark" />
      </div>
    </footer>
  )
}
