import { useEffect, useState } from 'react'
import { navLinks } from '../data/content.js'
import useTheme from '../hooks/useTheme.js'
import Logo from './Logo.jsx'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [theme, toggleTheme] = useTheme()

  useEffect(() => {
    const onScroll = () => {
      let current = ''
      for (const [id] of navLinks) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top < 160) current = id
      }
      setActive(current)
    }
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="navbar">
      <nav className="container nav-inner" aria-label="Main">
        <a href="#home" className="brand" onClick={() => setOpen(false)}>
          <Logo />
          <span>Abdullah</span>
        </a>
        <ul id="menu" className={`nav-links ${open ? 'open' : ''}`}>
          {navLinks.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setOpen(false)}>{label}</a>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <button type="button" className="icon-button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
            {theme === 'dark' ? '☀' : '☾'}
          </button>
          <button type="button" className="icon-button menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label="Menu">
            {open ? '✕' : '☰'}
          </button>
        </div>
      </nav>
    </header>
  )
}
