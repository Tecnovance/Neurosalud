import { stats } from '../data/site.js'
import { iconByName } from '../lib/icons.js'
import useCountUp from '../hooks/useCountUp.js'
import './Stats.css'

// Separador de miles con punto (+3.000), como en el diseño.
const nf = new Intl.NumberFormat('es-ES')

const format = (n, { prefix, suffix }) => `${prefix}${nf.format(Math.round(n))}${suffix}`

function StatItem({ stat }) {
  const Ico = iconByName[stat.icon]
  const [ref, value] = useCountUp(stat.to)

  return (
    <div className="stats__item">
      <span className="stats__ico" aria-hidden="true">{Ico && <Ico />}</span>
      <div className="stats__body">
        <span className="stats__value" ref={ref}>
          {/* El número animado no se anuncia; el lector de pantalla lee el final. */}
          <span aria-hidden="true">{format(value, stat)}</span>
          <span className="sr-only">{format(stat.to, stat)}</span>
        </span>
        <span className="stats__label">{stat.label}</span>
      </div>
    </div>
  )
}

export default function Stats() {
  return (
    <section className="stats" aria-label="Cifras de la clínica">
      <div className="container stats__grid">
        {stats.map((s) => (
          <StatItem stat={s} key={s.label} />
        ))}
      </div>
    </section>
  )
}
