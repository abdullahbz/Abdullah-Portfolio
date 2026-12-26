import { features, quranicCore } from '../data/content.js'
import Section from './Section.jsx'
import Tilt from './Tilt.jsx'

export default function Projects() {
  return (
    <Section id="projects" eyebrow="Real work" title="Featured Project">
      <div className="project glass">
        <Tilt className="mock">
          <div className="mock-bar"><i /><i /><i /></div>
          <div className="mock-body">
            <span aria-hidden="true">۞</span>
            <strong>Quranic Core</strong>
            <p>Learn. Recite. Grow.</p>
          </div>
        </Tilt>
        <div>
          <h3>Quranic Core Online Academy</h3>
          <p>An online Quran learning academy designed to provide accessible and structured Quranic education to students worldwide, with a focus on Quran recitation, Qaida, Hifz revision and basic Arabic learning.</p>
          <ul className="bullets two">
            {features.map((f) => <li key={f}>{f}</li>)}
          </ul>
          <ul className="chips">
            {['HTML', 'CSS', 'JavaScript', 'Cloudflare Workers'].map((t) => <li key={t}>{t}</li>)}
          </ul>
          <a className="button" href={quranicCore.website} target="_blank" rel="noreferrer">Visit Live Website</a>
        </div>
      </div>
    </Section>
  )
}
