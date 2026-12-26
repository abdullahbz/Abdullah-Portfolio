import { experience } from '../data/content.js'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'

export default function Experience() {
  return (
    <Section id="experience" eyebrow="What I have done" title="Professional Experience">
      <div className="grid three">
        {experience.map((job, i) => (
          <Reveal key={job.role} delay={i * 100} className="glass">
            <h3>{job.role}</h3>
            <p className="gold">{job.place}</p>
            <p className="muted">{job.meta}</p>
            <ul className="bullets">
              {job.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
