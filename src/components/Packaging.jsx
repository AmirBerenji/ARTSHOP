import { PACKAGING } from '../data.js'
import Frame from './Frame.jsx'

export default function Packaging() {
  return (
    <section className="section packaging" id="packaging" aria-labelledby="pack-h">
      <div className="wrap packaging__grid">
        <div className="packaging__text" data-reveal="up">
          <h2 id="pack-h">Packaging made with care</h2>
          <p className="lead-sm">
            The wrapping is part of the gift. Every piece leaves the shop folded, tied and ready to hand over.
          </p>
          <ul className="packlist">
            {PACKAGING.map((p) => (
              <li key={p.name}>
                <span className="packlist__name">{p.name}</span>
                <span className="packlist__text">{p.text}</span>
              </li>
            ))}
          </ul>
          <a className="link link--arrow" href="#contact">Ask about packaging</a>
        </div>

        <div className="packaging__art">
          <div className="pkw pkw--tall" data-speed="-0.06" data-reveal="frame" style={{ '--d': '0ms' }}><Frame
            id="c823"
            widths={[500, 960]}
            alt="Overlapping sheets of pale grey-green card seen from above"
            ratio="4 / 5"
            sizes="(max-width: 900px) 90vw, 28vw"
            className="pk pk--tall"
            href="#contact"
          /></div>
          <div className="pkw" data-speed="0.07" data-reveal="frame" style={{ '--d': '180ms' }}><Frame
            id="c826"
            widths={[500, 960]}
            alt="Curved sheets of paper glowing teal and mint against black"
            ratio="4 / 3"
            sizes="(max-width: 900px) 45vw, 22vw"
            className="pk pk--a"
            href="#contact"
          /></div>
          <div className="pkw" data-speed="-0.04" data-reveal="frame" style={{ '--d': '340ms' }}><Frame
            id="m61777177"
            widths={[500, 960]}
            alt="A stack of folded wool blankets on a dark wooden table"
            ratio="4 / 3"
            sizes="(max-width: 900px) 45vw, 22vw"
            className="pk pk--b"
            href="#contact"
          /></div>
        </div>
      </div>
    </section>
  )
}
