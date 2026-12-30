export function GiantPlanet({
  id,
  lightColor,
  midColor,
  darkColor,
  bandColor,
  ringColor,
  hasRing = true,
  flip = false,
}) {
  const clipId = `gp-clip-${id}`;
  const bodyId = `gp-body-${id}`;
  const rimId = `gp-rim-${id}`;
  const haloId = `gp-halo-${id}`;
  const shadeId = `gp-shade-${id}`;

  return (
    <svg
      viewBox="0 0 800 560"
      className="gp-svg"
      fill="none"
      aria-hidden="true"
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      <defs>
        <radialGradient id={haloId} cx="50%" cy="50%" r="50%">
          <stop offset="38%" stopColor={lightColor} stopOpacity="0.22" />
          <stop offset="66%" stopColor={midColor} stopOpacity="0.08" />
          <stop offset="100%" stopColor={darkColor} stopOpacity="0" />
        </radialGradient>

        <radialGradient id={bodyId} cx="34%" cy="32%" r="72%">
          <stop offset="0%" stopColor={lightColor} />
          <stop offset="46%" stopColor={midColor} />
          <stop offset="85%" stopColor={darkColor} />
          <stop offset="100%" stopColor="#020406" />
        </radialGradient>

        <radialGradient id={shadeId} cx="76%" cy="72%" r="64%">
          <stop offset="0%" stopColor="#020407" stopOpacity="0.88" />
          <stop offset="52%" stopColor="#020407" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#020407" stopOpacity="0" />
        </radialGradient>

        <radialGradient id={rimId} cx="28%" cy="22%" r="62%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.24" />
          <stop offset="55%" stopColor={lightColor} stopOpacity="0" />
        </radialGradient>

        <clipPath id={clipId}>
          <circle cx="380" cy="282" r="196" />
        </clipPath>
      </defs>

      {/* Soft baked atmospheric halo (no CSS blur!) */}
      <circle cx="380" cy="282" r="275" fill={`url(#${haloId})`} />

      {/* Back half of rings */}
      {hasRing && (
        <g transform="rotate(-14 380 282)" opacity="0.52">
          <ellipse cx="380" cy="282" rx="348" ry="86" stroke={ringColor} strokeWidth="2.4" />
          <ellipse cx="380" cy="282" rx="322" ry="74" stroke={ringColor} strokeWidth="1.2" opacity="0.7" />
          <ellipse cx="380" cy="282" rx="286" ry="62" stroke={ringColor} strokeWidth="6" opacity="0.22" />
        </g>
      )}

      {/* Planet base sphere */}
      <circle cx="380" cy="282" r="196" fill={`url(#${bodyId})`} />

      {/* Layered organic wavy cloud bands & storms */}
      <g clipPath={`url(#${clipId})`}>
        <path
          d="M160 155 Q245 128, 330 152 T500 144 T610 158 L610 198 Q510 182, 415 202 T225 190 T160 202 Z"
          fill={bandColor}
          opacity="0.26"
        />
        <path
          d="M150 228 Q260 204, 370 232 T595 220 L595 268 Q475 288, 355 258 T150 274 Z"
          fill={lightColor}
          opacity="0.16"
        />
        <path
          d="M155 304 Q280 280, 395 312 T605 296 L605 348 Q490 366, 365 336 T155 350 Z"
          fill={bandColor}
          opacity="0.24"
        />
        <path
          d="M160 384 Q275 362, 390 390 T600 374 L600 430 Q470 446, 345 420 T160 436 Z"
          fill={darkColor}
          opacity="0.34"
        />

        {/* Atmospheric storm ovals */}
        <ellipse cx="268" cy="196" rx="48" ry="22" fill={darkColor} opacity="0.28" />
        <ellipse cx="222" cy="264" rx="56" ry="18" fill={lightColor} opacity="0.12" />
        <ellipse cx="458" cy="318" rx="42" ry="16" fill={darkColor} opacity="0.3" />
        <ellipse cx="322" cy="384" rx="64" ry="18" fill={lightColor} opacity="0.1" />

        {/* Spherical light rim + deep night shadow */}
        <circle cx="380" cy="282" r="196" fill={`url(#${rimId})`} />
        <circle cx="380" cy="282" r="196" fill={`url(#${shadeId})`} />
      </g>

      {/* Thin atmospheric edge highlight */}
      <circle
        cx="380"
        cy="282"
        r="196"
        stroke={lightColor}
        strokeWidth="1.6"
        opacity="0.38"
      />

      {/* Front half of rings (drawn over planet for true 3D overlap) */}
      {hasRing && (
        <g transform="rotate(-14 380 282)">
          <path
            d="M 32 282 A 348 86 0 0 0 728 282"
            stroke={ringColor}
            strokeWidth="2.8"
            opacity="0.68"
          />
          <path
            d="M 58 282 A 322 74 0 0 0 702 282"
            stroke={ringColor}
            strokeWidth="1.3"
            opacity="0.46"
          />
          <path
            d="M 94 282 A 286 62 0 0 0 666 282"
            stroke={ringColor}
            strokeWidth="8"
            opacity="0.16"
          />
        </g>
      )}
    </svg>
  );
}

export function CraterMoon({ id, tint = '#e2e4c2', shade = '#5c5e46', size = 128 }) {
  const bodyId = `cm-body-${id}`;
  const haloId = `cm-halo-${id}`;
  const clipId = `cm-clip-${id}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 220 220"
      className="cm-svg"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={haloId} cx="50%" cy="50%" r="50%">
          <stop offset="32%" stopColor={tint} stopOpacity="0.36" />
          <stop offset="62%" stopColor={tint} stopOpacity="0.12" />
          <stop offset="100%" stopColor={tint} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={bodyId} cx="34%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#fafbe8" />
          <stop offset="48%" stopColor={tint} />
          <stop offset="86%" stopColor={shade} />
          <stop offset="100%" stopColor="#1c1f16" />
        </radialGradient>
        <clipPath id={clipId}>
          <circle cx="110" cy="110" r="62" />
        </clipPath>
      </defs>

      <circle cx="110" cy="110" r="106" fill={`url(#${haloId})`} />
      <circle cx="110" cy="110" r="62" fill={`url(#${bodyId})`} />

      <g clipPath={`url(#${clipId})`} opacity="0.58">
        <circle cx="88" cy="86" r="10" fill={shade} opacity="0.45" />
        <circle cx="128" cy="96" r="14" fill={shade} opacity="0.38" />
        <circle cx="131" cy="98" r="9" fill={shade} opacity="0.3" />
        <circle cx="102" cy="130" r="11" fill={shade} opacity="0.48" />
        <circle cx="126" cy="144" r="7" fill={shade} opacity="0.42" />
        <circle cx="72" cy="118" r="6" fill={shade} opacity="0.36" />
        <circle cx="106" cy="70" r="5" fill={shade} opacity="0.32" />
        <circle cx="144" cy="126" r="9" fill={shade} opacity="0.4" />
        <circle cx="92" cy="108" r="4" fill={shade} opacity="0.5" />
        <circle cx="116" cy="114" r="5.5" fill={shade} opacity="0.42" />
      </g>

      <circle cx="110" cy="110" r="62" stroke="#f8fafc" strokeWidth="1" opacity="0.28" />
    </svg>
  );
}
