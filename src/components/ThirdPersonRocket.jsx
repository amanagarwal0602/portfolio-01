export default function ThirdPersonRocket({ accentColor = '#e6be82', boosting = false }) {
  const safeId = accentColor.replace(/[^a-zA-Z0-9]/g, '');

  return (
    <svg
      viewBox="0 0 280 220"
      fill="none"
      className={`tp-rocket-svg ${boosting ? 'boosting' : ''}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`tp-eng-${safeId}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="28%" stopColor="#fef08a" stopOpacity="0.92" />
          <stop offset="65%" stopColor={accentColor} stopOpacity="0.62" />
          <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`tp-plume-${safeId}`} x1="140" y1="128" x2="140" y2="218" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="25%" stopColor="#fef08a" stopOpacity="0.82" />
          <stop offset="62%" stopColor={accentColor} stopOpacity="0.45" />
          <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`tp-hull-${safeId}`} x1="140" y1="42" x2="140" y2="144" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="52%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <linearGradient id={`tp-wing-l-${safeId}`} x1="14" y1="142" x2="132" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="68%" stopColor="#334155" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
        <linearGradient id={`tp-wing-r-${safeId}`} x1="266" y1="142" x2="148" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="68%" stopColor="#334155" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
      </defs>

      {/* Engine wash fanning back behind the craft */}
      <g className="tp-plume">
        <path d="M108 132 L82 216 L198 216 L172 132 Z" fill={`url(#tp-plume-${safeId})`} />
      </g>

      {/* Wide swept delta wings */}
      <path d="M116 106 L16 144 L44 152 L126 136 Z" fill={`url(#tp-wing-l-${safeId})`} stroke="#94a3b8" strokeWidth="1" />
      <path d="M164 106 L264 144 L236 152 L154 136 Z" fill={`url(#tp-wing-r-${safeId})`} stroke="#94a3b8" strokeWidth="1" />

      {/* Wing edge accent trim */}
      <path d="M108 118 L24 146" stroke={accentColor} strokeWidth="1.6" opacity="0.65" />
      <path d="M172 118 L256 146" stroke={accentColor} strokeWidth="1.6" opacity="0.65" />

      {/* Navigation wingtip lights */}
      <circle cx="22" cy="145" r="2.8" fill="#f87171" />
      <circle cx="258" cy="145" r="2.8" fill="#4ade80" />

      {/* Tall dorsal stabilizer pointing away into the depth ahead */}
      <path d="M134 88 L140 20 L146 88 Z" fill="#475569" stroke="#cbd5e1" strokeWidth="1" />
      <path d="M140 24 L140 82" stroke={accentColor} strokeWidth="1.8" opacity="0.9" />

      {/* Sculpted rear fuselage */}
      <path
        d="M140 68 C164 70, 184 88, 188 116 L178 136 L102 136 L92 116 C96 88, 116 70, 140 68 Z"
        fill={`url(#tp-hull-${safeId})`}
        stroke="#e2e8f0"
        strokeWidth="1"
      />

      {/* Cockpit ridge accent */}
      <path d="M118 90 Q140 80, 162 90" stroke={accentColor} strokeWidth="2" strokeLinecap="round" opacity="0.88" />

      {/* Twin side engine nacelles + central booster */}
      <ellipse cx="112" cy="129" rx="16" ry="12" fill="#0f172a" stroke="#94a3b8" strokeWidth="1.2" />
      <ellipse cx="168" cy="129" rx="16" ry="12" fill="#0f172a" stroke="#94a3b8" strokeWidth="1.2" />
      <ellipse cx="140" cy="125" rx="20" ry="14" fill="#0f172a" stroke="#cbd5e1" strokeWidth="1.4" />

      {/* Glowing plasma cores */}
      <circle cx="112" cy="130" r="19" fill={`url(#tp-eng-${safeId})`} className="tp-core" />
      <circle cx="168" cy="130" r="19" fill={`url(#tp-eng-${safeId})`} className="tp-core" />
      <circle cx="140" cy="126" r="26" fill={`url(#tp-eng-${safeId})`} className="tp-core" />
      <circle cx="112" cy="129" r="6" fill="#ffffff" />
      <circle cx="168" cy="129" r="6" fill="#ffffff" />
      <circle cx="140" cy="125" r="8.5" fill="#ffffff" />
    </svg>
  );
}
