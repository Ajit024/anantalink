/*
  Line-art "engineering drawing" figures — navy ink on grid paper,
  mono annotations, a little motion where signals travel.
  Original artwork drawn in code (no stock or generated imagery).
*/

const INK = '#1D3557'
const SIGNAL = '#E63946'
const CYAN = '#457B9D'

function Box({ x, y, w, h, label, sub, fill = '#fff', color = INK, bold }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="6" fill={fill} stroke={INK} strokeWidth="1.4" />
      <text x={x + 12} y={y + (sub ? h / 2 - 3 : h / 2 + 4)} className={`bp-t ${bold ? 'bp-b' : ''}`} fill={color}>{label}</text>
      {sub && <text x={x + 12} y={y + h / 2 + 13} className="bp-s" fill={color === '#fff' ? '#A8DADC' : '#5a7d8f'}>{sub}</text>}
    </g>
  )
}

/* FIG. 01 — how a signal moves: device → on-site gateway → HospitalOS → people & systems */
export function ArchitectureFig({ className = '' }) {
  const devices = ['Vitals patch', 'RTLS tag', 'Room sensor', 'Bedside monitor']
  const outs = [['Nurse phone', 'alert + ack'], ['Ward dashboard', 'live status'], ['HIS / EMR', 'HL7 · FHIR']]
  return (
    <figure className={`bp-fig ${className}`}>
      <svg viewBox="0 0 680 360" role="img" aria-label="Diagram: bedside devices connect over BLE to an on-site edge gateway, then to HospitalOS, which routes alerts to nurse phones, the ward dashboard and the hospital information system.">
        <text x="20" y="26" className="bp-cap">FIG. 01 · SIGNAL PATH</text>
        <text x="20" y="64" className="bp-col">BEDSIDE</text>
        <text x="214" y="64" className="bp-col">ON SITE</text>
        <text x="370" y="64" className="bp-col">PLATFORM</text>
        <text x="520" y="64" className="bp-col">PEOPLE &amp; SYSTEMS</text>

        {devices.map((d, i) => <Box key={d} x={20} y={80 + i * 64} w={150} h={44} label={d} />)}
        <Box x={214} y={150} w={120} h={74} label="Edge gateway" sub="works offline" />
        <g className="bp-ant"><line x1="274" y1="150" x2="274" y2="128" stroke={INK} strokeWidth="1.4" /><circle cx="274" cy="124" r="4" fill="none" stroke={INK} strokeWidth="1.4" /></g>
        <Box x={370} y={140} w={120} h={94} label="HospitalOS" sub="rules · routing" fill={INK} color="#fff" bold />
        {outs.map(([o, s], i) => <Box key={o} x={520} y={92 + i * 76} w={140} h={50} label={o} sub={s} />)}

        {/* wires */}
        {devices.map((_, i) => {
          const d = `M170 ${102 + i * 64} C 194 ${102 + i * 64}, 194 187, 214 187`
          return <g key={i}><path d={d} className="bp-wire" /><circle r="3.4" fill={CYAN}><animateMotion dur="2.4s" begin={`${i * 0.45}s`} repeatCount="indefinite" path={d} /></circle></g>
        })}
        <path d="M334 187 H370" className="bp-wire" />
        <circle r="3.4" fill={CYAN}><animateMotion dur="1.2s" repeatCount="indefinite" path="M334 187 H370" /></circle>
        {outs.map((_, i) => {
          const d = `M490 187 C 505 187, 505 ${117 + i * 76}, 520 ${117 + i * 76}`
          return <g key={i}><path d={d} className="bp-wire" /><circle r="3.4" fill={SIGNAL}><animateMotion dur="2s" begin={`${0.6 + i * 0.5}s`} repeatCount="indefinite" path={d} /></circle></g>
        })}

        <text x="176" y="342" className="bp-note">BLE 5 · MQTT</text>
        <text x="338" y="176" className="bp-note">LAN</text>
        <text x="20" y="342" className="bp-note">— data in</text>
        <circle cx="24" cy="326" r="3.4" fill={CYAN} /><text x="32" y="330" className="bp-note">reading</text>
        <circle cx="96" cy="326" r="3.4" fill={SIGNAL} /><text x="104" y="330" className="bp-note">alert</text>
      </svg>
    </figure>
  )
}

/* FIG. 02 — a ward on a normal shift: tags move, one bed escalates, the nurse station hears it */
export function WardPlanFig({ className = '' }) {
  const top = [1, 2, 3, 4], bottom = [5, 6, 7]
  return (
    <figure className={`bp-fig ${className}`}>
      <svg viewBox="0 0 640 380" role="img" aria-label="Floor plan of a ward: seven bed rooms along a corridor, two gateways, a nurse station, a moving staff tag, and bed 6 raising an SpO2 alert that reaches the nurse station.">
        <text x="20" y="26" className="bp-cap">FIG. 02 · WARD 3B, DAY SHIFT</text>
        {/* outer wall */}
        <rect x="20" y="44" width="600" height="316" rx="4" fill="none" stroke={INK} strokeWidth="2" />
        {/* rooms */}
        {top.map((n, i) => <g key={n}><rect x={20 + i * 150} y="44" width="150" height="120" className="bp-room" /><text x={32 + i * 150} y="66" className="bp-t">Bed {n}</text><rect x={60 + i * 150} y="92" width="70" height="40" rx="5" className="bp-bed" /></g>)}
        {bottom.map((n, i) => <g key={n} className={n === 6 ? 'bp-alert-room' : ''}><rect x={20 + i * 150} y="240" width="150" height="120" className="bp-room" /><text x={32 + i * 150} y="262" className="bp-t">Bed {n}</text><rect x={60 + i * 150} y="288" width="70" height="40" rx="5" className="bp-bed" /></g>)}
        {/* nurse station */}
        <rect x="470" y="240" width="150" height="120" className="bp-room bp-station" />
        <text x="482" y="262" className="bp-t bp-b">Nurse station</text>
        <rect x="482" y="290" width="126" height="34" rx="5" fill="#fff" stroke={INK} strokeWidth="1.4" />
        <text x="492" y="311" className="bp-s bp-station-text">Bed 6 · SpO₂ 89%</text>
        {/* door gaps */}
        {[0, 1, 2, 3].map(i => <line key={'dt' + i} x1={80 + i * 150} y1="164" x2={110 + i * 150} y2="164" stroke="#F1FAEE" strokeWidth="4" />)}
        {[0, 1, 2, 3].map(i => <line key={'db' + i} x1={80 + i * 150} y1="240" x2={110 + i * 150} y2="240" stroke="#F1FAEE" strokeWidth="4" />)}
        {/* corridor label + gateways */}
        <text x="230" y="207" className="bp-note">CORRIDOR</text>
        {[150, 450].map((x, i) => <g key={x}><rect x={x - 7} y="195" width="14" height="14" transform={`rotate(45 ${x} 202)`} fill="#fff" stroke={CYAN} strokeWidth="1.6" /><circle cx={x} cy="202" r="18" className="bp-gw-ring" style={{ animationDelay: `${i * 0.8}s` }} /><text x={x + 14} y="226" className="bp-note">GW-0{i + 1}</text></g>)}
        {/* alert path bed 6 -> station */}
        <path d="M245 300 C 300 214, 420 214, 482 300" className="bp-alert-path" />
        <circle r="4" fill={SIGNAL}><animateMotion dur="2.6s" repeatCount="indefinite" path="M245 300 C 300 214, 420 214, 482 300" /></circle>
        {/* moving staff tag in corridor */}
        <g><circle r="6" fill={CYAN} /><text x="10" y="-8" className="bp-note">RN · tag</text><animateMotion dur="9s" repeatCount="indefinite" path="M60 202 H 400 H 60" /></g>
        {/* drifting asset tag in bed 2 */}
        <g><rect x="-5" y="-5" width="10" height="10" rx="2" fill="#fff" stroke={INK} strokeWidth="1.4" /><animateMotion dur="6s" repeatCount="indefinite" path="M190 110 L 250 130 L 210 150 Z" /></g>
        <text x="182" y="156" className="bp-note">pump #14</text>
      </svg>
    </figure>
  )
}
