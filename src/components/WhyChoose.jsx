import { reasons } from '../data/site.js'
import { iconByName } from '../lib/icons.js'
import useReveal from '../hooks/useReveal.js'
import './WhyChoose.css'

export default function WhyChoose() {
  useReveal()
  return (
    <section className="why">
      <div className="container why__inner">
        <div className="why__media reveal">
          <img src="/images/reception.jpg" alt="Instalaciones de NeuroSalud" loading="lazy" />
        </div>

        <div className="why__content reveal">
          <span className="kicker why__kicker">¿Por qué NeuroSalud?</span>
          <h2 className="why__title">
            Un entorno seguro para las cirugías más complejas
          </h2>
          <p className="why__lead">
            Combinamos experiencia quirúrgica, tecnología de última generación y un equipo
            humano para acompañar al paciente en cada etapa de su tratamiento.
          </p>

          <div className="why__grid">
            {reasons.map((r) => {
              const Ico = iconByName[r.icon]
              return (
                <div className="why__item" key={r.title}>
                  <span className="why__ico">{Ico && <Ico />}</span>
                  <div>
                    <h3>{r.title}</h3>
                    <p>{r.text}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
