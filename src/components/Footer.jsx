import { brand, nav, services } from '../data/site.js'
import { noRedirect } from '../lib/links.js'
import {
  FiPhone,
  FiMail,
  FiMapPin,
  FaWhatsapp,
  FaInstagram,
  FaFacebookF,
  FaYoutube,
} from '../lib/icons.js'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <div className="footer__logo">
            <span className="footer__mark">N</span>
            <div>
              <strong>NeuroSalud</strong>
              <small>{brand.tagline}</small>
            </div>
          </div>
          <p className="footer__desc">
            Centro de neurocirugía y columna en Costa Rica. Diagnóstico y tratamiento
            quirúrgico del cerebro, la columna y el sistema nervioso.
          </p>
          <div className="footer__social">
            <a href="#inicio" onClick={noRedirect} aria-label="WhatsApp"><FaWhatsapp /></a>
            <a href="#inicio" onClick={noRedirect} aria-label="Instagram"><FaInstagram /></a>
            <a href="#inicio" onClick={noRedirect} aria-label="Facebook"><FaFacebookF /></a>
            <a href="#inicio" onClick={noRedirect} aria-label="YouTube"><FaYoutube /></a>
          </div>
        </div>

        <div className="footer__col">
          <h4>Navegación</h4>
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4>Especialidades</h4>
          <ul>
            {services.slice(0, 5).map((s) => (
              <li key={s.title}>
                <a href="#especialidades">{s.title}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4>Contacto</h4>
          <ul className="footer__contact">
            <li><FiPhone /> {brand.phoneDisplay}</li>
            <li><FiMail /> {brand.email}</li>
            <li><FiMapPin /> {brand.address}</li>
          </ul>
        </div>
      </div>

      <div className="footer__bar">
        <div className="container footer__bar-inner">
          <span>© 2026 {brand.clinicFull}. Sitio demo con fines de portafolio.</span>
          <div className="footer__legal">
            <a href="#inicio" onClick={noRedirect}>Política de privacidad</a>
            <a href="#inicio" onClick={noRedirect}>Términos</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
