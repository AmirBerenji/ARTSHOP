import Frame from './Frame.jsx'
import { tiltHandlers } from '../hooks.js'

const WORDS = ['Art', 'gifts', 'on', 'Northern', 'Avenue,', 'Yerevan']

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero__grid">
        <div className="hero__text">
          <p className="eyebrow enter" style={{ '--d': '0ms' }}>Gift gallery · Northern Avenue</p>
          <h1 aria-label="Art gifts on Northern Avenue, Yerevan">
            {WORDS.map((w, i) => (
              <span className="w" key={w} aria-hidden="true">
                <span style={{ '--i': i }}>{w}&nbsp;</span>
              </span>
            ))}
            <svg className="squiggle" viewBox="0 0 320 24" preserveAspectRatio="none" aria-hidden="true">
              <path d="M2 14 C 30 2, 50 24, 80 12 S 130 2, 160 13 S 215 24, 245 11 S 295 3, 318 12" />
            </svg>
          </h1>
          <p className="lead enter" style={{ '--d': '700ms' }}>
            One-of-a-kind pieces, wrapped by hand. Open every day, 10&nbsp;AM to 10&nbsp;PM.
          </p>
          <div className="hero__actions enter" style={{ '--d': '820ms' }}>
            <a className="btn" href="#contact">Ask for a custom gift</a>
            <a className="link link--arrow" href="#gifts">See the gifts</a>
          </div>
        </div>

        <div className="hero__art">
          <div className="hero__stack">
          <span className="orb orb--clay" data-speed="-0.10" aria-hidden="true" />
          <span className="orb orb--ochre" data-speed="0.14" aria-hidden="true" />
          <div className="hero__layer" data-speed="-0.05">
            <div className="tilt" {...tiltHandlers()}>
              <Frame
                id="f147143061"
                widths={[500, 960]}
                alt="A painted ceramic vase with blue and green flowers on a deep green ground"
                ratio="3 / 4"
                pos="50% 45%"
                sizes="(max-width: 900px) 80vw, 40vw"
                eager
                className="hero__frame"
              />
            </div>
          </div>
          <svg className="badge" viewBox="0 0 120 120" aria-hidden="true">
            <defs>
              <path id="ring" d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" />
            </defs>
            <text>
              <textPath href="#ring" startOffset="0">OPEN DAILY · 10 AM – 10 PM · NORTHERN AVE · </textPath>
            </text>
            <circle cx="60" cy="60" r="5" className="badge__dot" />
          </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
