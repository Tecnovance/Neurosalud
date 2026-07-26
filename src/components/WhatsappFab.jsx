import { AGENDA_HREF } from '../lib/links.js'
import { FaWhatsapp } from '../lib/icons.js'
import './WhatsappFab.css'

export default function WhatsappFab() {
  return (
    <a className="wa-fab" href={AGENDA_HREF} aria-label="Contáctenos">
      <FaWhatsapp size={26} />
    </a>
  )
}
