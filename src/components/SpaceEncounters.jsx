export const ENCOUNTERS = [
  { id: 'spiral-galaxy', tag: 'PASSING SPIRAL GALAXY' },
  { id: 'alien-ufo', tag: 'ALIEN CRAFT DETECTED NEARBY' },
  { id: 'asteroid-belt', tag: 'NAVIGATING ASTEROID FIELD' },
  { id: 'comet-shower', tag: 'CROSSING COMET STREAM' },
  { id: 'binary-pulsar', tag: 'ORBITING BINARY STAR SYSTEM' },
];

export default function SpaceEncounter({ type, accent = '#5eead4' }) {
  if (type === 'spiral-galaxy') {
    return (
      <div className="tm-enc tm-enc-galaxy" aria-hidden="true">
        <svg viewBox="0 0 520 300" fill="none" className="tm-enc-svg">
          <defs>
            <radialGradient id="sgCore" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="22%" stopColor="#fde68a" stopOpacity="0.72" />
              <stop offset="52%" stopColor="#a78bfa" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#312e81" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="sgOuter" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={accent} stopOpacity="0.28" />
              <stop offset="60%" stopColor="#6366f1" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
            </radialGradient>
          </defs>
          <g transform="rotate(-18 260 150)">
            <ellipse cx="260" cy="150" rx="240" ry="86" fill="url(#sgOuter)" />
            <ellipse cx="260" cy="150" rx="140" ry="52" fill="url(#sgCore)" />
            {/* Swirling luminous spiral arms */}
            <path
              d="M260 150 C300 110, 380 105, 442 138 C462 150, 448 168, 412 174"
              stroke="#e0e7ff"
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0.46"
            />
            <path
              d="M260 150 C220 190, 140 195, 78 162 C58 150, 72 132, 108 126"
              stroke="#fde68a"
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0.46"
            />
            <path
              d="M260 150 C295 178, 355 186, 404 166"
              stroke={accent}
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.52"
            />
            <path
              d="M260 150 C225 122, 165 114, 116 134"
              stroke="#c4b5fd"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.52"
            />
            <circle cx="260" cy="150" r="14" fill="#ffffff" />
            {/* Sparkling star clusters */}
            <circle cx="170" cy="134" r="2.2" fill="#ffffff" />
            <circle cx="348" cy="164" r="2.4" fill="#fef3c7" />
            <circle cx="390" cy="132" r="1.8" fill={accent} />
            <circle cx="122" cy="166" r="2" fill="#e0e7ff" />
            <circle cx="212" cy="182" r="1.6" fill="#ffffff" />
            <circle cx="308" cy="116" r="1.8" fill="#ffffff" />
          </g>
        </svg>
      </div>
    );
  }

  if (type === 'alien-ufo') {
    return (
      <div className="tm-enc tm-enc-ufo" aria-hidden="true">
        <svg viewBox="0 0 360 240" fill="none" className="tm-enc-svg">
          <defs>
            <linearGradient id="ufoBeam" x1="180" y1="98" x2="180" y2="236" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4ade80" stopOpacity="0.46" />
              <stop offset="65%" stopColor="#22d3ee" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="ufoHull" x1="60" y1="74" x2="300" y2="108" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="48%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>
            <radialGradient id="ufoDome" cx="42%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#d1fae5" />
              <stop offset="45%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#0e7490" />
            </radialGradient>
          </defs>
          {/* Tractor beam cone */}
          <path d="M142 102 L68 236 L292 236 L218 102 Z" fill="url(#ufoBeam)" />
          {/* Saucer underside ring */}
          <ellipse cx="180" cy="98" rx="92" ry="18" fill="#0f172a" stroke="#4ade80" strokeWidth="1.2" opacity="0.92" />
          {/* Glass cockpit dome */}
          <path d="M126 84 C128 40, 232 40, 234 84 Z" fill="url(#ufoDome)" opacity="0.92" />
          <path d="M146 58 C160 48, 178 48, 190 54" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.65" />
          {/* Main metallic saucer disc */}
          <ellipse cx="180" cy="86" rx="134" ry="26" fill="url(#ufoHull)" stroke="#94a3b8" strokeWidth="1.2" />
          {/* Glowing rim lights */}
          <circle cx="88" cy="88" r="5" fill="#4ade80" className="ufo-blink-a" />
          <circle cx="132" cy="98" r="5.5" fill="#22d3ee" className="ufo-blink-b" />
          <circle cx="180" cy="102" r="6" fill="#fef08a" className="ufo-blink-a" />
          <circle cx="228" cy="98" r="5.5" fill="#22d3ee" className="ufo-blink-b" />
          <circle cx="272" cy="88" r="5" fill="#4ade80" className="ufo-blink-a" />
          {/* Subtle glowing underside core */}
          <ellipse cx="180" cy="105" rx="34" ry="7" fill="#4ade80" opacity="0.65" />
        </svg>
      </div>
    );
  }

  if (type === 'asteroid-belt') {
    return (
      <div className="tm-enc tm-enc-asteroids" aria-hidden="true">
        <svg viewBox="0 0 600 260" fill="none" className="tm-enc-svg">
          <g className="ast-drift-a">
            <polygon points="88,80 128,58 158,86 146,128 102,136 74,108" fill="#475569" stroke="#94a3b8" strokeWidth="1.2" />
            <polygon points="102,86 128,72 138,98 112,110" fill="#334155" />
          </g>
          <g className="ast-drift-b">
            <polygon points="274,142 308,128 334,152 322,188 286,192 262,168" fill="#52525b" stroke="#a1a1aa" strokeWidth="1.1" />
            <circle cx="298" cy="162" r="7" fill="#3f3f46" />
          </g>
          <g className="ast-drift-a">
            <polygon points="442,58 492,38 534,68 518,120 462,130 426,94" fill="#3f3f46" stroke="#cbd5e1" strokeWidth="1.3" />
            <circle cx="476" cy="76" r="10" fill="#27272a" />
            <circle cx="504" cy="96" r="6" fill="#27272a" />
          </g>
          <polygon points="204,48 222,42 232,58 214,68 198,58" fill="#64748b" opacity="0.7" />
          <polygon points="392,196 414,186 426,204 408,218 386,208" fill="#64748b" opacity="0.78" />
        </svg>
      </div>
    );
  }

  if (type === 'comet-shower') {
    return (
      <div className="tm-enc tm-enc-comets" aria-hidden="true">
        <svg viewBox="0 0 620 260" fill="none" className="tm-enc-svg">
          <defs>
            <linearGradient id="ctTail1" x1="120" y1="68" x2="540" y2="206" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="28%" stopColor="#7dd3fc" stopOpacity="0.65" />
              <stop offset="100%" stopColor={accent} stopOpacity="0" />
            </linearGradient>
            <linearGradient id="ctTail2" x1="220" y1="122" x2="590" y2="238" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.92" />
              <stop offset="32%" stopColor="#fb923c" stopOpacity="0.52" />
              <stop offset="100%" stopColor="#fb923c" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M120 68 L540 206 L520 218 L112 78 Z" fill="url(#ctTail1)" />
          <circle cx="118" cy="72" r="14" fill="#e0f2fe" />
          <circle cx="118" cy="72" r="7" fill="#ffffff" />

          <path d="M220 122 L590 238 L576 248 L212 132 Z" fill="url(#ctTail2)" />
          <circle cx="218" cy="126" r="10" fill="#fde68a" />
          <circle cx="218" cy="126" r="5" fill="#ffffff" />
        </svg>
      </div>
    );
  }

  // binary-pulsar
  return (
    <div className="tm-enc tm-enc-binary" aria-hidden="true">
      <svg viewBox="0 0 420 240" fill="none" className="tm-enc-svg">
        <defs>
          <radialGradient id="bsA" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="28%" stopColor="#7dd3fc" stopOpacity="0.85" />
            <stop offset="68%" stopColor="#0284c7" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="bsB" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="28%" stopColor="#fde68a" stopOpacity="0.85" />
            <stop offset="68%" stopColor="#ea580c" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="210" cy="120" rx="158" ry="42" stroke={accent} strokeWidth="1.4" opacity="0.38" transform="rotate(-14 210 120)" />
        <circle cx="144" cy="136" r="68" fill="url(#bsA)" />
        <circle cx="144" cy="136" r="16" fill="#e0f2fe" />
        <circle cx="276" cy="102" r="78" fill="url(#bsB)" />
        <circle cx="276" cy="102" r="19" fill="#fef3c7" />
      </svg>
    </div>
  );
}
