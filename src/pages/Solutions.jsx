import { Link } from 'react-router'
import EquipmentRegister from '../components/EquipmentRegister'

const PHOTOS = {
  safeward: { src: 'nurse-notes', w: 1600, h: 1216, alt: 'A nurse writes on a clipboard beside a ward bed' },
  monitoring: { src: 'monitor-check', w: 1600, h: 1216, alt: 'A nurse connects a cable to a patient monitor above a hospital bed' },
  environmental: { src: 'patient-room', w: 1600, h: 1216, alt: 'A clean, empty patient room with a white bed and a large window' },
}

const SOLUTIONS = [

  {
    id: 'monitoring',
    icon: '🫀',
    tag: 'Clinical',
    title: 'Patient Monitoring',
    subtitle: 'Nurses should be with patients — not chasing alarms.',
    desc: `BLE wearable patches connect to a unified dashboard, routing alerts by severity to the right person on the right screen. SpO₂, ECG, heart rate, temperature, and respiratory rate — continuously, reliably, without wires tethering patients to their beds.`,
    features: [
      'BLE wearable patches for ambulatory patients',
      'HL7 FHIR integration with existing HIS/EMR',
      'Early Warning Score (EWS) auto-calculation',
      'Nurse-station, mobile, and ICU dashboard routing',
      'Historical vital trend review for handovers',
    ],
  },
     {
    id: 'self-kiosk',
    icon: '🖥️🧍',
    tag: 'Patient Experience',
    title: 'Self Service Kiosk',
    subtitle: 'Reduce waiting time before staff even step in.',
    desc: 'Self-service kiosks for patient registration, appointment check-in, token management, billing support, consent forms, and visitor management. Designed for hospitals, clinics, diagnostics centers, and reception areas where queues somehow become a full-time lifestyle.',
    features: [
      'Patient self check-in and registration',
      'Appointment token and queue management',
      'Insurance and ID verification',
      'Digital consent form capture',
      'Visitor and attendant management',
      'Integration with HIS and billing systems',
    ],
  },
  {
    id: 'environmental',
    icon: '♻️',
    tag: 'Facility Intelligence',
    title: 'Environmental Monitoring',
    subtitle: 'Hospitals are hard enough without temperature and humidity causing chaos.',
    desc: 'Monitor indoor environmental conditions across wards, ICUs, labs, pharmacies, operation theatres, and storage areas. See room conditions in one place.',
    features: [
      'Room temperature and humidity',
      'Room air pressure and air particles',
      'Alerts when a room leaves its set range',
      'Central dashboard with reports',
    ],
  },
  {
    id: 'rtls',
    icon: '📡',
    tag: 'Operations',
    title: 'RTLS Asset Tracking',
    subtitle: 'Live location for equipment, floor by floor.',
    desc: `AnantLink RTLS is planned to build a real-time picture of every tracked asset — infusion pumps, ventilators, wheelchairs, defibrillators — across floors, wings, and buildings. Live location is in development.`,
    features: [
      'Asset utilisation and idle-time analytics',
      'Auto-trigger for sterilisation workflows',
      'Exit and zone alerts for theft prevention',
      'Floor-plan heat maps and historical movement',
      'CMMS / maintenance system integration',
    ],
  },
  {
    id: 'automation',
    icon: '🏥',
    tag: 'Infrastructure',
    title: 'Hospital Automation',
    subtitle: 'The hospital that runs itself — so staff can focus on care.',
    desc: `From the moment a patient occupies a bed, the environment responds: lighting adjusts, HVAC follows occupancy, nurse-call connects to the right staff member's phone. Code-blue sequences trigger automatically. Room turnaround happens without anyone filing a housekeeping request.`,
    features: [
      'Occupancy-based HVAC and lighting control',
      'Smart nurse-call with mobile staff routing',
      'Code-blue and code-red automated sequencing',
      'Bed sensor integration — fall detection, turn reminders',
      'Automated housekeeping and room-ready alerts',
      'Energy consumption monitoring and reporting',
    ],
  },
  {
    id: 'digitaltwin',
    icon: '🧠',
    tag: 'Intelligence',
    title: 'Hospital Digital Twin',
    subtitle: 'See what is really happening — before you need to react.',
    desc: `A live 3D model of your hospital that mirrors physical reality. Patients, assets, staff, environment, and capacity — visualised together in one place. Use it to spot a bottleneck before it becomes a crisis, simulate a surge before it arrives, or understand a past incident without guesswork.`,
    features: [
      '3D floor-plan with live data overlay',
      'Capacity planning and surge event simulation',
      'Infection control zone modelling',
      'Staff distribution and workload heat maps',
      'Historical event replay for quality reviews',
      'API-ready for HIS and ERP integration',
    ],
  },
  {
    id: 'ai',
    icon: '📊',
    tag: 'Analytics',
    title: 'Optional AI & Operational Analytics',
    subtitle: 'Useful insights when the data and workflow are ready.',
    desc: `An optional analytics layer can help teams summarize operational trends and plan around patterns in suitably governed data. Core observation, reminders, and escalation workflows continue to work without AI. Any clinical signal remains subject to locally approved rules and human review; AI does not diagnose or replace a clinician.`,
    features: [
      'Operational trend summaries and configurable reports',
      'Optional forecasting where data quality supports it',
      'Clear source data and review context for insights',
      'Role-based access and human review',
      'Core alerts and workflows operate without AI',
      'Hospital governance determines where analytics is appropriate',
    ],
  },
  {
    id: 'safeward',
    icon: '🛡️',
    tag: 'Patient Safety',
    title: 'SafeWard by AnantLink',
    subtitle: 'Safer Wards. Smarter Care. Timely Action.',
    desc: 'SafeWard is a smart hospital workflow solution designed to digitise vital-sign observations, help identify early warning signs, and support timely clinical escalation. It helps nursing teams move from paper-based rounds to a more reliable, measurable process using the hospital’s approved observation protocol. SafeWard supports clinical teams; it does not replace clinical judgement.',
    features: [
      'Digital recording and tracking of patient observations',
      'Early Warning Scores configured to the hospital-approved protocol',
      'Reminders for observations that are due or overdue',
      'Role-based escalation to the responsible clinical team',
      'Ward dashboard for patient status and pending observations',
      'Planned one-ward pilot with nursing and clinical leads',
    ],
  },
  {
    id: 'ble',
    icon: '🔗',
    tag: 'Infrastructure',
    title: 'BLE IoT Infrastructure',
    subtitle: 'The foundation that everything else is built on.',
    desc: `An enterprise-grade Bluetooth Low Energy gateway mesh that covers your entire campus — secure, low-power, and vendor-agnostic. It works with the tags and sensors you already own, and can extend to Wi-Fi HaLow or LoRa for specialist coverage requirements.`,
    features: [
      'Enterprise BLE 5.x gateway mesh deployment',
      'Vendor-agnostic tag and sensor compatibility',
      'AES-128 encrypted data, on-premise option available',
      'Edge computing hubs for sub-50ms local processing',
      'Wi-Fi HaLow and LoRa for long-range coverage',
      'Network health monitoring and self-healing mesh',
    ],
  },
  

]

export default function Solutions() {
  return (
    <main className="hp">
      <section className="hp-hero hp-hero-short" style={{ '--hp-blur': 'url(/images/photos/ward-morning-blur.webp)' }}>
        <div className="hp-hero-copy">
          <p className="hp-kicker">HospitalOS Modules</p>
          <h1>Start where your hospital hurts most.</h1>
          <p className="hp-lede">
            AnantLink HospitalOS is a modular hospital operating layer. Begin with one workflow and expand as your needs grow. AI analytics is optional; core observation and escalation workflows do not depend on it.
          </p>
        </div>
        <div className="hp-hero-visual">
          <img className="hp-photo" src="/images/photos/ward-morning.webp" width="1600" height="671" fetchpriority="high"
            alt="A tidy hospital ward in morning light, with a row of white beds" />
        </div>
      </section>

      <EquipmentRegister />

      <section className="safeward-callout" aria-label="SafeWard, in development">
        <div className="container safeward-callout-inner">
          <div><span className="section-label">In development</span><h2>SafeWard · Safer Wards. Smarter Care. Timely Action.</h2><p>Digitise observations, prompt timely checks, and make escalation activity visible. SafeWard is in development. Register your interest.</p></div>
          <Link to="/safeward" className="btn btn-primary">Explore SafeWard →</Link>
        </div>
      </section>

      <nav className="hp-jump" aria-label="Jump to a module">
        <div className="container">
          {ORDERED.map(sol => <a key={sol.id} href={`#${sol.id}`}>{sol.title.replace(' by AnantLink', '')}</a>)}
        </div>
      </nav>

      <section className="section hp-rows">
        <div className="container">
          {ORDERED.filter(s => STATUS[s.id] !== 'Roadmap').map(sol => <SolutionRow key={sol.id} sol={sol} />)}
        </div>
      </section>

      <section className="section hp-build">
        <div className="container">
          <h2>Roadmap</h2>
          <div className="hp-road-grid">
            {ORDERED.filter(s => STATUS[s.id] === 'Roadmap').map(sol => <SolutionRow key={sol.id} sol={sol} />)}
          </div>
        </div>
      </section>

      {/* ── INTEGRATIONS ──────────────────────────── */}
      <section style={{ padding:'64px 0' }}>
        <div className="container">
          <div style={{ textAlign:'center' }}><div className="section-label">Interoperability</div></div>
          <h2 style={{ textAlign:'center', maxWidth:'none', fontSize:'clamp(22px,3vw,36px)', marginBottom:12 }}>
            Fits with what you already have
          </h2>
          <p style={{ textAlign:'center', color:'var(--text-secondary)', maxWidth:460, margin:'0 auto' }}>
            Share data through an HL7 FHIR R4 interface. Other systems are checked for each hospital.
          </p>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────── */}
      <section style={{ padding:'80px 0' }}>
        <div className="container" style={{ textAlign:'center' }}>
          <h2 style={{ fontSize:'clamp(24px,3.5vw,42px)', maxWidth:'none', marginBottom:16 }}>
            Not sure which module to start with?
          </h2>
          <p style={{ color:'var(--text-secondary)', fontSize:16, maxWidth:400, margin:'0 auto 32px' }}>
            We'll map your workflows and tell you honestly what will give you the most value first.
          </p>
          <Link to="/contact" className="btn btn-primary" style={{ fontSize:15 }}>
            Talk to the team →
          </Link>
        </div>
      </section>
    </main>
  )
}

const ORDER = ['safeward', 'monitoring', 'ai', 'ble', 'rtls', 'environmental', 'automation', 'digitaltwin', 'self-kiosk']
const STATUS = {
  safeward: 'In development', monitoring: 'In development', ai: null, ble: 'Core platform', environmental: 'In development',
  rtls: 'Roadmap', automation: 'Roadmap', digitaltwin: 'Roadmap', 'self-kiosk': 'Roadmap',
}
const ORDERED = ORDER.map(id => SOLUTIONS.find(x => x.id === id)).filter(Boolean)

function SolutionRow({ sol }) {
  const status = STATUS[sol.id]
  const photo = PHOTOS[sol.id]
  return (
    <article id={sol.id} className={`hp-row${photo ? ' has-photo' : ''}`}>
      <div className="hp-row-intro">
        <h2>{sol.title}</h2>
        {status && <span className={`hp-status${status === 'Core platform' ? '' : ' is-dev'}`}>{status}</span>}
        <p className="hp-row-sub">{sol.subtitle}</p>
        <p>{sol.desc}</p>
        {photo && <Features sol={sol} />}
        {sol.id === 'safeward' && <Link to="/safeward" className="hp-link">Read about SafeWard</Link>}
      </div>
      {photo
        ? <img className="hp-photo" src={`/images/photos/${photo.src}.webp`} width={photo.w} height={photo.h} alt={photo.alt} loading="lazy" />
        : <Features sol={sol} />}
    </article>
  )
}

function Features({ sol }) {
  return <ul className="hp-features">{sol.features.slice(0, 4).map(f => <li key={f}>{f}</li>)}</ul>
}
