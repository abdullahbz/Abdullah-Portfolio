import { profile } from '../data/content.js'
import photo from '../assets/profile.jpg'
import Tilt from './Tilt.jsx'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-text">
          <p className="eyebrow">Assalamu Alaikum, I am</p>
          <h1>{profile.name}</h1>
          <p className="role">{profile.title}</p>
          <ul className="chips">
            {profile.highlights.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <div className="actions">
            <a className="button" href="#projects">Explore My Work</a>
            <a className="button ghost" href={profile.cv} download>Download My CV</a>
          </div>
        </div>
        <div className="stage">
          <span className="orbit one" aria-hidden="true" />
          <span className="orbit two" aria-hidden="true" />
          <Tilt className="arch">
            <img src={photo} alt={profile.name} width="800" height="1096" />
          </Tilt>
          <span className="float a" aria-hidden="true">&lt;/&gt;</span>
          <span className="float b" aria-hidden="true">۞</span>
          <span className="float c">Karachi, PK</span>
        </div>
      </div>
    </section>
  )
}
