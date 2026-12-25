import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import HospitalMap from '../components/HospitalMap'

const STEPS = [
  { title: 'Scan the label', desc: 'Each machine carries a QR label. A phone scan opens its record: ward, status and next service date.' },
  { title: 'Report a fault', desc: 'Staff report the problem from the same screen. It goes on the record of that machine.' },
  { title: 'See what is due', desc: 'The biomedical team sees which machines are broken and which need service.' },
]

export default function Demo() {
  return (
    <main className="hp">
      <section className="hp-hero hp-hero-short" style={{ '--hp-blur': 'url(/images/photos/engineer-pump-blur.webp)' }}>
        <div className="hp-hero-copy">
          <p className="hp-kicker">Demo</p>
          <h1>See it before you <em>talk to us.</em></h1>
          <p className="hp-lede">
            First, the equipment register you can start with now. Then a simulated hospital with the modules we are building next.
          </p>
          <div className="hp-ctas">
            <Link to="/contact" className="btn btn-primary btn-lg">Ask for a live demo <ArrowRight size={17} /></Link>
            <a href="#hospital-map" className="hp-link">Try the hospital map</a>
          </div>
        </div>
        <div className="hp-hero-visual">
          <img className="hp-photo hp-photo-demo" src="/images/photos/engineer-pump.webp" width="1600" height="1120" fetchpriority="high"
            alt="A biomedical engineer checks an infusion pump in an equipment room" />
          <figure className="hp-phone">
            <img src="/images/photos/app-phone.webp" width="780" height="1236"
              alt="SmartHospital phone app listing hospital machines, their status and when service is due" />
            <figcaption>Real app screen, demo data</figcaption>
          </figure>
        </div>
      </section>

      <section className="section" id="equipment-demo">
        <div className="container">
          <p className="hp-kicker">Equipment register. Available now</p>
          <h2>One list for every machine.</h2>
          <figure className="hp-laptop hp-laptop-wide">
            <img src="/images/photos/app-equipment.webp" width="1600" height="817" loading="lazy"
              alt="Equipment list in the SmartHospital app: ten machines with ward, status and next service date" />
            <figcaption>Real app screen with demo data. Uses QR labels, does not show live location.</figcaption>
          </figure>
          <ol className="hp-steps hp-steps-even">
            {STEPS.map(s => <li key={s.title}><h3>{s.title}</h3><p>{s.desc}</p></li>)}
          </ol>
        </div>
      </section>

      <HospitalMap />

      <section className="section hp-demo-end">
        <div className="container">
          <h2>Want to see it with your own machines?</h2>
          <p className="hp-lede">Book a free equipment check. We label a few machines and show you the register working.</p>
          <Link to="/contact" className="btn btn-primary btn-lg">Book a free equipment check <ArrowRight size={17} /></Link>
        </div>
      </section>
    </main>
  )
}
