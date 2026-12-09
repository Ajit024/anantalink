import { Link } from 'react-router'
import { BarChart3, Building2, Cpu, Gauge, HeartPulse, Layers3, MapPin, Network, Plug, Radio, Router, ShieldAlert, Smartphone, Tablet, Thermometer } from 'lucide-react'
import EcosystemFlow from '../components/EcosystemFlow'

const SOLUTIONS = [
  {
    Icon: ShieldAlert,
    tag: 'Patient Safety',
    status: 'Available for pilot',
    art: '/images/safeward-observations.svg',
    artAlt: 'SafeWard ward dashboard preview showing observation status, an early warning score, and escalation activity',
    title: 'SafeWard',
    desc: 'Digitise ward observations, surface early warning scores, remind staff when checks are due, and support timely clinical escalation.',
  },
  {
    Icon: HeartPulse,
    tag: 'Clinical',
    status: 'In development',
    art: '/images/solutions/vsm-product.webp',
    artAlt: 'Patient wearable and bedside monitor sending vital readings to a nurse dashboard',
    title: 'Patient Monitoring (VSM)',
    desc: 'Continuous vitals from BLE wearables streamed to nurse stations and mobile apps — so care teams can focus on patients, not paperwork.',
  },
  {
    Icon: BarChart3,
    tag: 'Analytics',
    status: 'In development',
    art: '/images/platform-dashboard.svg',
    artAlt: 'Hospital dashboard showing active alerts and monitored areas',
    title: 'Command Dashboard & AI Analytics',
    desc: 'One operational view of patients, devices, and alerts. Optional AI analytics can summarize trends and support planning; core workflows remain useful without AI, with people making clinical decisions.',
  },
  {
    Icon: Radio,
    tag: 'Infrastructure',
    status: 'Core platform',
    art: '/images/solutions/edge-gateway-product.webp',
    artAlt: 'BLE wearables, room sensors, and asset tags connected through a local gateway',
    title: 'BLE IoT Infrastructure',
    desc: 'The enterprise-grade wireless mesh everything else depends on. Vendor-agnostic, secure, and designed for complex hospital campuses.',
  },
  {
    Icon: MapPin,
    tag: 'Operations',
    status: 'Roadmap',
    art: '/images/devices/asset-tracker.png',
    artAlt: 'Realistic BLE asset tracker tag used to locate hospital equipment',
    title: 'RTLS Asset Tracking',
    desc: "Know where every pump, wheelchair, and ventilator is — without asking. Real-time maps that eliminate equipment searches for good.",
  },
  {
    Icon: Building2,
    tag: 'Infrastructure',
    status: 'Roadmap',
    art: '/images/solutions/connected-devices-product.webp',
    artAlt: 'Hospital bed, room, and patient devices connected to a shared network',
    title: 'Hospital Automation',
    desc: 'Smart rooms, automated nurse-call routing, code-blue sequencing, and energy management — all running quietly in the background.',
  },
  {
    Icon: Layers3,
    tag: 'Intelligence',
    status: 'Roadmap',
    art: '/images/hero-connected-ward.webp',
    artAlt: 'Isometric hospital room with connected patient monitor, gateway, and care team',
    title: 'Hospital Digital Twin',
    desc: 'A live replica of your hospital floor. See capacity, movement, and environment data together and make decisions before problems occur.',
  },
  {
    Icon: Tablet,
    tag: 'Patient Experience',
    status: 'Roadmap',
    art: '/images/devices/checkin-kiosk.png',
    artAlt: 'Freestanding touchscreen patient check-in kiosk',
    title: 'Self Service Kiosk',
    desc: 'A guided check-in for registration, appointments, and visitor workflows.',
  },
  {
    Icon: Thermometer,
    tag: 'Facility Intelligence',
    status: 'Roadmap',
    art: '/images/devices/environment-sensor.png',
    artAlt: 'Wall-mounted temperature and humidity sensor for hospital rooms',
    title: 'Environmental Monitoring',
    desc: 'Room sensors help teams track conditions in critical spaces.',
  }
]

const STATUS_COLOR = {
  'Available for pilot': 'var(--highlight)',
  'In development': 'var(--accent)',
  'Core platform': 'var(--pal-marine)',
}

const CAPABILITIES = [
  { Icon: Cpu,        title: 'BLE device & wearable integration', desc: 'Onboard vitals patches, RTLS tags, and room sensors from multiple vendors onto one secure BLE layer.' },
  { Icon: Router,     title: 'Offline-first edge gateways',        desc: 'Local processing keeps alerts flowing through power cuts and patchy hospital networks, syncing when back online.' },
  { Icon: Plug,       title: 'HIS / EMR integration',               desc: 'HL7 and FHIR-based interfaces so readings and observations land in the systems clinicians already use.' },
  { Icon: Gauge,      title: 'Real-time dashboards',                desc: 'Ward, nurse-station, and command-centre views of patients, devices, and alerts in one place.' },
  { Icon: Smartphone, title: 'Mobile alerts & escalation',          desc: 'Route the right alert to the right nurse’s phone, with acknowledgement and escalation trails.' },
  { Icon: Network,    title: 'Hospital IoT network design',         desc: 'Site surveys, gateway placement, and rollout planning for wards, ICUs, and multi-building campuses.' },
]

const WHY = [
  {
    num: '01',
    title: 'Start with one module, grow from there',
    desc: "You don't need to overhaul everything on day one. Pick the problem that costs you the most and add modules as you see results.",
  },
  {
    num: '02',
    title: 'Designed for real hospital conditions',
    desc: 'Accreditation-ready compliance, resilience to unstable power and patchy networks, pricing that respects tight budgets. We built for your reality.',
  },
  {
    num: '03',
    title: 'No rip-and-replace',
    desc: 'Your existing HIS, EMR, and vendor hardware can stay. We integrate with what you already have rather than replacing it.',
  },
  {
    num: '04',
    title: 'A team you can actually call',
    desc: 'Dedicated customer success, on-site support, and direct access to the engineers who built your system — not a generic helpdesk.',
  },
]

export default function Home() {
  return (
    <main>
      {/* ── HERO ───────────────────────────────────── */}
      <section style={{
        position: 'relative',
        padding: '80px 0 72px',
        overflow: 'hidden',
        background: 'linear-gradient(160deg, var(--cream) 60%, #e1f2f1 100%)',
      }}>
        <div className="dot-bg" />

        {/* Soft blue glow top right */}
        <div style={{
          position:'absolute', top:-80, right:-100,
          width:500, height:500, borderRadius:'50%',
          background:'radial-gradient(circle, rgba(61,110,145,0.08) 0%, transparent 70%)',
          pointerEvents:'none',
        }} />

        <div className="container" style={{ position:'relative', zIndex:1 }}>
          <div style={{ display:'grid', gridTemplateColumns:'minmax(0,1.08fr) minmax(0,.92fr)', gap:46, alignItems:'center' }} className="hero-grid">
            <div>
              {/* Dev badge */}
              <div style={{
                display:'inline-flex', alignItems:'center', gap:8,
                padding:'6px 14px',
                background:'var(--sage)',
                borderRadius:100,
                fontSize:12, fontWeight:600,
                color:'var(--teal-dark)',
                marginBottom:28,
                border:'1px solid var(--border)',
              }} className="animate-fade-up">
                <span style={{ width:7, height:7, borderRadius:'50%', background:'#e0a020', display:'inline-block', animation:'pulse-soft 1.8s ease-in-out infinite' }} />
                AnantLink HospitalOS · Pilots open
              </div>

              <h1 className="animate-fade-up delay-1" style={{
                fontSize:'clamp(36px,4.4vw,58px)',
                fontWeight:400,
                letterSpacing:'-0.02em',
                lineHeight: 1.1,
                marginBottom:24,
                maxWidth:620,
                color:'var(--teal-dark)',
              }}>
                Your hospital is connected.<br/>But is everything <em style={{ color:'var(--highlight)', fontStyle:'italic' }}>working together?</em>
              </h1>

              <p className="animate-fade-up delay-2" style={{
                fontSize:18,
                color:'var(--text-secondary)',
                maxWidth:560,
                lineHeight:1.75,
                marginBottom:40,
              }}>
                Missed vitals. Lost equipment. Siloed systems. Across wards, ICUs, biomedical,
                facilities, and administration, critical signals
                still live on paper, in disconnected systems, or nowhere at all. AnantLink connects
                patients, devices, spaces, and teams across the entire hospital — so every
                department sees what matters and acts in time.
                <br /><br />
                <strong style={{ color:'var(--teal-dark)' }}>Vendor-neutral. Offline-first. Compliance-native.</strong>
              </p>

              <div className="animate-fade-up delay-3" style={{ display:'flex', gap:14, flexWrap:'wrap' }}>
                <Link to="/contact" className="btn btn-primary" style={{ fontSize:15 }}>
                  Book a Discovery Call
                </Link>
                <Link to="/solutions" className="btn btn-ghost" style={{ fontSize:15 }}>
                  Explore HospitalOS →
                </Link>
              </div>

            </div>

            <div className="home-connected-visual">
              <figure className="hero-ward-figure">
                <img src="/images/hero-connected-ward.webp" alt="Isometric hospital room showing a patient wearable and bedside monitor sending a signal through a wall gateway to a nurse holding a phone" />
                <svg className="hero-data-network" viewBox="0 0 1000 667" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M354 363 C432 333 497 290 644 245 C687 278 691 348 742 414" />
                  <circle className="hero-node" cx="644" cy="245" r="8" />
                  <circle className="hero-node" cx="742" cy="414" r="7" />
                  <circle className="hero-tablet-touch-ripple" cx="660" cy="283" r="24" />
                  <circle className="hero-tablet-touch-ring" cx="660" cy="283" r="17" />
                  <circle className="hero-tablet-touch-core" cx="660" cy="283" r="7" />
                </svg>
                <figcaption>Patient + monitor <i/> room gateway <i/> nurse alert <small>Illustrative connected-care workflow</small></figcaption>
              </figure>
              <div className="home-signal-strip" aria-label="Illustrative connected hospital data">
                <span><i className="signal-vitals"/>Vitals <b>SpO₂ 97%</b></span>
                <span><i className="signal-rtls"/>RTLS <b>Room 204</b></span>
                <span><i className="signal-alert"/>Fall alert <b>Ready</b></span>
                <small>Simulated workflow · sample data</small>
              </div>
            </div>
          </div>
        </div>

        <style>{`
          @keyframes pulse-soft { 0%,100%{opacity:1} 50%{opacity:0.4} }
          @media(max-width:1100px){ .hero-grid{grid-template-columns:1fr!important;gap:34px!important;} }
        `}</style>
      </section>

      {/* ── CARE IN CONTEXT ───────────────────────── */}
      {/* ── CONNECTED CARE WORKFLOW ────────────────── */}
      <EcosystemFlow />

      {/* ── SOLUTIONS GRID ─────────────────────────── */}
      <section className="section">
        <div className="container">
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', flexWrap:'wrap', gap:20, marginBottom:48 }}>
            <div>
              <div className="section-label">AnantLink HospitalOS</div>
              <h2 style={{ fontSize:'clamp(28px,3.8vw,46px)', maxWidth:640, fontWeight:400, lineHeight:1.2 }}>
                One operating layer.<br/>Every <em style={{ color:'var(--highlight)', fontStyle:'italic' }}>department.</em>
              </h2>
              <p className="hospitalos-intro">
                Monitors, nurse-call, HIS, BMS, CCTV, and tracking tags each run in their own silo.
                <strong> HospitalOS</strong> is the operating layer that brings them together — one
                infrastructure, one view, and coordinated action from the bedside to the boardroom.
              </p>
              <ul className="hospitalos-pillars" aria-label="HospitalOS pillars">
                <li>Clinical</li><li>Operations</li><li>Facilities</li><li>Patient Experience</li><li>Intelligence</li>
                <li className="is-foundation">on one Connected Infrastructure layer</li>
              </ul>
            </div>
            <Link to="/solutions" className="btn btn-outline">All HospitalOS modules</Link>
          </div>

          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(300px, 1fr))', gap:18 }}>
            {SOLUTIONS.map(sol => (
              <div key={sol.title} className="card" style={{ cursor:'default' }}>
                <div className="home-product-art-frame">
                  <img className="home-product-art" src={sol.art} alt={sol.artAlt} loading="lazy" />
                </div>
                <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:16, flexWrap:'wrap' }}>
                  <span className="home-module-icon"><sol.Icon size={20}/></span>
                  <span className="tag-sage">{sol.tag}</span>
                  <span style={{
                    marginLeft:'auto', fontSize:10, fontWeight:700,
                    letterSpacing:'0.06em', textTransform:'uppercase',
                    color: STATUS_COLOR[sol.status] || 'var(--text-muted)',
                  }}>{sol.status}</span>
                </div>
                <h3 style={{ fontFamily:'var(--font-head)', fontSize:20, fontWeight:400, marginBottom:10 }}>{sol.title}</h3>
                <p style={{ color:'var(--text-secondary)', fontSize:14, lineHeight:1.75 }}>{sol.desc}</p>
                {sol.title === 'SafeWard' && <Link to="/safeward" className="home-safeward-link">Explore SafeWard <span aria-hidden="true">→</span></Link>}
              </div>
            ))}
          </div>
          <p className="home-footnote">Product imagery is illustrative. Module status reflects our current roadmap.</p>
        </div>
      </section>

      {/* ── CAPABILITIES ───────────────────────────── */}
      <section className="section capabilities-section">
        <div className="container">
          <div className="capabilities-head">
            <div>
              <div className="section-label">Capabilities</div>
              <h2>What we deliver with <em>HospitalOS.</em></h2>
            </div>
            <p>Beyond the modules, we design, integrate, and support the full HospitalOS stack — from the device on the patient to the alert on the nurse’s phone.</p>
          </div>
          <div className="capabilities-grid">
            {CAPABILITIES.map(({ Icon, title, desc }) => (
              <div key={title} className="capability-item">
                <span className="capability-icon"><Icon size={20}/></span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY ────────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:72, alignItems:'center' }} className="why-grid">
            <div>
              <div className="section-label">Why AnantLink</div>
              <h2 style={{ fontSize:'clamp(26px,3.5vw,44px)', fontWeight:400, lineHeight:1.2, marginBottom:20 }}>
                Built around how<br/>
                hospitals <em style={{ color:'var(--accent)', fontStyle:'italic' }}>actually</em> operate.
              </h2>
              <p style={{ color:'var(--text-secondary)', lineHeight:1.8, fontSize:16, marginBottom:36 }}>
                Most healthcare IoT is designed far from the wards it ends up in.
                We build alongside clinicians, inside working hospitals, around real
                workflows. That changes what gets built and how it gets supported.
              </p>
              <Link to="/about" className="btn btn-outline">Our story →</Link>
            </div>

            <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
              {WHY.map(w => (
                <WhyItem key={w.num} {...w} />
              ))}
            </div>
          </div>
        </div>
        <style>{`@media(max-width:768px){.why-grid{grid-template-columns:1fr!important;}}`}</style>
      </section>

      {/* ── EARLY STAGE SECTION ────────────────────── */}
      <section style={{
        background:'var(--teal-dark)',
        padding:'80px 0',
        position:'relative', overflow:'hidden',
      }}>
        <div style={{
          position:'absolute', top:-60, right:-60,
          width:400, height:400, borderRadius:'50%',
          background:'radial-gradient(circle, rgba(198,221,219,0.08) 0%, transparent 70%)',
          pointerEvents:'none',
        }} />
        <div className="container" style={{ position:'relative', zIndex:1 }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:64, alignItems:'center' }} className="cta-grid">
            <div>
              <div style={{
                display:'inline-flex', alignItems:'center', gap:7,
                padding:'5px 13px',
                background:'rgba(198,221,219,0.15)',
                borderRadius:100, fontSize:11, fontWeight:600,
                color:'#c6dddb', letterSpacing:'0.1em',
                textTransform:'uppercase', marginBottom:20,
              }}>
                <span style={{ width:6, height:6, borderRadius:'50%', background:'#78acbe', display:'inline-block' }} />
                Pilot Programme Open
              </div>
              <h2 style={{ fontFamily:'var(--font-head)', fontSize:'clamp(26px,3.5vw,44px)', color:'#edf7f7', fontWeight:400, marginBottom:16, lineHeight:1.2 }}>
                Shape connected care<br/>with us.
              </h2>
              <p style={{ color:'#9fc0c5', fontSize:16, lineHeight:1.75, maxWidth:420 }}>
                If you run a hospital or clinic and want to be involved early — as a pilot site, 
                advisor, or integration partner — we'd genuinely love to talk.
              </p>
            </div>
            <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
              {[
                { icon:'🏥', t:'Hospital pilot sites', d:'Get early access and help shape what we build.' },
                { icon:'🤝', t:'Technology partners', d:'HIS vendors, hardware makers, system integrators.' },
                { icon:'💡', t:'Clinical advisors', d:'Clinicians who want to design better workflows.' },
                { icon:'📈', t:'Investors', d:'Pre-seed conversations open — pitch deck available on request.' },
              ].map(item => (
                <div key={item.t} style={{
                  display:'flex', gap:16, padding:'18px 20px',
                  background:'rgba(198,221,219,0.08)',
                  border:'1px solid rgba(198,221,219,0.15)',
                  borderRadius:10,
                }}>
                  <span style={{ fontSize:20 }}>{item.icon}</span>
                  <div>
                    <div style={{ color:'#c6dddb', fontWeight:600, fontSize:14, marginBottom:3 }}>{item.t}</div>
                    <div style={{ color:'#9fc0c5', fontSize:13 }}>{item.d}</div>
                  </div>
                </div>
              ))}
              <Link to="/contact" className="btn btn-signal" style={{ marginTop:6, justifyContent:'center', fontSize:15 }}>
                Get in Touch →
              </Link>
            </div>
          </div>
        </div>
        <style>{`@media(max-width:768px){.cta-grid{grid-template-columns:1fr!important;}}`}</style>
      </section>
    </main>
  )
}

function WhyItem({ num, title, desc }) {
  return (
    <div style={{
      display:'flex', gap:18, padding:'18px 22px',
      background:'var(--bg-card)',
      border:'1px solid var(--border-soft)',
      borderRadius:10, transition:'all 0.22s ease',
      boxShadow:'var(--shadow-sm)',
    }}
    onMouseEnter={e=>{e.currentTarget.style.borderColor='var(--sage-mid)';e.currentTarget.style.boxShadow='var(--shadow-card)'}}
    onMouseLeave={e=>{e.currentTarget.style.borderColor='var(--border-soft)';e.currentTarget.style.boxShadow='var(--shadow-sm)'}}
    >
      <div style={{ fontFamily:'var(--font-body)', fontWeight:700, fontSize:11, color:'var(--accent)', opacity:0.7, flex:'none', paddingTop:3, letterSpacing:'0.06em' }}>{num}</div>
      <div>
        <h4 style={{ fontFamily:'var(--font-body)', fontSize:15, fontWeight:600, marginBottom:5, color:'var(--text-primary)' }}>{title}</h4>
        <p style={{ color:'var(--text-secondary)', fontSize:13, lineHeight:1.65 }}>{desc}</p>
      </div>
    </div>
  )
}
