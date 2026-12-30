export default function RearRocket({ accentColor = '#6ee7b7', className = '' }) {
  const safeId = accentColor.replace(/[^a-zA-Z0-9]/g, '');

  return (
    <svg
      viewBox="0 0 260 220"
      fill="none"
      className={`rr-svg ${className}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`rr-core-${safeId}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="32%" stopColor="#fef08a" stopOpacity="0.96" />
          <stop offset="68%" stopColor={accentColor} stopOpacity="0.62" />
          <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`rr-wing-l-${safeId}`} x1="12" y1="138" x2="128" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="65%" stopColor="#475569" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
        <linearGradient id={`rr-wing-r-${safeId}`} x1="248" y1="138" x2="132" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="65%" stopColor="#475569" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
        <linearGradient id={`rr-hull-${safeId}`} x1="130" y1="42" x2="130" y2="148" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="48%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
        <linearGradient id={`rr-plume-${safeId}`} x1="130" y1="134" x2="130" y2="218" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="28%" stopColor="#fef08a" stopOpacity="0.82" />
          <stop offset="64%" stopColor={accentColor} stopOpacity="0.48" />
          <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Rear jet wash fanning straight toward the camera */}
      <g className="rr-plume-group">
        <path d="M98 134 L62 218 L198 218 L162 134 Z" fill={`url(#rr-plume-${safeId})`} />
      </g>

      {/* Swept delta wings (3/4 rear perspective) */}
      <path
        d="M110 108 L18 144 L44 152 L118 136 Z"
        fill={`url(#rr-wing-l-${safeId})`}
        stroke="#94a3b8"
        strokeWidth="1.2"
      />
      <path
        d="M150 108 L242 144 L216 152 L142 136 Z"
        fill={`url(#rr-wing-r-${safeId})`}
        stroke="#94a3b8"
        strokeWidth="1.2"
      />

      {/* Wingtip navigation lights */}
      <circle cx="24" cy="144" r="3.4" fill="#f87171" />
      <circle cx="236" cy="144" r="3.4" fill="#4ade80" />

      {/* Central dorsal stabilizer tail fin pointing straight into the screen */}
      <path
        d="M124 88 L130 22 L136 88 Z"
        fill="#475569"
        stroke="#cbd5e1"
        strokeWidth="1.1"
      />
      <path d="M130 26 L130 82" stroke={accentColor} strokeWidth="2" opacity="0.88" />

      {/* Main spacecraft fuselage (viewed from rear, nose pointing into deep space ahead) */}
      <path
        d="M130 68 C154 70, 174 88, 178 118 L170 138 L90 138 L82 118 C86 88, 106 70, 130 68 Z"
        fill={`url(#rr-hull-${safeId})`}
        stroke="#e2e8f0"
        strokeWidth="1.2"
      />

      {/* Upper hull accent rib */}
      <path d="M108 92 Q130 82, 152 92" stroke={accentColor} strokeWidth="2.2" strokeLinecap="round" opacity="0.85" />

      {/* Twin side thruster pods + bright roaring engine core bells */}
      <ellipse cx="102" cy="130" rx="18" ry="13" fill="#0f172a" stroke="#94a3b8" strokeWidth="1.4" />
      <ellipse cx="158" cy="130" rx="18" ry="13" fill="#0f172a" stroke="#94a3b8" strokeWidth="1.4" />
      <ellipse cx="130" cy="126" rx="22" ry="16" fill="#0f172a" stroke="#cbd5e1" strokeWidth="1.5" />

      {/* Glowing plasma cores */}
      <circle cx="102" cy="132" r="21" fill={`url(#rr-core-${safeId})`} className="rr-glow" />
      <circle cx="158" cy="132" r="21" fill={`url(#rr-core-${safeId})`} className="rr-glow" />
      <circle cx="130" cy="128" r="28" fill={`url(#rr-core-${safeId})`} className="rr-glow" />

      <circle cx="102" cy="131" r="7" fill="#ffffff" />
      <circle cx="158" cy="131" r="7" fill="#ffffff" />
      <circle cx="130" cy="127" r="10" fill="#ffffff" />
    </svg>
  );
}
