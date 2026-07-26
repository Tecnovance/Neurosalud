import { hero, brand } from '../data/site.js'
import { AGENDA_HREF } from '../lib/links.js'
import { FiChevronRight, FiPhone, FiClock, FiCheck } from '../lib/icons.js'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <img className="hero__img" src="/images/hero.jpg" alt="" aria-hidden="true" />
      <div className="hero__overlay" />
      <div className="container hero__inner">
        <div className="hero__content">
          <span className="hero__kicker">{hero.kicker}</span>
          <h1 className="hero__title">{hero.title}</h1>
          <p className="hero__subtitle">{hero.subtitle}</p>
          <div className="hero__actions">
            <a className="btn btn-green" href={AGENDA_HREF}>
              {hero.ctaPrimary} <FiChevronRight />
            </a>
            <a className="btn btn-on-dark" href="#especialidades">
              {hero.ctaSecondary}
            </a>
          </div>
          <ul className="hero__points">
            <li><FiCheck /> +3.000 cirugías realizadas</li>
            <li><FiCheck /> Atención en 3 sedes del país</li>
          </ul>
        </div>

        <aside className="hero__card">
          <h3>Reserve su valoración</h3>
          <p>Atención personalizada con el especialista.</p>
          <div className="hero__card-row">
            <span className="hero__card-ico"><FiPhone /></span>
            <div>
              <small>Citas</small>
              <strong>{brand.phoneDisplay}</strong>
            </div>
          </div>
          <div className="hero__card-row">
            <span className="hero__card-ico"><FiClock /></span>
            <div>
              <small>Horario</small>
              <strong>Lun a Vie · 8:00 – 17:00</strong>
            </div>
          </div>
          <a className="btn btn-primary hero__card-btn" href={AGENDA_HREF}>
            Agendar cita
          </a>
        </aside>
      </div>
    </section>
  )
}
