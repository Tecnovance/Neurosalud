import { brand } from '../data/site.js'
import { AGENDA_HREF } from '../lib/links.js'
import { FiPhone, FiChevronRight } from '../lib/icons.js'
import './CtaBand.css'

export default function CtaBand() {
  return (
    <section className="cta">
      <div className="container cta__inner">
        <div>
          <h2 className="cta__title">¿Necesita una valoración especializada?</h2>
          <p className="cta__text">
            Agende su cita con el {brand.role.toLowerCase()} o llámenos para orientarle sobre
            su caso.
          </p>
        </div>
        <div className="cta__actions">
          <a className="btn btn-green" href={AGENDA_HREF}>
            Agendar cita <FiChevronRight />
          </a>
          <span className="cta__phone">
            <FiPhone /> {brand.phoneDisplay}
          </span>
        </div>
      </div>
    </section>
  )
}
