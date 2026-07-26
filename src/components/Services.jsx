import { services } from '../data/site.js'
import { AGENDA_HREF } from '../lib/links.js'
import { FiArrowRight } from '../lib/icons.js'
import useReveal from '../hooks/useReveal.js'
import './Services.css'

export default function Services() {
  useReveal()
  return (
    <section className="section section--soft" id="especialidades">
      <div className="container">
        <div className="section-head section-head--center reveal">
          <span className="kicker">Especialidades</span>
          <h2 className="section-title">Áreas de atención neuroquirúrgica</h2>
          <p className="section-lead">
            Abordajes de alta precisión para las principales patologías del cerebro, la
            columna y el sistema nervioso.
          </p>
        </div>

        <div className="svc__grid">
          {services.map((s) => (
            <article className="svc__card reveal" key={s.title}>
              <div className="svc__media">
                <img src={s.img} alt={s.title} loading="lazy" />
              </div>
              <div className="svc__body">
                <h3 className="svc__title">{s.title}</h3>
                <p className="svc__text">{s.text}</p>
                <a className="svc__link" href={AGENDA_HREF}>
                  Más información <FiArrowRight />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
