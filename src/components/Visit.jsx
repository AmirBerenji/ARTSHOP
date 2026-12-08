import { useEffect, useState } from 'react'
import { SHOP } from '../data.js'

function yerevanNow() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Yerevan', hour: 'numeric', minute: 'numeric', hour12: false,
  }).formatToParts(new Date())
  const h = Number(parts.find((p) => p.type === 'hour').value) % 24
  const m = Number(parts.find((p) => p.type === 'minute').value)
  return h + m / 60
}

export default function Visit() {
  const [status, setStatus] = useState(null)

  useEffect(() => {
    const tick = () => {
      const t = yerevanNow()
      const { open, close } = SHOP.hours
      setStatus(t >= open && t < close ? 'open' : 'closed')
    }
    tick()
    const id = setInterval(tick, 60000)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="section visit" id="visit" aria-labelledby="visit-h">
      <div className="wrap">
        <div className="visit__head" data-reveal="up">
          <h2 id="visit-h">Visit the shop</h2>
          <p className="muted visit__sub">On the avenue, a few steps from the centre. Come and look.</p>
        </div>
        <p className="type-moment" data-reveal="mask">
          <a className="draw" href={SHOP.mapUrl} target="_blank" rel="noreferrer">
            {SHOP.address}, {SHOP.city}
          </a>
        </p>
        <div className="visit__grid">
          <div className="hours" data-reveal="up" style={{ '--d': '0ms' }}>
            <p className="label">Hours</p>
            <p className="hours__days">{SHOP.hours.days}</p>
            <p className="hours__time">{SHOP.hours.label}</p>
            {status && (
              <p className={`status status--${status}`}>
                <span className="status__dot" aria-hidden="true" />
                {status === 'open' ? 'Open now, until 10 PM' : 'Closed now, opens at 10 AM'}
              </p>
            )}
          </div>
          <div className="hours" data-reveal="up" style={{ '--d': '150ms' }}>
            <p className="label">Address</p>
            <p className="hours__days">{SHOP.address}</p>
            <p className="hours__time">{SHOP.city}, Armenia</p>
            <a className="link link--arrow" href={SHOP.mapUrl} target="_blank" rel="noreferrer">Get directions</a>
          </div>
        </div>
      </div>
    </section>
  )
}
