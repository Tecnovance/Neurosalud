import { useEffect, useState } from 'react'
import { brand, nav } from '../data/site.js'
import { AGENDA_HREF } from '../lib/links.js'
import { FiMenu, FiX, FiCalendar } from '../lib/icons.js'
import './Navbar.css'

function Logo() {
  return (
    <a href="#inicio" className="logo" aria-label={`${brand.clinic} inicio`}>
      <span className="logo__mark" aria-hidden="true">
        <svg viewBox="0 0 32 32" width="26" height="26">
          <path
            d="M16 5c-3.6 0-6 2.5-6 6 0 1.6.6 2.8 1.6 3.8L10 22c-.2 1.6 1.1 2.7 2.6 2.7 1 0 1.8-.5 2.3-1.2.4.5 1 .8 1.6.8"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 5c3.6 0 6 2.5 6 6 0 1.6-.6 2.8-1.6 3.8L22 22c.2 1.6-1.1 2.7-2.6 2.7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.6"
          />
        </svg>
      </span>
      <span className="logo__text">
        <strong>
          Neuro<span>Salud</span>
        </strong>
        <small>{brand.tagline}</small>
      </span>
    </a>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Con el drawer abierto, bloquea el scroll del fondo y permite cerrar con Escape.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="container nav__inner">
        <Logo />

        <nav className={`nav__menu ${open ? 'is-open' : ''}`} aria-label="Principal">
          <button className="nav__close" aria-label="Cerrar menú" onClick={() => setOpen(false)}>
            <FiX size={24} />
          </button>
          {nav.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <a
            className="btn btn-primary nav__cta-mobile"
            href={AGENDA_HREF}
            onClick={() => setOpen(false)}
          >
            <FiCalendar /> Agendar cita
          </a>
        </nav>

        <div className="nav__actions">
          <a className="btn btn-primary nav__cta" href={AGENDA_HREF}>
            <FiCalendar /> Agendar cita
          </a>
          <button
            className="nav__toggle"
            aria-label="Abrir menú"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <FiMenu size={26} />
          </button>
        </div>
      </div>
      {open && <div className="nav__backdrop" onClick={() => setOpen(false)} />}
    </header>
  )
}
