import { profile } from '../data/content.js'
import Reveal from './Reveal.jsx'

export default function DownloadCV() {
  return (
    <section id="cv" className="section">
      <Reveal className="container glass cv">
        <div>
          <h2>Professional CV</h2>
          <p className="muted">Education, skills, experience and contact details in one PDF.</p>
        </div>
        <a className="button" href={profile.cv} download>Download CV (PDF)</a>
      </Reveal>
    </section>
  )
}
