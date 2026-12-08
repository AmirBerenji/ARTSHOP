import { useEffect, useState } from 'react'

const LINKS = [
  ['Visit', '#visit'],
  ['Gifts', '#gifts'],
  ['Packaging', '#packaging'],
  ['Contact', '#contact'],
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`nav${solid ? ' nav--solid' : ''}`}>
      <div className="wrap nav__bar">
        <a className="mark" href="#top" aria-label="ARTSHOP, back to top" onClick={() => setOpen(false)}>
          <span className="mark__frame" aria-hidden="true"><i /></span>
          <span>ARTSHOP</span>
        </a>
        <nav id="nav-links" className={`nav__links${open ? ' is-open' : ''}`} aria-label="Main">
          {LINKS.map(([label, href]) => (
            <a key={href} className="link" href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="btn btn--sm nav__cta" href="#contact" onClick={() => setOpen(false)}>Ask for a custom gift</a>
        </nav>
        <button
          className="nav__toggle"
          type="button"
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr">{open ? 'Close menu' : 'Open menu'}</span>
          <span className="nav__burger" aria-hidden="true" />
        </button>
      </div>
    </header>
  )
}
