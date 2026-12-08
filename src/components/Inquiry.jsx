import { useState } from 'react'
import { OCCASIONS, SHOP } from '../data.js'

const EMPTY = { name: '', email: '', occasion: OCCASIONS[0], when: '', brief: '' }

export default function Inquiry() {
  const [v, setV] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }))

  const validate = () => {
    const e = {}
    if (!v.name.trim()) e.name = 'Tell us your name.'
    if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Enter an email we can reply to.'
    if (v.brief.trim().length < 10) e.brief = 'A sentence or two about the person helps.'
    return e
  }

  const onSubmit = (ev) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0]
      document.getElementById(`f-${first}`)?.focus()
      return
    }
    const body = [
      `Name: ${v.name}`,
      `Email: ${v.email}`,
      `Occasion: ${v.occasion}`,
      v.when && `Needed by: ${v.when}`,
      '',
      v.brief,
    ].filter((l) => l !== false && l !== '').join('\n')
    window.location.href = `mailto:${SHOP.email}?subject=${encodeURIComponent('Custom gift inquiry')}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <section className="section band inquiry" id="contact" aria-labelledby="contact-h">
      <span className="ring ring--a" data-speed="-0.12" aria-hidden="true" />
      <span className="ring ring--b" data-speed="0.1" aria-hidden="true" />
      <div className="wrap inquiry__grid">
        <div className="inquiry__text" data-reveal="up">
          <h2 id="contact-h">Ask for a custom gift</h2>
          <p className="lead-sm">
            Tell us who it is for and what they love. We will suggest pieces, a wrapping and a price, then reply by email.
          </p>
          <dl className="contact">
            <div>
              <dt>Email</dt>
              <dd><a className="draw" href={`mailto:${SHOP.email}`}>{SHOP.email}</a></dd>
            </div>
            <div>
              <dt>In the shop</dt>
              <dd>{SHOP.address}, {SHOP.city}<br />Open daily, {SHOP.hours.label}</dd>
            </div>
          </dl>
        </div>

        <form className="form" data-reveal="up" style={{ '--d': '160ms' }} onSubmit={onSubmit} noValidate>
          <div className="field">
            <label htmlFor="f-name">Your name</label>
            <input id="f-name" name="name" autoComplete="name" value={v.name} onChange={set('name')}
              aria-invalid={!!errors.name} aria-describedby={errors.name ? 'e-name' : undefined} />
            {errors.name && <p className="field__err" id="e-name">{errors.name}</p>}
          </div>
          <div className="field">
            <label htmlFor="f-email">Email</label>
            <input id="f-email" name="email" type="email" autoComplete="email" value={v.email} onChange={set('email')}
              aria-invalid={!!errors.email} aria-describedby={errors.email ? 'e-email' : undefined} />
            {errors.email && <p className="field__err" id="e-email">{errors.email}</p>}
          </div>
          <div className="form__pair">
            <div className="field">
              <label htmlFor="f-occasion">Occasion</label>
              <select id="f-occasion" name="occasion" value={v.occasion} onChange={set('occasion')}>
                {OCCASIONS.map((o) => <option key={o}>{o}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="f-when">Needed by (optional)</label>
              <input id="f-when" name="when" type="date" value={v.when} onChange={set('when')} />
            </div>
          </div>
          <div className="field">
            <label htmlFor="f-brief">Who is it for?</label>
            <textarea id="f-brief" name="brief" rows="4" value={v.brief} onChange={set('brief')}
              aria-invalid={!!errors.brief} aria-describedby={errors.brief ? 'e-brief' : undefined} />
            {errors.brief && <p className="field__err" id="e-brief">{errors.brief}</p>}
          </div>
          <button className="btn btn--light" type="submit">Send the inquiry</button>
          {sent && (
            <p className="form__note" role="status">
              Your email app should open with the message ready. Press send there to finish.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
