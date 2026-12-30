export default function LandingRocket({ accentColor = '#4ade80', firing = false, className = '' }) {
  const safeId = accentColor.replace(/[^a-zA-Z0-9]/g, '');

  return (
    <svg
      viewBox="0 0 120 150"
      fill="none"
      className={`lr-svg ${firing ? 'firing' : 'parked'} ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`lr-body-${safeId}`} x1="36" y1="20" x2="84" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="55%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
        <linearGradient id={`lr-flame-${safeId}`} x1="60" y1="108" x2="60" y2="150" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="30%" stopColor="#fef08a" />
          <stop offset="68%" stopColor={accentColor} />
          <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Subtle launch light plume (ignites during flight!) */}
      <g className="lr-flame">
        <path d="M48 106 L60 150 L72 106 Z" fill={`url(#lr-flame-${safeId})`} />
        <path d="M53 106 L60 134 L67 106 Z" fill="#ffffff" opacity="0.92" />
      </g>

      {/* Deployable landing legs (resting right on the planet horizon!) */}
      <g className="lr-legs" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round">
        <path d="M44 96 L28 118" />
        <path d="M22 119 L34 117" strokeWidth="2.8" />
        <path d="M76 96 L92 118" />
        <path d="M86 117 L98 119" strokeWidth="2.8" />
      </g>

      {/* Swept side fins */}
      <path d="M44 74 L26 102 L46 98 Z" fill={accentColor} opacity="0.92" />
      <path d="M76 74 L94 102 L74 98 Z" fill={accentColor} opacity="0.92" />

      {/* Main vertical rocket fuselage */}
      <path
        d="M60 14 C75 34, 80 62, 76 102 L44 102 C40 62, 45 34, 60 14 Z"
        fill={`url(#lr-body-${safeId})`}
        stroke="#e2e8f0"
        strokeWidth="1.1"
      />

      {/* Tinted nose cone */}
      <path d="M60 14 C69 27, 73 36, 75 44 L45 44 C47 36, 51 27, 60 14 Z" fill={accentColor} />

      {/* Dark engine collar */}
      <rect x="46" y="99" width="28" height="8" rx="2" fill="#1e293b" stroke="#94a3b8" strokeWidth="1" />

      {/* Glowing porthole window */}
      <circle cx="60" cy="58" r="7.5" fill="#0b1220" stroke="#94a3b8" strokeWidth="1.8" />
      <circle cx="58" cy="56" r="2.4" fill="#e0f2fe" opacity="0.9" />

      {/* AA brand emblem printed on hull */}
      <text
        x="60"
        y="84"
        textAnchor="middle"
        fill={accentColor}
        fontSize="13"
        fontWeight="700"
        fontFamily="Orbitron, Space Grotesk, sans-serif"
      >
        AA
      </text>
    </svg>
  );
}
