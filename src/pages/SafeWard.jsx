import { Link } from 'react-router'
import { ArrowRight, Check } from 'lucide-react'

const CAPABILITIES = [
  { title: 'Digital observations', copy: 'Record and review vital-sign observations in a consistent ward workflow.' },
  { title: 'Early Warning Scores', copy: 'Calculate scores using the observation protocol approved by the hospital.' },
  { title: 'Observation reminders', copy: 'Make checks due or overdue visible to the nursing team.' },
  { title: 'Clinical escalation', copy: 'Route attention to the responsible clinician and keep the handoff visible.' },
  { title: 'Ward dashboard', copy: 'See patient status, pending observations, and escalation activity together.' },
]

const PILOT = [
  { week: 'Weeks 1–2', title: 'Map & baseline', copy: 'Work with nursing and clinical leads to map the ward workflow and record baseline measures.' },
  { week: 'Weeks 3–4', title: 'Configure & prepare', copy: 'Set up the approved observation protocol, roles, reminders, and escalation paths; train the ward team.' },
  { week: 'Weeks 5–10', title: 'Run the ward pilot', copy: 'Use SafeWard in one ward with regular check-ins and support for the clinical team.' },
  { week: 'Weeks 11–12', title: 'Review & decide', copy: 'Review the results with hospital leads and decide whether expansion is appropriate.' },
]

export default function SafeWard() {
  return (
    <main className="hp">
      <section className="hp-hero" style={{ '--hp-blur': 'url(/images/photos/bp-check-blur.webp)' }}>
        <div className="hp-hero-copy">
          <p className="hp-kicker">SafeWard by AnantLink · In development</p>
          <h1>Safer Wards.<br/><em>Smarter Care.</em><br/>Timely Action.</h1>
          <p className="hp-lede">Move ward observations from paper into a clear digital workflow. Help teams see what is due, understand early warning scores, and escalate concerns in time.</p>
          <div className="hp-ctas"><Link to="/contact" className="btn btn-primary btn-lg">Register your interest <ArrowRight size={17}/></Link><a className="hp-link" href="#pilot">See the planned pilot</a></div>
          <p className="hp-note">SafeWard is in development and no pilot is open yet. Designed to support clinical teams. Observation protocols and escalation rules are set with the hospital.</p>
        </div>
        <div className="hp-hero-visual">
          <img className="hp-photo hp-photo-center" src="/images/photos/bp-check.webp" width="1600" height="1184" fetchpriority="high"
            alt="A nurse checks an elderly man’s blood pressure as he sits on a ward bed" />
        </div>
      </section>

      <section className="section">
        <div className="container hp-gaps-grid">
          <div className="hp-gaps-photo">
            <img className="hp-photo" src="/images/photos/nurse-notes.webp" width="1600" height="1216" loading="lazy"
              alt="A nurse writes on a clipboard beside a ward bed" />
          </div>
          <div>
            <h2>From observation to the right next step.</h2>
            <p className="hp-lede hp-after-h2">SafeWard helps make routine observations and clinical handoffs easier to see and measure.</p>
            <dl className="hp-gaps hp-gaps-wide">
              {CAPABILITIES.map(c => <div key={c.title}><dt>{c.title}</dt><dd>{c.copy}</dd></div>)}
            </dl>
          </div>
        </div>
        <ol className="container hp-steps hp-steps-even" aria-label="SafeWard observation workflow">
          <li><h3>Observe</h3><p>Nurse records vital signs</p></li>
          <li><h3>Review</h3><p>Approved EWS protocol applied</p></li>
          <li><h3>Respond</h3><p>Reminder or escalation routed</p></li>
        </ol>
      </section>

      <section id="pilot" className="section hp-build">
        <div className="container">
          <p className="hp-kicker">Planned pilot · not open yet</p>
          <h2>Start focused. Measure together.</h2>
          <p className="hp-lede hp-after-h2">This is how we plan to run a first pilot in one ward, over 12 weeks, with nursing and clinical leads.</p>
          <ol className="hp-steps hp-steps-four">
            {PILOT.map(s => <li key={s.week}><span>{s.week}</span><h3>{s.title}</h3><p>{s.copy}</p></li>)}
          </ol>
          <p className="hp-measures"><b>Evaluate the pilot against:</b> <span><Check size={16}/> Observation completion</span> <span><Check size={16}/> Escalation timeliness</span> <span><Check size={16}/> Doctor response</span></p>
        </div>
      </section>

      <section className="section">
        <div className="container hp-head"><div><p className="hp-kicker">Part of AnantLink HospitalOS</p><h2>Useful without AI. Ready to connect.</h2></div><div><p>SafeWard’s core workflow is digital observations, the hospital-approved EWS, reminders, and escalation. Optional analytics can be added later when data quality, clinical governance, and the hospital’s needs support it. AI does not replace clinician review.</p><Link to="/solutions" className="hp-link">Explore the platform</Link></div></div>
      </section>

      <section className="safeward-bottom-cta"><div className="container"><span>In development</span><h2>Interested in SafeWard?</h2><p>Tell us how your ward records observations today. We will contact you when a pilot can open.</p><Link to="/contact" className="btn btn-primary">Register your interest →</Link></div></section>
    </main>
  )
}
