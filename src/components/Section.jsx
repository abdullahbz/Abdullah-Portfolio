import Reveal from './Reveal.jsx'

export default function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="section">
      <div className="container">
        <Reveal className="heading">
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
          <span className="ornament" aria-hidden="true">✦</span>
        </Reveal>
        {children}
      </div>
    </section>
  )
}
