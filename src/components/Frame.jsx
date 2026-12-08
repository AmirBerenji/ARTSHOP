import { photo } from '../data.js'

/* A museum-style frame: thin outer line, a paper mat, the picture inset. */
export default function Frame({ id, widths, alt, ratio = '4 / 5', pos = '50% 50%', sizes, eager = false, className = '', href }) {
  const p = photo(id, widths)
  const picture = (
    <span className="frame__mat">
      <span className="frame__pic" style={{ aspectRatio: ratio }}>
        <img
          src={p.src}
          srcSet={p.srcSet}
          sizes={sizes}
          alt={alt}
          style={{ objectPosition: pos }}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
        />
      </span>
    </span>
  )
  return href ? (
    <a className={`frame frame--link ${className}`} href={href}>{picture}</a>
  ) : (
    <figure className={`frame ${className}`}>{picture}</figure>
  )
}
