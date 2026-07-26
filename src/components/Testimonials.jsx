import { testimonials } from '../data/site.js'
import { FiStar } from '../lib/icons.js'
import useReveal from '../hooks/useReveal.js'
import './Testimonials.css'

export default function Testimonials() {
  useReveal()
  return (
    <section className="section section--soft" id="testimonios">
      <div className="container">
        <div className="section-head section-head--center reveal">
          <span className="kicker">Testimonios</span>
          <h2 className="section-title">La confianza de nuestros pacientes</h2>
          <p className="section-lead">
            Experiencias reales de recuperación compartidas por quienes ya se atendieron.
          </p>
        </div>

        <div className="tst__grid">
          {testimonials.map((t) => (
            <article className="tst__card reveal" key={t.name}>
              <div className="tst__stars" aria-label="5 de 5 estrellas">
                {Array.from({ length: 5 }).map((_, i) => (
                  <FiStar key={i} />
                ))}
              </div>
              <p className="tst__text">“{t.text}”</p>
              <div className="tst__meta">
                <span className="tst__avatar" aria-hidden="true">{t.name.charAt(0)}</span>
                <div>
                  <strong>{t.name}</strong>
                  <small>Reseña en {t.source}</small>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
