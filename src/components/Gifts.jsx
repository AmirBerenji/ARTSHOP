import { CATEGORIES, photo } from '../data.js'

/* One composition per card at desktop widths: two wide frames, then three squares. */
const RATIOS = ['4 / 3', '4 / 3', '1 / 1', '1 / 1', '1 / 1']

export default function Gifts() {
  return (
    <section className="section section--alt gifts" id="gifts" aria-labelledby="gifts-h">
      <div className="wrap">
        <div className="head-row" data-reveal="up">
          <h2 id="gifts-h">Gifts by kind</h2>
          <p className="muted">Five rooms of the shop, each one framed. Pick one to ask about it.</p>
        </div>

        <ul className="gallery">
          {CATEGORIES.map((c, i) => (
            <li key={c.id} className={`gcard gcard--${i + 1}`} data-reveal="up" style={{ '--d': `${(i % 3) * 110}ms` }}>
              <a className="gcard__link" href="#contact">
                <span className="frame frame--link">
                  <span className="frame__mat">
                    <span className="frame__pic" style={{ '--r': RATIOS[i] }}>
                      <img
                        {...photo(c.photo, c.widths)}
                        sizes="(max-width: 900px) 90vw, (min-width: 901px) 45vw"
                        alt={c.alt}
                        style={{ objectPosition: c.pos }}
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                  </span>
                </span>
                <span className="gcard__meta">
                  <span className="gcard__no">{String(i + 1).padStart(2, '0')}</span>
                  <span className="gcard__name">{c.name}</span>
                  <span className="gcard__arrow" aria-hidden="true">→</span>
                </span>
                <span className="gcard__line">{c.line}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
