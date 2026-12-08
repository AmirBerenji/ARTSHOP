import { useEffect } from 'react'

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* Scroll reveals, parallax layers and the progress bar, driven by one rAF loop. */
export function useScrollEffects() {
  useEffect(() => {
    const root = document.documentElement
    if (reduced()) {
      document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('in'))
      return
    }

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
      }),
      { threshold: 0.18, rootMargin: '0px 0px -6% 0px' }
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el))

    const layers = [...document.querySelectorAll('[data-speed]')]
    let ticking = false
    const update = () => {
      ticking = false
      const vh = window.innerHeight
      const max = root.scrollHeight - vh
      root.style.setProperty('--progress', max > 0 ? (window.scrollY / max).toFixed(4) : 0)
      for (const el of layers) {
        const r = el.getBoundingClientRect()
        if (r.bottom < -200 || r.top > vh + 200) continue
        const y = (r.top + r.height / 2 - vh / 2) * parseFloat(el.dataset.speed)
        el.style.setProperty('--py', `${y.toFixed(1)}px`)
      }
    }
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update) } }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
}

/* A soft ring that follows the pointer and grows over links (fine pointers only),
   plus magnetic buttons. */
export function usePointerEffects() {
  useEffect(() => {
    if (reduced() || !window.matchMedia('(pointer: fine)').matches) return
    const ring = document.createElement('div')
    ring.className = 'cursor'
    ring.setAttribute('aria-hidden', 'true')
    document.body.appendChild(ring)

    let tx = -100, ty = -100, x = -100, y = -100, raf
    const loop = () => {
      x += (tx - x) * 0.18
      y += (ty - y) * 0.18
      ring.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
      raf = requestAnimationFrame(loop)
    }
    loop()

    const move = (e) => {
      tx = e.clientX; ty = e.clientY
      ring.classList.add('is-on')
      const t = e.target.closest?.('a, button, input, select, textarea, [data-cursor]')
      ring.classList.toggle('is-link', !!t)
      const b = e.target.closest?.('.btn')
      if (b) {
        const r = b.getBoundingClientRect()
        b.style.setProperty('--mx', `${((e.clientX - r.left) / r.width - 0.5) * 12}px`)
        b.style.setProperty('--my', `${((e.clientY - r.top) / r.height - 0.5) * 10}px`)
      }
    }
    const leave = (e) => {
      const b = e.target.closest?.('.btn')
      if (b) { b.style.setProperty('--mx', '0px'); b.style.setProperty('--my', '0px') }
    }
    const out = () => ring.classList.remove('is-on')
    window.addEventListener('pointermove', move)
    document.addEventListener('pointerout', leave)
    document.documentElement.addEventListener('pointerleave', out)
    return () => {
      cancelAnimationFrame(raf)
      ring.remove()
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerout', leave)
      document.documentElement.removeEventListener('pointerleave', out)
    }
  }, [])
}

/* Pointer tilt for one element (the hero frame). */
export function tiltHandlers() {
  if (typeof window === 'undefined') return {}
  const ok = !reduced() && window.matchMedia('(pointer: fine)').matches
  if (!ok) return {}
  return {
    onPointerMove: (e) => {
      const r = e.currentTarget.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width - 0.5
      const py = (e.clientY - r.top) / r.height - 0.5
      e.currentTarget.style.setProperty('--ry', `${(px * 9).toFixed(2)}deg`)
      e.currentTarget.style.setProperty('--rx', `${(-py * 7).toFixed(2)}deg`)
    },
    onPointerLeave: (e) => {
      e.currentTarget.style.setProperty('--ry', '0deg')
      e.currentTarget.style.setProperty('--rx', '0deg')
    },
  }
}
