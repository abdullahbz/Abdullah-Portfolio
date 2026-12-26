import { islamicSkills } from '../data/content.js'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'

export default function IslamicSkills() {
  return (
    <Section id="islamic" eyebrow="Knowledge of Deen" title="Islamic Qualifications">
      <ul className="grid three">
        {islamicSkills.map((skill, i) => (
          <li key={skill}>
            <Reveal delay={(i % 3) * 90} className="glass seal">
              <span aria-hidden="true">۞</span>
              <h3>{skill}</h3>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}
