import { certificates } from '../data/content.js'
import Section from './Section.jsx'
import Tilt from './Tilt.jsx'
import Logo from './Logo.jsx'

export default function Certificates() {
  return (
    <Section id="certificates" eyebrow="Achievements" title="Certifications">
      <ul className="cert-grid">
        {certificates.map((name) => (
          <li key={name}>
            <Tilt className="certificate">
              <Logo size={52} />
              <small>Certification</small>
              <h3>{name}</h3>
            </Tilt>
          </li>
        ))}
      </ul>
    </Section>
  )
}
