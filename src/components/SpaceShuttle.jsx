import { motion } from 'framer-motion';

export default function SpaceShuttle({ isWarping = false, accentColor = '#38bdf8', direction = 1 }) {
  return (
    <motion.div
      className={`shuttle-craft ${isWarping ? 'warping' : 'docked'}`}
      aria-hidden="true"
      initial={false}
      animate={
        isWarping
          ? {
              x: direction >= 0 ? [-20, 60, -10] : [20, -60, 10],
              y: [0, -10, 0],
              rotate: direction >= 0 ? 12 : -12,
              scale: 1.08,
            }
          : {
              x: 0,
              y: [0, -7, 0],
              rotate: -4,
              scale: 1,
            }
      }
      transition={
        isWarping
          ? { duration: 0.72, ease: [0.22, 1, 0.36, 1] }
          : {
              y: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
              rotate: { duration: 0.6, ease: 'easeOut' },
              scale: { duration: 0.5 },
              x: { duration: 0.5 },
            }
      }
    >
      <svg viewBox="0 0 180 86" fill="none" className="shuttle-svg">
        <defs>
          <linearGradient id="shuttleBody" x1="0" y1="0" x2="180" y2="86" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="55%" stopColor="#cbd5e1" />
            <stop offset="100%" stopColor="#64748b" />
          </linearGradient>
          <linearGradient id="shuttleWing" x1="30" y1="20" x2="120" y2="82" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id="shuttleFlame" x1="48" y1="43" x2="0" y2="43" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="30%" stopColor={accentColor} />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
          <linearGradient id="cockpitGlass" x1="115" y1="29" x2="145" y2="43" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7dd3fc" />
            <stop offset="100%" stopColor="#0369a1" />
          </linearGradient>
        </defs>

        {/* Thruster plasma plume */}
        <g className={`shuttle-plume ${isWarping ? 'boost' : ''}`}>
          <path d="M52 35 L4 43 L52 51 Z" fill="url(#shuttleFlame)" opacity="0.9" />
          <path d="M54 39 L18 43 L54 47 Z" fill="#ffffff" opacity="0.85" />
        </g>

        {/* Upper tail fin */}
        <path d="M58 34 L42 12 L78 28 Z" fill="url(#shuttleWing)" stroke="#94a3b8" strokeWidth="1" />

        {/* Lower swept delta wing */}
        <path d="M62 49 L40 76 L112 52 Z" fill="url(#shuttleWing)" stroke="#94a3b8" strokeWidth="1" />

        {/* Main shuttle fuselage */}
        <path
          d="M52 33 C72 26, 118 26, 146 37 C157 41, 162 43, 162 43 C162 43, 157 46, 146 49 C118 57, 72 56, 52 51 Z"
          fill="url(#shuttleBody)"
          stroke="#e2e8f0"
          strokeWidth="1"
        />

        {/* Heat shield nose tip */}
        <path d="M148 38 C157 41, 162 43, 162 43 C162 43, 157 46, 148 48 Z" fill="#0f172a" />

        {/* Accent stripe */}
        <path d="M60 44 L142 44" stroke={accentColor} strokeWidth="2.2" strokeLinecap="round" opacity="0.9" />

        {/* Cockpit window */}
        <path d="M122 33 C131 34, 139 36, 144 40 L122 40 Z" fill="url(#cockpitGlass)" />

        {/* Engine nozzle housing */}
        <rect x="46" y="35" width="9" height="16" rx="2" fill="#1e293b" stroke="#94a3b8" strokeWidth="0.9" />

        {/* Tiny glow core inside nozzle */}
        <circle cx="46" cy="43" r="4.5" fill={accentColor} opacity="0.9" />
      </svg>
    </motion.div>
  );
}
