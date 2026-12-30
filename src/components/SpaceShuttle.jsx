export default function SpaceShuttle({ accentColor = '#6ee7b7', className = '', detailed = false }) {
  const safeId = `${accentColor.replace(/[^a-zA-Z0-9]/g, '')}-${detailed ? 'lg' : 'sm'}`;

  return (
    <svg
      viewBox="0 0 280 120"
      fill="none"
      className={`cw-shuttle-svg ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`ion-${safeId}`} x1="92" y1="60" x2="0" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="22%" stopColor="#fef08a" stopOpacity="0.92" />
          <stop offset="52%" stopColor={accentColor} stopOpacity="0.72" />
          <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`hull-${safeId}`} x1="86" y1="34" x2="256" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#64748b" />
          <stop offset="26%" stopColor="#e2e8f0" />
          <stop offset="58%" stopColor="#f8fafc" />
          <stop offset="86%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
        <linearGradient id={`wing-${safeId}`} x1="78" y1="36" x2="188" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>

      {/* Multi-layered roaring thruster exhaust */}
      <g className="cw-shuttle-plume">
        <path d="M92 46 L0 60 L92 74 Z" fill={`url(#ion-${safeId})`} />
        <path d="M92 52 L22 60 L92 68 Z" fill="#fef9c3" opacity="0.88" />
        <path d="M92 56 L48 60 L92 64 Z" fill="#ffffff" opacity="0.98" />
        {detailed && (
          <>
            <path d="M92 41 L18 47 L92 50 Z" fill={accentColor} opacity="0.5" />
            <path d="M92 70 L18 73 L92 79 Z" fill={accentColor} opacity="0.5" />
          </>
        )}
      </g>

      {/* Upper stabilizer tail fin */}
      <path d="M100 47 L72 12 L138 40 Z" fill={`url(#wing-${safeId})`} stroke="#94a3b8" strokeWidth="1.2" />

      {/* Swept delta lower wing */}
      <path d="M98 70 L64 108 L184 74 Z" fill={`url(#wing-${safeId})`} stroke="#94a3b8" strokeWidth="1.2" />

      {/* Main spacecraft fuselage */}
      <path
        d="M86 48 C124 37, 198 38, 246 53 C262 58, 270 60, 270 60 C270 60, 262 63, 246 67 C198 81, 124 80, 86 72 Z"
        fill={`url(#hull-${safeId})`}
        stroke="#e2e8f0"
        strokeWidth="1.1"
      />

      {/* Ceramic heat-shield belly */}
      <path
        d="M90 66 C132 76, 198 76, 248 65 C258 63, 266 61, 270 60 C242 70, 174 78, 90 72 Z"
        fill="#0f172a"
        opacity="0.78"
      />

      {/* Hull stripe & panel seams */}
      <path d="M102 59.5 L234 59.5" stroke={accentColor} strokeWidth="2.6" strokeLinecap="round" opacity="0.92" />
      {detailed && (
        <>
          <path d="M126 42 L126 76" stroke="#475569" strokeWidth="1" opacity="0.45" />
          <path d="M168 41 L168 77" stroke="#475569" strokeWidth="1" opacity="0.45" />
          <circle cx="148" cy="52" r="2.6" fill="#0f172a" stroke={accentColor} strokeWidth="0.9" />
          <circle cx="159" cy="52" r="2.6" fill="#0f172a" stroke={accentColor} strokeWidth="0.9" />
          <circle cx="170" cy="52" r="2.6" fill="#0f172a" stroke={accentColor} strokeWidth="0.9" />
        </>
      )}

      {/* Tinted cockpit windshield */}
      <path d="M204 47.5 C218 48, 232 51, 240 55.5 L202 55.5 Z" fill="#09111f" stroke={accentColor} strokeWidth="1.2" />
      <path d="M209 49.5 L226 52.5" stroke="#e0f2fe" strokeWidth="1.1" strokeLinecap="round" opacity="0.7" />

      {/* Twin thruster engine bells */}
      <rect x="78" y="48" width="11" height="24" rx="2.5" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.1" />
      <circle cx="78" cy="54.5" r="3.4" fill={accentColor} />
      <circle cx="78" cy="65.5" r="3.4" fill={accentColor} />
    </svg>
  );
}
