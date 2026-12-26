import { techSkills } from '../data/content.js'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Learning and practising" title="Technical Skills">
      <ul className="grid four">
        {techSkills.map((skill, i) => (
          <li key={skill}>
            <Reveal delay={(i % 4) * 90} className="glass skill">
              <h3>{skill}</h3>
              <span className="track" aria-hidden="true"><i /></span>
              <small>Learning stage</small>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}
