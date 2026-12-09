export default function IsometricHospital() {
  return (
    <div className="iso-hospital" role="img" aria-label="Isometric illustration of a connected hospital ward: a patient and bedside monitor send a signal through a local gateway to a nurse">
      <div className="iso-scene-label"><i /> HOSPITAL FLOOR · CONNECTED CARE</div>
      <svg className="iso-hospital-svg" viewBox="0 0 780 500" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="iso-floor" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f7fcfb"/><stop offset="1" stopColor="#e4f2f1"/></linearGradient>
          <linearGradient id="iso-wall" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#ffffff"/><stop offset="1" stopColor="#e6f2f1"/></linearGradient>
          <filter id="iso-shadow" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="10" stdDeviation="9" floodColor="#15263f" floodOpacity=".13"/></filter>
        </defs>
        {/* Raised floor slab */}
        <path d="M390 86 726 250 390 418 54 250Z" fill="#b4d5d5" transform="translate(0 17)" />
        <path d="M54 250 390 418V432L54 264Z" fill="#a0c3c8" />
        <path d="M390 418 726 250V264L390 432Z" fill="#8eb0b9" />
        <path d="M390 86 726 250 390 418 54 250Z" fill="url(#iso-floor)" stroke="#95b9c0" strokeWidth="2" />
        {/* Floor divisions */}
        <path d="m222 166 336 164M558 166 222 334M138 292l252-126 252 126M306 376l252-126" fill="none" stroke="#d2e7e6" strokeWidth="2" />
        {/* Low room dividers */}
        <path d="m113 235 124-62v-92L113 143Z" fill="#d5eae8" stroke="#9fc2c7" strokeWidth="2" />
        <path d="m237 173 111 55v-91l-111-56Z" fill="url(#iso-wall)" stroke="#9fc2c7" strokeWidth="2" />
        <path d="m237 173 111 55 44-22-111-56Z" fill="#ffffff" stroke="#9fc2c7" strokeWidth="2" />
        <path d="m516 275 103-52v-99l-103 52Z" fill="#d5eae8" stroke="#9fc2c7" strokeWidth="2" />
        <path d="m619 223 60 29v-98l-60-30Z" fill="url(#iso-wall)" stroke="#9fc2c7" strokeWidth="2" />
        {/* Bed and patient */}
        <g filter="url(#iso-shadow)">
          <path d="m119 238 117-58 132 65-117 59Z" fill="#c2dfdc" stroke="#84a7b2" strokeWidth="2" />
          <path d="m119 238 132 66v11l-132-66Z" fill="#95b9c0" />
          <path d="m251 304 117-59v11l-117 59Z" fill="#84a6b1" />
          <path d="m144 234 92-46 97 48-92 46Z" fill="#ffffff" stroke="#c0dddb" strokeWidth="2" />
          <path d="m159 231 68-34 28 14-68 34Z" fill="#e5f1f1" />
          <ellipse cx="188" cy="220" rx="15" ry="11" fill="#e59293" transform="rotate(-25 188 220)" />
          <path d="M176 217c5-14 24-17 32-6l-18 9Z" fill="#3f586e" />
          <path d="m207 222 64 22 25-12-52-29c-14-8-27-1-37 19Z" fill="#eb9696" stroke="#e55961" strokeWidth="2" />
          <path d="m147 283 5 28m204-52 4 29" stroke="#7fa2af" strokeWidth="5" strokeLinecap="round" />
        </g>
        {/* Bedside monitor */}
        <g filter="url(#iso-shadow)">
          <path d="m289 135 52-26 61 30-52 26Z" fill="#527389" />
          <path d="m289 135 61 30v69l-61-30Z" fill="#2e4865" />
          <path d="m350 165 52-26v69l-52 26Z" fill="#203553" />
          <path d="m299 139 41-20 48 24-41 20Z" fill="#eef7f7" />
          <path d="m307 140 31-15 40 20-31 15Z" fill="#e2f3f2" />
          <path d="m309 142 8 0 6-8 8 18 8-12 5 4h13" fill="none" stroke="#386486" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="iso-ecg" />
          <circle cx="331" cy="177" r="3" fill="#6fa5ba" /><circle cx="344" cy="183" r="3" fill="#e2b55f" />
          <path d="m349 230 2 20m-13-23 2 20" stroke="#5e8397" strokeWidth="4" />
        </g>
        {/* Platform gateway cube */}
        <g filter="url(#iso-shadow)">
          <path d="m426 223 70-35 63 31-70 35Z" fill="#83b8c5" />
          <path d="m426 223 63 31v85l-63-32Z" fill="#407395" />
          <path d="m489 254 70-35v85l-70 35Z" fill="#2f5578" />
          <path d="m439 224 56-28 41 20-56 28Z" fill="#bde4e1" />
          <path d="m450 224 35-17 27 13-35 17Z" fill="#ecf7f6" />
          <path d="m460 224 15-8 19 10-15 8Z" fill="#5895b2" />
          <circle cx="473" cy="270" r="3" fill="#b8e2e0" className="iso-led" />
          <circle cx="486" cy="277" r="3" fill="#b8e2e0" className="iso-led delay" />
          <path d="m449 289 24 12m-24-3 24 12" stroke="#96c5cc" strokeWidth="3" strokeLinecap="round" />
        </g>
        {/* Nurse figure and mobile device */}
        <g filter="url(#iso-shadow)">
          <ellipse cx="616" cy="253" rx="18" ry="13" fill="#e59293" transform="rotate(-27 616 253)" />
          <path d="M601 248c3-14 24-20 34-8l-15 12Z" fill="#344b63" />
          <path d="m596 269 26-13 34 18-27 14Z" fill="#e1f0ef" stroke="#91b3bb" strokeWidth="2" />
          <path d="m603 272 18 28-14 38-21-10 10-32-16-13Z" fill="#e87074" stroke="#e2424e" strokeWidth="2" />
          <path d="m633 288 19 24-6 29-20-4 1-20-16-19Z" fill="#e3444f" stroke="#d32d3a" strokeWidth="2" />
          <path d="m628 271 24 11" stroke="#e59293" strokeWidth="8" strokeLinecap="round" />
          <path d="m650 277 14-7" stroke="#e59293" strokeWidth="7" strokeLinecap="round" />
          <path d="m651 266 19-10 13 7-19 10Z" fill="#1e3453" />
          <path d="m655 265 14-7 7 4-14 7Z" fill="#edf7f6" />
          <path d="m659 265 5-3 3 2-5 3Z" fill="#5290b0" />
        </g>
        {/* Signal route */}
        <path d="M366 194c33-12 44-3 64 24m126-4c23-8 43 5 76 34" fill="none" stroke="#437799" strokeWidth="3" strokeDasharray="6 8" strokeLinecap="round" className="iso-data-path" />
        <circle r="5" fill="#396688" className="iso-data-packet"><animateMotion dur="3.4s" repeatCount="indefinite" path="M366 194c33-12 44-3 64 24m126-4c23-8 43 5 76 34" /></circle>
        {/* Floating labels */}
        <g className="iso-label iso-device-label"><rect x="79" y="99" width="126" height="30" rx="7" fill="#ffffff" stroke="#d0e5e2"/><text x="94" y="118" fill="#45647c" fontSize="10" fontFamily="Arial" fontWeight="700">PATIENT ROOM</text></g>
        <g className="iso-label iso-gateway-label"><rect x="423" y="333" width="154" height="32" rx="7" fill="#ffffff" stroke="#d0e5e2"/><text x="438" y="353" fill="#45647c" fontSize="10" fontFamily="Arial" fontWeight="700">LOCAL EDGE GATEWAY</text></g>
        <g className="iso-alert-label"><rect x="625" y="172" width="126" height="42" rx="8" fill="#ffffff" stroke="#bae2e0"/><circle cx="640" cy="188" r="4" fill="#d3a34b"/><text x="650" y="191" fill="#465e71" fontSize="9" fontFamily="Arial" fontWeight="700">ALERT FOR REVIEW</text><text x="639" y="204" fill="#7996a2" fontSize="8" fontFamily="Arial">Care team notified</text></g>
      </svg>
      <div className="iso-scene-caption"><span>01</span> patient + device <i/><span>02</span> edge platform <i/><span>03</span> care team</div>
    </div>
  )
}
