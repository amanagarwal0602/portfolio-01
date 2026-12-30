export default function LandingRocket({ accentColor = '#4ade80', firing = false, className = '' }) {
  const safeId = `${accentColor.replace(/[^a-zA-Z0-9]/g, '')}-${firing ? 'on' : 'off'}`;

  // Nose points RIGHT (+X) so rotate(atan2(dy, dx) * 180 / Math.PI) always aims
  // the rocket nose EXACTLY in the direction of movement!
  return (
    <svg
      viewBox="0 0 180 76"
      fill="none"
      className={`sr-svg ${firing ? 'firing' : 'docked'} ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`sr-hull-${safeId}`} x1="56" y1="18" x2="152" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#64748b" />
          <stop offset="28%" stopColor="#e2e8f0" />
          <stop offset="56%" stopColor="#ffffff" />
          <stop offset="86%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
        <linearGradient id={`sr-fin-${safeId}`} x1="48" y1="8" x2="96" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient id={`sr-flame-${safeId}`} x1="56" y1="38" x2="0" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="26%" stopColor="#fef08a" />
          <stop offset="62%" stopColor={accentColor} />
          <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Tapered multi-stage thruster plume pointing straight back (-X) */}
      <g className="sr-flame">
        <path d="M56 30 L2 38 L56 46 Z" fill={`url(#sr-flame-${safeId})`} />
        <path d="M56 34 L20 38 L56 42 Z" fill="#fef9c3" opacity="0.92" />
        <path d="M56 36 L34 38 L56 40 Z" fill="#ffffff" />
      </g>

      {/* Swept aerodynamic top & bottom delta wings */}
      <path d="M74 26 L44 6 L108 26 Z" fill={`url(#sr-fin-${safeId})`} stroke="#94a3b8" strokeWidth="1" />
      <path d="M74 50 L44 70 L108 50 Z" fill={`url(#sr-fin-${safeId})`} stroke="#94a3b8" strokeWidth="1" />
      <path d="M68 24 L50 12 L94 25 Z" fill={accentColor} opacity="0.82" />
      <path d="M68 52 L50 64 L94 51 Z" fill={accentColor} opacity="0.82" />

      {/* Sleek metallic fuselage */}
      <path
        d="M58 26 C88 21, 128 22, 158 32 C168 35, 173 38, 173 38 C173 38, 168 41, 158 44 C128 54, 88 55, 58 50 Z"
        fill={`url(#sr-hull-${safeId})`}
        stroke="#e2e8f0"
        strokeWidth="0.9"
      />

      {/* Sharp tinted nose cone */}
      <path d="M148 29 C161 33, 173 38, 173 38 C173 38, 161 43, 148 47 Z" fill={accentColor} />

      {/* Subtle panel seams */}
      <path d="M88 24 L88 52" stroke="#475569" strokeWidth="0.9" opacity="0.45" />
      <path d="M118 24 L118 52" stroke="#475569" strokeWidth="0.9" opacity="0.45" />

      {/* Dark racing stripe along centerline */}
      <path d="M64 38 L148 38" stroke="#0f172a" strokeWidth="2.2" opacity="0.22" />

      {/* Cockpit canopy window */}
      <path d="M126 31.5 C135 32, 143 34, 147 37.5 L124 37.5 Z" fill="#09111f" stroke={accentColor} strokeWidth="1" />
      <path d="M129 33.5 L140 35.5" stroke="#e0f2fe" strokeWidth="1" strokeLinecap="round" opacity="0.8" />

      {/* Twin engine exhaust bells */}
      <rect x="52" y="29" width="8" height="18" rx="2" fill="#1e293b" stroke="#94a3b8" strokeWidth="0.9" />
      <circle cx="52" cy="34" r="2.2" fill={accentColor} />
      <circle cx="52" cy="42" r="2.2" fill={accentColor} />

      {/* Tiny crisp AA insignia */}
      <text
        x="103"
        y="41.5"
        textAnchor="middle"
        fill="#0f172a"
        fontSize="9.5"
        fontWeight="700"
        fontFamily="Orbitron, Space Grotesk, sans-serif"
      >
        AA
      </text>
    </svg>
  );
}
