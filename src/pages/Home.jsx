import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import ProblemSolution from '../components/ProblemSolution'
import EquipmentRegister from '../components/EquipmentRegister'

const PROOF = [
  { k: 'HL7 FHIR R4', d: 'Data sharing interface' },
  { k: 'BLE 5 · MQTT', d: 'Open device protocols' },
  { k: 'On-site server', d: 'Runs inside the hospital' },
  { k: 'Offline-first', d: 'Works on the hospital’s own network' },
]

const FEATURED = [
  { id: 'safeward', status: 'In development', title: 'SafeWard',
    desc: 'Digital obs, early warning scores, timely escalation.', to: '/safeward' },
  { id: 'vsm', status: 'In development', title: 'Patient Monitoring',
    desc: 'Wearable vitals, streamed to the right nurse.' },
  { id: 'dash', status: null, title: 'Command Dashboard',
    desc: 'Patients, devices and alerts in one live view.' },
  { id: 'ble', status: 'Core platform', title: 'BLE IoT Infrastructure',
    desc: 'The vendor-neutral wireless layer under every module.' },
]

const ROADMAP = [
  { title: 'RTLS Asset Tracking', desc: 'Live location is in development' },
  { title: 'Environmental Monitoring', desc: 'Room temperature, humidity, pressure and air particles' },
  { title: 'Hospital Automation', desc: 'Nurse-call routing, code-blue, energy' },
  { title: 'Hospital Digital Twin', desc: 'A live model of your floors' },
  { title: 'Self-Service Kiosk', desc: 'Check-in, tokens and consent' },
]

const CAPABILITIES = [
  { title: 'Device & wearable integration', desc: 'Any vendor’s sensors on one secure layer.' },
  { title: 'Offline-first edge gateways',   desc: 'Alerts keep flowing when the network doesn’t.' },
  { title: 'HIS / EMR integration',         desc: 'HL7 / FHIR into the systems you use.' },
  { title: 'Real-time dashboards',          desc: 'Ward to command centre, one screen.' },
  { title: 'Mobile alerts & escalation',    desc: 'Right alert, right phone, acknowledged.' },
  { title: 'Hospital IoT network design',   desc: 'Surveys, placement and rollout planning.' },
]

const STEPS = [
  { when: 'Weeks 0–2', title: 'Walk the wards together', desc: 'Map workflows, pick the costliest problem.' },
  { when: 'Weeks 3–12', title: 'Pilot one ward, one module', desc: 'Run it for real against agreed goals.' },
  { when: 'After the pilot', title: 'Grow on the same layer', desc: 'Add departments, replace nothing.' },
]

export default function Home() {
  return (
    <main className="home hp">
      <section className="hp-hero" style={{ '--hp-blur': 'url(/images/photos/nurses-phone-blur.webp)' }}>
        <div className="hp-hero-copy">
          <p className="hp-kicker">AnantLink HospitalOS. Equipment register pilots open.</p>
          <h1>Your hospital is connected. But is everything <em>working together?</em></h1>
          <p className="hp-lede">
            Monitors, tags, sensors and hospital systems mostly work alone. HospitalOS connects them, so an alert reaches the person who can act on it.
          </p>
          <div className="hp-ctas">
            <Link to="/contact" className="btn btn-primary btn-lg">Book a discovery call <ArrowRight size={17} /></Link>
            <Link to="/demo" className="hp-link">See the demo</Link>
          </div>
        </div>
        <div className="hp-hero-visual">
          <img className="hp-photo" src="/images/photos/nurses-phone.webp" width="1600" height="1818" fetchpriority="high"
            alt="Two nurses in teal scrubs checking their phones in a bright hospital corridor" />
          <figure className="hp-phone">
            <img src="/images/photos/app-phone.webp" width="780" height="1236"
              alt="SmartHospital phone app listing hospital machines, their status and when service is due" />
            <figcaption>Real app screen, demo data</figcaption>
          </figure>
        </div>
      </section>

      <section className="hp-proof" aria-label="How HospitalOS connects and runs">
        <ul className="container">{PROOF.map(p => <li key={p.k}><b>{p.k}</b>{p.d}</li>)}</ul>
      </section>

      <section className="section">
        <div className="container hp-gaps-grid">
          <div className="hp-gaps-photo">
            <img className="hp-photo" src="/images/photos/nurse-station.webp" width="1600" height="1216" loading="lazy"
              alt="Hospital staff talk over a sheet of paper at a nurse station" />
          </div>
          <div>
            <h2>Where things slip between departments, and what changes.</h2>
            <ProblemSolution />
          </div>
        </div>
      </section>

      <EquipmentRegister />

      <section className="section hp-modules">
        <div className="container">
          <div className="hp-head">
            <h2>What HospitalOS is made of.</h2>
            <p>Start with one. Each module you add uses the same devices, data and alert rules. <Link to="/solutions" className="hp-link">All modules</Link></p>
          </div>
          <img className="hp-photo hp-ward" src="/images/photos/ward-morning.webp" width="1600" height="671" loading="lazy"
            alt="A tidy hospital ward in morning light, with a row of white beds" />
          <div className="hp-module-list">
            {FEATURED.map(m => (
              <article key={m.id}>
                <h3>{m.title}</h3>
                {m.status && <span className={`hp-status${m.status === 'In development' ? ' is-dev' : ''}`}>{m.status}</span>}
                <p>{m.desc}</p>
                {m.to && <Link to={m.to} className="hp-link">Explore {m.title}</Link>}
              </article>
            ))}
          </div>
          <div className="hp-roadmap">
            <h3>Roadmap</h3>
            <ul>{ROADMAP.map(r => <li key={r.title}><b>{r.title}</b>{r.desc}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="section hp-build">
        <div className="container hp-build-grid">
          <div>
            <h2>The work behind the modules.</h2>
            <p className="hp-lede">We design and support the full path, from the sensor on a patient to the alert on a nurse’s phone.</p>
          </div>
          <dl>{CAPABILITIES.map(c => <div key={c.title}><dt>{c.title}</dt><dd>{c.desc}</dd></div>)}</dl>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>One ward. Twelve weeks. Agreed measures.</h2>
          <ol className="hp-steps">
            {STEPS.map(s => <li key={s.title}><span>{s.when}</span><h3>{s.title}</h3><p>{s.desc}</p></li>)}
          </ol>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────── */}
      <section className="hx-cta on-dark">
        <div className="container hx-cta-grid">
          <div>
            <h2>Talk to the people building it.</h2>
            <p>We’re looking for hospital pilot sites, HIS and hardware partners, clinicians who want better ward workflows, and pre-seed investors.</p>
            <Link to="/contact" className="btn btn-signal btn-lg">Book a discovery call <ArrowRight size={17} /></Link>
          </div>
          <div className="hx-cta-direct">
            <a href="mailto:contact@anantlink.com"><small>Email</small>contact@anantlink.com</a>
            <a href="https://wa.me/919148714987"><small>Phone / WhatsApp</small>+91 91487-14987</a>
            <p><small>Office</small>Ludhiana, Punjab, India</p>
          </div>
        </div>
      </section>
    </main>
  )
}

