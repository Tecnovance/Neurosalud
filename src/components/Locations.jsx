import { locations } from '../data/site.js'
import { FiMapPin, FiClock } from '../lib/icons.js'
import useReveal from '../hooks/useReveal.js'
import './Locations.css'

export default function Locations() {
  useReveal()
  return (
    <section className="section" id="sedes">
      <div className="container loc__inner">
        <div className="loc__media reveal">
          <img src="/images/reception.jpg" alt="Recepción de la clínica" loading="lazy" />
        </div>

        <div className="loc__content reveal">
          <span className="kicker">Sedes de atención</span>
          <h2 className="section-title">Consultas en tres provincias</h2>
          <p className="section-lead" style={{ marginBottom: 28 }}>
            Atención cercana a usted, con la misma calidad y tecnología en cada sede.
          </p>

          <ul className="loc__list">
            {locations.map((l) => (
              <li className="loc__item" key={l.city}>
                <div className="loc__head">
                  <span className="loc__city">{l.city}</span>
                  <span className="loc__days"><FiClock /> {l.days}</span>
                </div>
                <strong className="loc__place">{l.place}</strong>
                <span className="loc__addr"><FiMapPin /> {l.address}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
