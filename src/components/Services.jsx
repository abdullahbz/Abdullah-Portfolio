import { services } from '../data/content.js'
import Section from './Section.jsx'
import Tilt from './Tilt.jsx'

export default function Services() {
  return (
    <Section id="services" eyebrow="How I can help" title="Services">
      <div className="grid two">
        {services.map((s) => (
          <Tilt key={s.group} className="glass">
            <h3>{s.group}</h3>
            <ul className="bullets">
              {s.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </Tilt>
        ))}
      </div>
    </Section>
  )
}
