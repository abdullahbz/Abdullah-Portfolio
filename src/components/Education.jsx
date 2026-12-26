import { useState } from 'react'
import { education } from '../data/content.js'
import Section from './Section.jsx'

const filters = ['All', 'Academic', 'Islamic', 'Technical']

export default function Education() {
  const [filter, setFilter] = useState('All')
  const list = education.filter((e) => filter === 'All' || e.type === filter)

  return (
    <Section id="education" eyebrow="My journey" title="Education">
      <div className="tabs" role="group" aria-label="Filter education">
        {filters.map((f) => (
          <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>
      <ol className="timeline">
        {list.map((e) => (
          <li key={e.title}>
            <div className="glass">
              <small>{e.type}</small>
              <h3>{e.title}</h3>
              <p>{e.place}</p>
              <span className="status">{e.status}</span>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
