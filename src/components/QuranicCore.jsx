import { quranicCore } from '../data/content.js'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'

const links = [
  ['Website', quranicCore.website],
  ['Instagram', quranicCore.instagram],
  ['Facebook', quranicCore.facebook],
  ['WhatsApp Channel', quranicCore.channel],
]

export default function QuranicCore() {
  return (
    <Section id="quranic-core" eyebrow="Founder" title="Quranic Core">
      <Reveal className="core">
        <p className="tagline">Learn. Recite. Grow.</p>
        <p>My educational initiative, bringing Islamic education and modern technology together for learners around the world.</p>
        <ul className="pillars">
          {['Islamic Education', 'Modern Technology', 'Global Learning'].map((p) => <li key={p}>{p}</li>)}
        </ul>
        <div className="actions">
          {links.map(([label, href]) => (
            <a key={label} className="button ghost" href={href} target="_blank" rel="noreferrer">{label}</a>
          ))}
        </div>
      </Reveal>
    </Section>
  )
}
