export default function SpaceShuttle({ accentColor = '#38bdf8', className = '' }) {
  const safeId = accentColor.replace(/[^a-zA-Z0-9]/g, '');

  return (
    <svg
      viewBox="0 0 120 60"
      fill="none"
      className={`vg-rocket-svg ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`rf-${safeId}`} x1="34" y1="30" x2="0" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="32%" stopColor={accentColor} />
          <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`rb-${safeId}`} x1="32" y1="16" x2="108" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="55%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
      </defs>

      {/* Exhaust flame pointing left (-X) so nose points cleanly right (+X) */}
      <g className="vg-rocket-flame">
        <path d="M34 23 L2 30 L34 37 Z" fill={`url(#rf-${safeId})`} />
        <path d="M35 26.5 L12 30 L35 33.5 Z" fill="#ffffff" opacity="0.9" />
      </g>

      {/* Fins */}
      <path d="M38 22 L28 10 L54 19 Z" fill="#334155" stroke="#94a3b8" strokeWidth="0.9" />
      <path d="M38 38 L28 50 L54 41 Z" fill="#334155" stroke="#94a3b8" strokeWidth="0.9" />

      {/* Main hull */}
      <path
        d="M34 21 C54 17, 84 18, 102 25 C110 28, 114 30, 114 30 C114 30, 110 32, 102 35 C84 42, 54 43, 34 39 Z"
        fill={`url(#rb-${safeId})`}
        stroke="#cbd5e1"
        strokeWidth="0.8"
      />

      {/* Nose cap */}
      <path d="M100 24.5 C109 27.5, 114 30, 114 30 C114 30, 109 32.5, 100 35.5 Z" fill={accentColor} />

      {/* Side stripe */}
      <path d="M40 30 L96 30" stroke={accentColor} strokeWidth="2" strokeLinecap="round" />

      {/* Cockpit window */}
      <circle cx="82" cy="27" r="4.5" fill="#0f172a" stroke="#bae6fd" strokeWidth="1.2" />
      <circle cx="83.3" cy="25.8" r="1.4" fill="#e0f2fe" />

      {/* Nozzle */}
      <rect x="30" y="23" width="6" height="14" rx="1.5" fill="#1e293b" stroke="#94a3b8" strokeWidth="0.8" />
    </svg>
  );
}
