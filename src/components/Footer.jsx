import { SHOP } from '../data.js'

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="wrap">
        <div className="footer__row">
          <p className="footer__name">ARTSHOP</p>
          <div className="footer__cols">
            <p>
              <a className="draw" href={SHOP.mapUrl} target="_blank" rel="noreferrer">
                {SHOP.address}, {SHOP.city}
              </a>
              <br />
              Open daily, {SHOP.hours.label}
            </p>
            <p>
              <a className="draw" href={`mailto:${SHOP.email}`}>{SHOP.email}</a>
            </p>
          </div>
        </div>
        <p className="credits">
          Photographs via Wikimedia Commons: Vyacheslav Kirillin, quinn norton, Jan Kahánek, Joanna Kosinska, LoMit,
          Nenad Stojkovic, Brandi Redd, Dietmar Rabich, Kelly Sikkema. © {new Date().getFullYear()} ARTSHOP.
        </p>
      </div>
    </footer>
  )
}
