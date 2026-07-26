import { brand } from '../data/site.js'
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
import './TopBar.css'

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <div className="topbar__left">
          <span className="topbar__item topbar__emerg">
            <FiPhone />
            <span className="topbar__emerg-label">Emergencias 24/7:</span>
            <strong>{brand.emergencyDisplay}</strong>
          </span>
          <span className="topbar__item topbar__hide">
            <FiMapPin /> {brand.address}
          </span>
        </div>
        <div className="topbar__right">
          <a href="#contacto" className="topbar__link">
            <FiMail /> {brand.email}
          </a>
          <span className="topbar__sep" />
          <div className="topbar__social">
            <a href="#inicio" onClick={noRedirect} aria-label="WhatsApp"><FaWhatsapp /></a>
            <a href="#inicio" onClick={noRedirect} aria-label="Instagram"><FaInstagram /></a>
            <a href="#inicio" onClick={noRedirect} aria-label="Facebook"><FaFacebookF /></a>
            <a href="#inicio" onClick={noRedirect} aria-label="YouTube"><FaYoutube /></a>
          </div>
        </div>
      </div>
    </div>
  )
}
