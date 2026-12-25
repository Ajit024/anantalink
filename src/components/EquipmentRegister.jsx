import { Link } from 'react-router'
import { ArrowRight, Check } from 'lucide-react'

const POINTS = [
  'Load your equipment list from Excel',
  'Report a fault by scanning the label',
  'Keep the repair and service history of each machine',
  'See what is due for service',
]

export default function EquipmentRegister() {
  return (
    <section id="equipment-register" className="section hp-eq">
      <div className="container hp-eq-grid">
        <div>
          <div className="section-label">Equipment register. Available now</div>
          <h2>Know every machine. Know what is due.</h2>
          <p className="eq-lede">
            Put a QR label on each machine. Staff scan it with a phone to see its status, report a fault or check its
            service history. The biomedical team sees what is broken and what is due for service.
          </p>
          <ul className="eq-points">
            {POINTS.map(p => <li key={p}><Check size={16} strokeWidth={2.6} aria-hidden="true" />{p}</li>)}
          </ul>
          <Link to="/contact" className="btn btn-primary btn-lg">Book a free equipment check <ArrowRight size={17} /></Link>
          <small className="eq-note">Uses QR labels. It does not show live location.</small>
        </div>

        <div className="hp-eq-visual">
          <img className="hp-photo" src="/images/photos/engineer-pump.webp" width="1600" height="1120" loading="lazy"
            alt="A biomedical engineer checks an infusion pump in an equipment room" />
          <figure className="hp-laptop">
            <img src="/images/photos/app-equipment.webp" width="1600" height="817" loading="lazy"
              alt="Equipment list in the SmartHospital app: ten machines with ward, status and next service date" />
            <figcaption>Real app screen with demo data</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
