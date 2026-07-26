import { about, brand } from '../data/site.js'
import { AGENDA_HREF } from '../lib/links.js'
import { FiCheck, FiChevronRight } from '../lib/icons.js'
import useReveal from '../hooks/useReveal.js'
import './About.css'

export default function About() {
  useReveal()
  return (
    <section className="section about" id="especialista">
      <div className="container about__inner">
        <div className="about__media reveal">
          <img src={brand.photo} alt={`${brand.doctor}, ${brand.role}`} loading="lazy" />
          <div className="about__badge">
            <strong>{brand.doctor}</strong>
            <span>{brand.role} · Cód. médico 0000</span>
          </div>
        </div>

        <div className="about__content reveal">
          <span className="kicker">El especialista</span>
          <h2 className="section-title">{about.lead}</h2>
          {about.paragraphs.map((p, i) => (
            <p className="about__text" key={i}>
              {p}
            </p>
          ))}
          <ul className="about__list">
            {about.credentials.map((c) => (
              <li key={c}>
                <FiCheck /> <span>{c}</span>
              </li>
            ))}
          </ul>
          <a className="btn btn-primary about__cta" href={AGENDA_HREF}>
            Agendar una valoración <FiChevronRight />
          </a>
        </div>
      </div>
    </section>
  )
}
