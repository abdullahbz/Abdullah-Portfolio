import { about } from '../data/content.js'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'

export default function About() {
  return (
    <Section id="about" eyebrow="Who I am" title="About Me">
      <Reveal className="glass about">
        {about.map((text) => <p key={text}>{text}</p>)}
        <p className="meta"><strong>Languages:</strong> Urdu, English</p>
      </Reveal>
    </Section>
  )
}
