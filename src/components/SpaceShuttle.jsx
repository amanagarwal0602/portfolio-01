export default function SpaceShuttle({ accentColor = '#6ee7b7', className = '' }) {
  const safeId = accentColor.replace(/[^a-zA-Z0-9]/g, '');

  return (
    <svg
      viewBox="0 0 220 96"
      fill="none"
      className={`cw-shuttle-svg ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`ion-${safeId}`} x1="68" y1="48" x2="2" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="28%" stopColor={accentColor} stopOpacity="0.72" />
          <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`hull-${safeId}`} x1="66" y1="28" x2="196" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="38%" stopColor="#f1f5f9" />
          <stop offset="76%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
        <linearGradient id={`wing-${safeId}`} x1="64" y1="30" x2="146" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>

      {/* Sleek ion exhaust plume */}
      <g className="cw-shuttle-plume">
        <path d="M70 40 L2 48 L70 56 Z" fill={`url(#ion-${safeId})`} />
        <path d="M70 44 L24 48 L70 52 Z" fill="#ffffff" opacity="0.82" />
      </g>

      {/* Upper stabilizer fin */}
      <path d="M78 39 L58 14 L106 34 Z" fill={`url(#wing-${safeId})`} stroke="#64748b" strokeWidth="1" />

      {/* Swept delta lower wing */}
      <path d="M76 55 L52 84 L138 59 Z" fill={`url(#wing-${safeId})`} stroke="#64748b" strokeWidth="1" />

      {/* Fuselage body */}
      <path
        d="M66 39 C96 31, 150 32, 188 43 C200 46, 206 48, 206 48 C206 48, 200 51, 188 54 C150 64, 96 63, 66 57 Z"
        fill={`url(#hull-${safeId})`}
        stroke="#e2e8f0"
        strokeWidth="0.9"
      />

      {/* Dark ceramic heat-shield belly */}
      <path
        d="M68 53 C102 60, 152 60, 190 52 C197 50, 203 48.5, 206 48 C184 55, 134 61, 68 57 Z"
        fill="#0f172a"
        opacity="0.72"
      />

      {/* Accent navigation stripe */}
      <path d="M78 47.5 L176 47.5" stroke={accentColor} strokeWidth="2" strokeLinecap="round" opacity="0.88" />

      {/* Sleek tinted cockpit windshield */}
      <path d="M156 38.5 C166 39, 176 41, 182 44.5 L154 44.5 Z" fill="#0b1220" stroke={accentColor} strokeWidth="0.9" />

      {/* Twin thruster nozzle bells */}
      <rect x="61" y="40" width="8" height="16" rx="2" fill="#1e293b" stroke="#94a3b8" strokeWidth="0.9" />
      <circle cx="61" cy="44.5" r="2.4" fill={accentColor} />
      <circle cx="61" cy="51.5" r="2.4" fill={accentColor} />
    </svg>
  );
}
