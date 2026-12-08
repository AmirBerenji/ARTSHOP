const A = ['Ceramics', 'Paper', 'Pencils', 'Colour', 'Books', 'Lamps']
const B = ['Wrapped by hand', 'Made to order', 'One of a kind', 'Open every day']

function Row({ words, reverse, tone }) {
  const run = [...words, ...words]
  return (
    <div className={`marquee__row${reverse ? ' is-rev' : ''} marquee__row--${tone}`}>
      {[0, 1].map((k) => (
        <ul className="marquee__track" key={k} aria-hidden={k === 1 ? 'true' : undefined}>
          {run.map((w, i) => (
            <li key={i}>
              <span>{w}</span>
              <i className="spark" aria-hidden="true">✺</i>
            </li>
          ))}
        </ul>
      ))}
    </div>
  )
}

export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <Row words={A} tone="ink" />
      <Row words={B} reverse tone="accent" />
    </div>
  )
}
