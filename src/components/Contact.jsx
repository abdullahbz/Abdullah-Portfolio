import { useState } from 'react'
import { profile, quranicCore } from '../data/content.js'
import Section from './Section.jsx'

export default function Contact() {
  const [status, setStatus] = useState('idle')

  const submit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    setStatus('sending')
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString(),
      })
      if (!res.ok) throw new Error('Request failed')
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <Section id="contact" eyebrow="Get in touch" title="Contact">
      <div className="contact">
        <ul className="glass info">
          <li><small>Email</small><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
          <li><small>WhatsApp</small><a href={profile.whatsapp} target="_blank" rel="noreferrer">{profile.phone}</a></li>
          <li><small>Location</small><span>{profile.location}</span></li>
          <li><small>Instagram</small><a href={quranicCore.instagram} target="_blank" rel="noreferrer">Quranic Core Official</a></li>
        </ul>
        <form className="glass" name="contact" onSubmit={submit}>
          <input type="hidden" name="form-name" value="contact" />
          <input name="bot-field" className="trap" tabIndex="-1" autoComplete="off" aria-hidden="true" />
          <label>Name<input name="name" required autoComplete="name" /></label>
          <label>Email<input type="email" name="email" required autoComplete="email" /></label>
          <label className="wide">Subject<input name="subject" required /></label>
          <label className="wide">Message<textarea name="message" rows="5" required /></label>
          <button className="button wide" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send Message'}</button>
          <p className="wide" role="status">
            {status === 'sent' && 'Thank you. Your message has been sent.'}
            {status === 'error' && <>Message could not be sent. Please email <a className="gold" href={`mailto:${profile.email}`}>{profile.email}</a>.</>}
          </p>
        </form>
      </div>
    </Section>
  )
}
