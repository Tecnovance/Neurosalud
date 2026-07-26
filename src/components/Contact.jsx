import { useState } from 'react'
import { brand } from '../data/site.js'
import { noRedirect } from '../lib/links.js'
import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiCheck,
  FaWhatsapp,
  FaInstagram,
  FaFacebookF,
  FaYoutube,
} from '../lib/icons.js'
import useReveal from '../hooks/useReveal.js'
import './Contact.css'

const contactRows = (brand) => [
  { icon: FiPhone, label: 'Citas', value: brand.phoneDisplay },
  { icon: FaWhatsapp, label: 'WhatsApp', value: brand.phoneDisplay },
  { icon: FiMail, label: 'Correo', value: brand.email },
  { icon: FiMapPin, label: 'Ubicación', value: brand.address },
]

export default function Contact() {
  useReveal()
  const [sent, setSent] = useState(false)

  const onSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    e.target.reset()
  }

  return (
    <section className="section section--soft" id="contacto">
      <div className="container contact__inner">
        <div className="contact__info reveal">
          <span className="kicker">Contacto</span>
          <h2 className="section-title">Estamos para atenderle</h2>
          <p className="section-lead" style={{ marginBottom: 26 }}>
            Escríbanos y con gusto le orientamos sobre su caso y la disponibilidad de citas.
          </p>

          <ul className="contact__list">
            {contactRows(brand).map((r) => {
              const Ico = r.icon
              return (
                <li key={r.label}>
                  <span className="contact__ico"><Ico /></span>
                  <div>
                    <small>{r.label}</small>
                    <strong>{r.value}</strong>
                  </div>
                </li>
              )
            })}
          </ul>

          <div className="contact__social">
            <a href="#contacto" onClick={noRedirect} aria-label="WhatsApp"><FaWhatsapp /></a>
            <a href="#contacto" onClick={noRedirect} aria-label="Instagram"><FaInstagram /></a>
            <a href="#contacto" onClick={noRedirect} aria-label="Facebook"><FaFacebookF /></a>
            <a href="#contacto" onClick={noRedirect} aria-label="YouTube"><FaYoutube /></a>
          </div>
        </div>

        <form className="contact__form reveal" onSubmit={onSubmit}>
          <h3 className="contact__form-title">Solicitar información</h3>
          <div className="contact__field">
            <label htmlFor="c-name">Nombre completo</label>
            <input id="c-name" name="name" type="text" required placeholder="Su nombre" />
          </div>
          <div className="contact__field">
            <label htmlFor="c-phone">Teléfono</label>
            <input id="c-phone" name="phone" type="tel" required placeholder="8888-8888" />
          </div>
          <div className="contact__field">
            <label htmlFor="c-msg">Mensaje</label>
            <textarea
              id="c-msg"
              name="message"
              rows="4"
              required
              placeholder="Cuéntenos brevemente su caso"
            />
          </div>
          <button className="btn btn-primary contact__submit" type="submit">
            <FiCheck /> Enviar solicitud
          </button>
          {sent ? (
            <p className="contact__ok">✓ ¡Gracias! Su solicitud demo fue registrada.</p>
          ) : (
            <p className="contact__note">Formulario demostrativo — no envía datos reales.</p>
          )}
        </form>
      </div>
    </section>
  )
}
