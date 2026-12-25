import { useEffect, useRef, useState } from 'react'
import { BedDouble, ClipboardList, HeartPulse, Pill, Thermometer, Wrench } from 'lucide-react'

/*
  Hero motion graphic: "Today" vs "With HospitalOS".
  Story: departments float apart with broken links -> they snap into orbit
  around the HospitalOS hub -> spokes draw in -> data flows -> live events cycle.
  Coordinates use a 108x100 viewBox; HTML nodes share the same space via %.
*/

const VB_W = 108
const HUB = { x: 54, y: 50 }

const NODES = [
  { id: 'ward',     label: 'Wards',      Icon: BedDouble,     x: 54,   y: 14, dx: -22, dy: 1,   r: -4 },
  { id: 'icu',      label: 'ICU',        Icon: HeartPulse,    x: 83.4, y: 32, dx: -3,  dy: -10, r: 5 },
  { id: 'biomed',   label: 'Biomed',     Icon: Wrench,        x: 83.4, y: 68, dx: 9,   dy: -6,  r: -6 },
  { id: 'facility', label: 'Facilities', Icon: Thermometer,   x: 54,   y: 86, dx: 13,  dy: 5,   r: 4 },
  { id: 'pharmacy', label: 'Pharmacy',   Icon: Pill,          x: 24.6, y: 68, dx: -12, dy: 12,  r: 6 },
  { id: 'admin',    label: 'Admin',      Icon: ClipboardList, x: 24.6, y: 32, dx: -4,  dy: 11,  r: -5 },
]
const byId = Object.fromEntries(NODES.map(n => [n.id, n]))
const scattered = n => ({ x: n.x + n.dx, y: n.y + n.dy })

// "Today": a few point-to-point links, most of them broken
const SILO_LINKS = [['ward', 'icu'], ['admin', 'pharmacy'], ['biomed', 'facility'], ['ward', 'admin']]

// Live events once connected — each lights up its department
const EVENTS = [
  { node: 'icu',      where: 'ICU · Bed 12',       what: 'SpO₂ 89% — ward nurse alerted',        time: '4s' },
  { node: 'biomed',   where: 'Biomed',             what: 'Pump fault reported by QR scan',        time: 'now' },
  { node: 'pharmacy', where: 'Pharmacy',           what: 'New prescription ready to dispense',    time: '12s' },
  { node: 'ward',     where: 'Ward 2',             what: 'Obs due for 3 patients — reminder sent', time: 'now' },
  { node: 'facility', where: 'Facilities',         what: 'OT humidity back in range',             time: '1m' },
  { node: 'admin',    where: 'Admin',              what: 'Bed occupancy 87% · 6 discharges today', time: 'live' },
]

const pct = (x, y) => ({ left: `${(x / VB_W) * 100}%`, top: `${y}%` })

export default function HospitalOSHub() {
  const [mode, setMode] = useState('today')
  const [eventIdx, setEventIdx] = useState(0)
  const touched = useRef(false)

  // Auto-play the story once; reduced-motion visitors land on the resolved state
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setMode('os'); return }
    const t = setTimeout(() => { if (!touched.current) setMode('os') }, 2600)
    return () => clearTimeout(t)
  }, [])

  // Cycle live events while connected (starts after the hub has assembled)
  useEffect(() => {
    if (mode !== 'os') return
    setEventIdx(0)
    const id = setInterval(() => setEventIdx(i => (i + 1) % EVENTS.length), 2800)
    return () => clearInterval(id)
  }, [mode])

  const choose = m => { touched.current = true; setMode(m) }
  const active = mode === 'os' ? EVENTS[eventIdx] : null

  return (
    <figure className={`os-hub is-${mode}`} aria-label="Animation: hospital departments working in silos, then connected through AnantLink HospitalOS">
      <div className="os-hub-toggle" role="group" aria-label="Compare">
        <button type="button" aria-pressed={mode === 'today'} onClick={() => choose('today')}>Today</button>
        <button type="button" aria-pressed={mode === 'os'} onClick={() => choose('os')}>With HospitalOS</button>
        <span className="os-hub-toggle-thumb" aria-hidden="true" />
      </div>

      <div className="os-hub-stage">
        <svg className="os-hub-svg" viewBox={`0 0 ${VB_W} 100`} aria-hidden="true">
          <defs>
            <radialGradient id="osGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#A8DADC" stopOpacity=".55" />
              <stop offset="100%" stopColor="#A8DADC" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle className="os-orbit" cx={HUB.x} cy={HUB.y} r="35" />
          <circle className="os-glow" cx={HUB.x} cy={HUB.y} r="30" fill="url(#osGlow)" />

          {/* silo links (today) */}
          <g className="os-silo-links">
            {SILO_LINKS.map(([a, b], i) => {
              const p = scattered(byId[a]), q = scattered(byId[b])
              const mx = (p.x + q.x) / 2, my = (p.y + q.y) / 2
              return (
                <g key={i}>
                  <line x1={p.x} y1={p.y} x2={q.x} y2={q.y} />
                  {i !== 0 && <text x={mx} y={my + 1.2} textAnchor="middle">×</text>}
                </g>
              )
            })}
          </g>

          {/* spokes (connected) */}
          <g className="os-spokes">
            {NODES.map((n, i) => (
              <path key={n.id} d={`M${HUB.x} ${HUB.y} L${n.x} ${n.y}`} pathLength="1"
                className={active?.node === n.id ? 'is-active' : ''}
                style={{ '--i': i }} />
            ))}
          </g>

          {/* data packets: in from devices, out to teams */}
          {mode === 'os' && (
            <g className="os-packets">
              {NODES.map((n, i) => (
                <circle key={n.id} r=".95" className={i % 2 ? 'out' : 'in'}>
                  <animateMotion dur={`${2.2 + (i % 3) * 0.35}s`} begin={`${1.2 + i * 0.3}s`} repeatCount="indefinite"
                    path={i % 2 ? `M${HUB.x} ${HUB.y} L${n.x} ${n.y}` : `M${n.x} ${n.y} L${HUB.x} ${HUB.y}`}
                    keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines=".4 0 .2 1" />
                </circle>
              ))}
            </g>
          )}
        </svg>

        {/* hub */}
        <div className="os-hub-core" style={pct(HUB.x, HUB.y)}>
          <span className="os-hub-ring" aria-hidden="true" />
          <span className="os-hub-q" aria-hidden="true">?</span>
          <span className="os-hub-name"><small>AnantLink</small>HospitalOS</span>
        </div>

        {/* departments */}
        {NODES.map((n, i) => (
          <div key={n.id}
            className={`os-node ${active?.node === n.id ? 'is-active' : ''}`}
            style={{ ...pct(n.x, n.y), '--dx': n.dx, '--dy': n.dy, '--r': `${n.r}deg`, '--i': i }}>
            <span className="os-node-icon"><n.Icon size={15} strokeWidth={2.2} /></span>
            <span className="os-node-label">{n.label}</span>
            <span className="os-node-flag" aria-hidden="true">!</span>
          </div>
        ))}
      </div>

      <figcaption className="os-hub-feed" aria-live="polite">
        {mode === 'today' ? (
          <span className="os-feed-today"><b>6 departments.</b> 6 systems. No shared picture.</span>
        ) : (
          <span key={eventIdx} className="os-feed-event">
            <i aria-hidden="true" />
            <b>{active.where}</b>
            <span>{active.what}</span>
            <small>{active.time}</small>
          </span>
        )}
      </figcaption>
    </figure>
  )
}
