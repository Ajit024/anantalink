import { BellRing, MapPin, Network, Smartphone, Thermometer } from 'lucide-react'

/* Small looping illustrations for the module tiles — drawn in code, not images */
export default function Vignette({ kind }) {
  if (kind === 'wave') return (
    <div className="vg vg-wave">
      <div className="vg-wave-readouts"><span><b>98</b>SpO₂</span><span><b>72</b>bpm</span><span><b>16</b>RR</span></div>
      <svg viewBox="0 0 240 60" preserveAspectRatio="none">
        <g className="vg-wave-track">
          {[0, 240].map(x => (
            <path key={x} transform={`translate(${x} 0)`} d="M0 34 H30 L36 30 L42 34 H62 L68 8 L74 52 L80 34 H104 L112 26 L120 34 H150 L156 30 L162 34 H182 L188 8 L194 52 L200 34 H224 L232 26 L240 34" />
          ))}
        </g>
      </svg>
    </div>
  )
  if (kind === 'ews') return (
    <div className="vg vg-ews">
      <div className="vg-ews-row"><span>Bed 7</span><i /><i /><i /><i /><b className="vg-ews-score">EWS 5</b></div>
      <div className="vg-ews-row is-ok"><span>Bed 8</span><i /><i /><i /><i /><b>EWS 1</b></div>
      <div className="vg-ews-alert">Escalated to doctor on call · 2 min</div>
    </div>
  )
  if (kind === 'bars') return (
    <div className="vg vg-bars">
      {[42, 68, 55, 80, 62, 90, 74].map((h, i) => <i key={i} style={{ '--h': `${h}%`, '--i': i }} />)}
      <span className="vg-bars-kpi"><b>3</b> active alerts</span>
    </div>
  )
  if (kind === 'pin') return (
    <div className="vg vg-pin">
      {['3A', '3B', '3C', '2A', '2B', '2C'].map(r => <span key={r} className={r === '2B' ? 'is-hit' : ''}>{r}</span>)}
      <i className="vg-pin-drop"><MapPin size={22} /></i>
      <small className="vg-pin-label">Infusion pump #14 · 2B</small>
    </div>
  )
  if (kind === 'kiosk') return (
    <div className="vg vg-kiosk">
      <div className="vg-kiosk-screen"><small>Now serving</small><b className="vg-kiosk-num"><span>A-041</span><span>A-042</span></b><small>Counter 3</small></div>
      <div className="vg-kiosk-queue"><i /><i /><i /><i /></div>
    </div>
  )
  if (kind === 'temp') return (
    <div className="vg vg-temp">
      <div className="vg-temp-gauge"><Thermometer size={20} /><b>22.4°C</b><small>Room 204 · Ward 2</small></div>
      <div className="vg-temp-band"><i /><span>Set range 21–24°C</span></div>
    </div>
  )
  if (kind === 'route') return (
    <div className="vg vg-route">
      <span className="vg-route-from"><BellRing size={16} /> Room 204 call</span>
      <svg viewBox="0 0 200 40" aria-hidden="true"><path d="M10 20 C 60 0, 140 40, 190 20" /></svg>
      <span className="vg-route-to"><Smartphone size={16} /> Assigned nurse</span>
    </div>
  )
  if (kind === 'floor') return (
    <div className="vg vg-floor">
      {Array.from({ length: 8 }, (_, i) => <span key={i} className={i === 5 ? 'is-busy' : ''} />)}
      <i className="vg-floor-dot a" /><i className="vg-floor-dot b" /><i className="vg-floor-dot c" />
    </div>
  )
  return (
    <div className="vg vg-rings">
      <i /><i /><i />
      <span className="vg-rings-tag"><Network size={18} /></span>
    </div>
  )
}
