import { profile, quranicCore } from '../data/content.js'
import Logo from './Logo.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <Logo />
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <ul>
          <li><a href={`mailto:${profile.email}`}>Email</a></li>
          <li><a href={profile.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a></li>
          <li><a href={quranicCore.instagram} target="_blank" rel="noreferrer">Instagram</a></li>
          <li><a href={quranicCore.facebook} target="_blank" rel="noreferrer">Facebook</a></li>
        </ul>
      </div>
    </footer>
  )
}
